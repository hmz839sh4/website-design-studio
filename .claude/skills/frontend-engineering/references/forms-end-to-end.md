# Forms end to end: the contact form

Read this at method step 9, when a form has more than one field: it is a complete, working contact form with one Zod schema shared by the client and the server, plus the tests and the gated-demo variant. Written for Next.js App Router, React Hook Form with `@hookform/resolvers`, and Zod 4 (`z.email()`, string messages). Check the installed majors: on Zod 3 the email rule is `z.string().email()`. Which fields exist is decided in `conversion-plan.md`; how states look and feel belongs to `micro-interactions`.

## 1. The schema and the contract (`lib/contact-schema.ts`)

No directive at the top: both sides import it.

```ts
import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80, "Use 80 characters or fewer"),
  email: z.string().trim().pipe(z.email("Enter an email address like name@example.com")),
  message: z
    .string()
    .trim()
    .min(20, "Tell us a little more: at least 20 characters")
    .max(2000, "Use 2,000 characters or fewer"),
  consent: z.boolean().refine((value) => value, "Tick the box so we can reply to you"),
  referral: z.string().max(200).optional(), // honeypot: people never see it
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactValues = z.output<typeof contactSchema>;
export type ContactField = keyof ContactInput;

export type ContactResult =
  | { ok: true }
  | { ok: false; fieldErrors: Partial<Record<ContactField, string>>; formError?: string };
```

- `consent` is a boolean with a refinement, not `z.literal(true)`, so the form's default value `false` type-checks.
- Messages are written for the visitor and live with the rule: the client and the server can never disagree.

## 2. The server action (`app/contact/actions.ts`)

```ts
"use server";

import { contactSchema, type ContactField, type ContactResult } from "@/lib/contact-schema";
import { deliverEnquiry } from "@/lib/enquiries";

export async function submitContact(input: unknown): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(input);

  if (!parsed.success) {
    const fieldErrors: Partial<Record<ContactField, string>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (typeof field === "string" && field in contactSchema.shape) {
        fieldErrors[field as ContactField] ??= issue.message;
      }
    }
    return { ok: false, fieldErrors };
  }

  // A filled honeypot means a bot. Answer as if it worked; send nothing.
  if (parsed.data.referral) return { ok: true };

  try {
    await deliverEnquiry(parsed.data);
    return { ok: true };
  } catch (error) {
    console.error("[contact] delivery failed:", error instanceof Error ? error.message : "unknown error");
    return { ok: false, fieldErrors: {}, formError: "We could not send your message. Please try again in a moment." };
  }
}
```

- The parameter is `unknown` because the action is a public endpoint. The client's validation is a courtesy; this parse is the control.
- Expected failures are returned as data. Only the unexpected is thrown, and it reaches `error.tsx`.
- The log line carries a status, never the visitor's name, email or message.

## 3. Delivery (`lib/enquiries.ts`)

```ts
import "server-only";
import { env } from "@/lib/env";
import type { ContactValues } from "@/lib/contact-schema";

export async function deliverEnquiry(values: ContactValues): Promise<void> {
  if (env.ENQUIRY_DRY_RUN === "1") {
    console.info("[contact] dry run: accepted, nothing sent");
    return;
  }
  if (!env.ENQUIRY_WEBHOOK_URL) throw new Error("ENQUIRY_WEBHOOK_URL is not set");

  const response = await fetch(env.ENQUIRY_WEBHOOK_URL, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ name: values.name, email: values.email, message: values.message }),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`Enquiry delivery failed with status ${response.status}`);
}
```

Posting visitor data to an outside service needs the owner's approval, so local work and QA run with `ENQUIRY_DRY_RUN=1`. With the switch off, a missing address fails loudly instead of losing enquiries in silence. The destination and any rate limiting are recorded in `ARCHITECTURE.md`.

## 4. The form (`components/contact-form.tsx`)

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { submitContact } from "@/app/contact/actions";
import {
  contactSchema,
  type ContactField,
  type ContactInput,
  type ContactResult,
  type ContactValues,
} from "@/lib/contact-schema";

function errorAttrs(field: ContactField, invalid: boolean) {
  return {
    "aria-invalid": invalid ? true : undefined,
    "aria-describedby": invalid ? `contact-${field}-error` : undefined,
  } as const;
}

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const confirmation = useRef<HTMLHeadingElement>(null);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput, unknown, ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "", consent: false, referral: "" },
  });

  useEffect(() => {
    if (sent) confirmation.current?.focus();
  }, [sent]);

  const onSubmit = handleSubmit(async (values) => {
    let result: ContactResult;
    try {
      result = await submitContact(values);
    } catch {
      setError("root.server", { message: "We could not reach the server. Check your connection and try again." });
      return;
    }
    if (result.ok) return setSent(true);

    const fields = Object.entries(result.fieldErrors) as [ContactField, string][];
    fields.forEach(([field, message], index) => {
      setError(field, { type: "server", message }, { shouldFocus: index === 0 });
    });
    if (result.formError) setError("root.server", { message: result.formError });
  });

  if (sent) {
    return (
      <div role="status">
        <h2 ref={confirmation} tabIndex={-1}>Thank you. Your message is on its way.</h2>
        <p>We reply within two working days.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      {errors.root?.server && <p role="alert">{errors.root.server.message}</p>}

      <div className="field">
        <label htmlFor="contact-name">Name</label>
        <input id="contact-name" type="text" autoComplete="name" {...errorAttrs("name", !!errors.name)} {...register("name")} />
        {errors.name && <p id="contact-name-error">{errors.name.message}</p>}
      </div>

      <div className="field">
        <label htmlFor="contact-email">Email</label>
        <input id="contact-email" type="email" autoComplete="email" {...errorAttrs("email", !!errors.email)} {...register("email")} />
        {errors.email && <p id="contact-email-error">{errors.email.message}</p>}
      </div>

      <div className="field">
        <label htmlFor="contact-message">Message</label>
        <textarea id="contact-message" rows={6} {...errorAttrs("message", !!errors.message)} {...register("message")} />
        {errors.message && <p id="contact-message-error">{errors.message.message}</p>}
      </div>

      <div className="field">
        <input id="contact-consent" type="checkbox" {...errorAttrs("consent", !!errors.consent)} {...register("consent")} />
        <label htmlFor="contact-consent">I agree to be contacted about this enquiry</label>
        {errors.consent && <p id="contact-consent-error">{errors.consent.message}</p>}
      </div>

      <div className="field-trap" aria-hidden="true">
        <label htmlFor="contact-referral">Leave this field empty</label>
        <input id="contact-referral" type="text" tabIndex={-1} autoComplete="off" {...register("referral")} />
      </div>

      <button type="submit" disabled={isSubmitting}>{isSubmitting ? "Sending" : "Send message"}</button>
    </form>
  );
}
```

Why it is built this way:
- `useForm<ContactInput, unknown, ContactValues>` gives the fields the schema's input type and the submit handler its output type. A single generic pins both to one type, which breaks as soon as input and output differ (a default, a transform).
- `noValidate` turns off the browser's own bubbles so the designed messages show. Validation runs on submit, then on change after the first submit (the library's default modes).
- Each error is tied to its field with `aria-describedby`, and the first invalid field receives focus, on client errors (the library's default) and on server errors (`shouldFocus`).
- The action can reject as well as return: the `try` covers a dropped connection.
- On success, focus moves to the confirmation so keyboard and screen reader users are told.
- The honeypot is hidden from assistive technology and from the tab order, and moved off screen in CSS (`.field-trap { position: absolute; inset-inline-start: -200vw; }`). Its name avoids anything a browser might autofill.
- The form needs JavaScript. If it must work without, use a native `form` with the action and `useActionState` (the framework's forms guide), keeping the same schema on the server. The hosting page stays a Server Component.

## 5. Tests

```ts
// lib/contact-schema.test.ts (Vitest)
import { describe, expect, it } from "vitest";
import { contactSchema } from "./contact-schema";

const valid = {
  name: "Ada Park",
  email: " ada@example.com ",
  message: "We need a new site for our studio by spring.",
  consent: true,
};

describe("contactSchema", () => {
  it("accepts a valid enquiry and trims the email", () => {
    const result = contactSchema.safeParse(valid);
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.email).toBe("ada@example.com");
  });

  it("rejects missing consent with the message the visitor sees", () => {
    const result = contactSchema.safeParse({ ...valid, consent: false });
    expect(result.success).toBe(false);
    if (!result.success) expect(result.error.issues[0]?.message).toBe("Tick the box so we can reply to you");
  });
});
```

```ts
// e2e/contact.spec.ts (Playwright, server in dry-run mode)
import { expect, test } from "@playwright/test";

test("contact form validates, then confirms", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Enter your name")).toBeVisible();
  await expect(page.getByLabel("Name", { exact: true })).toBeFocused();

  await page.getByLabel("Name", { exact: true }).fill("Ada Park");
  await page.getByLabel("Email", { exact: true }).fill("ada@example.com");
  await page.getByLabel("Message", { exact: true }).fill("We need a new site for our studio by spring.");
  await page.getByLabel("I agree to be contacted about this enquiry").check();
  await page.getByRole("button", { name: "Send message" }).click();

  await expect(page.getByRole("heading", { name: /Thank you/ })).toBeFocused();
});
```

Add one test that calls `submitContact` with an invalid payload and expects `ok: false`: it proves the server does not trust the client.

## 6. The gated-demo variant

The same pattern with different fields (work email, company, size as `z.enum([...])`, consent). After a successful delivery the action sets an HTTP-only cookie with `cookies()` from `next/headers` and then calls `redirect("/demo/watch")` from `next/navigation`. Call `redirect` outside the `try` block: it works by throwing. The watch page reads the cookie on the server and calls `redirect("/demo")` when it is missing. This is convenience gating for marketing content, not protection for confidential material; say so in `ARCHITECTURE.md`. Check the cookie and redirect APIs in the docs for the installed version.
