# Reading the numbers

Read while quoting results (Method steps 1 to 2). The rule throughout: every number carries its kind (lab or field) and its evidence path.

## Lab versus field

| Kind | Source | What it is worth |
| :- | :- | :- |
| Lab | Lighthouse, traces, the local run | Controlled, repeatable, comparable between builds; says what the build costs under a synthetic profile |
| Field | Real users' devices and networks (Core Web Vitals reports, RUM) | The truth; needs traffic; does not exist before launch |

Before launch, only lab exists. The report says so once at the top and never blends the two afterwards [studio rule].

## The metrics

- **LCP (Largest Contentful Paint).** When the main content finished appearing. Good at 2.5 s or less, needs improvement to 4 s, poor over 4 s [established thresholds]. Measured in the lab and the field.
- **INP (Interaction to Next Paint).** The page's responsiveness across real interactions. Good at 200 ms or less, needs improvement to 500 ms, poor over 500 ms [established]. Field-only in practice; a lab approximation exists but Lighthouse reports TBT instead.
- **TBT (Total Blocking Time).** The lab proxy for main-thread blocking during load [established, Lighthouse's own framing]. It says the scripts blocked; it does not say any real interaction was slow.
- **CLS (Cumulative Layout Shift).** The summed visible movement. Good at 0.1 or less, needs improvement to 0.25, poor over 0.25 [established]. Lab and field; the lab's is a snapshot of the load, the field's is the user's whole visit.

Quoting rule: the metric, the value, the kind, the path. "LCP 2.2 s (lab, lighthouse/mobile-run2.json)" [studio rule].

## Medians

Three runs, the median quoted, all three kept. The reason is the variance: a single run's LCP can swing with a cold cache or a background task, and a best-of-three is a lie with a decimal point [studio opinion]. Runs on the same build, same preset, same machine, back to back; a run with a tool error is reported, not quietly dropped.

## What a Lighthouse category does and does not say

- The Performance score is a weighted composite of the lab metrics [established]; a 91 is a good sign, not a promise about a phone on a train.
- The Accessibility score is axe's automated subset; a 100 does not mean the site is accessible, and the audit's protocol is the real check [studio rule, accessibility-audit's territory].
- Best Practices and SEO scores are checklists; each finding should still be read, not just the number.
- The score is not the goal; the visitor's experience is. A 89 with a fast LCP and no blocking is better than a 91 bought by removing a needed font [studio opinion].

## The studio targets

On Lighthouse mobile: Performance 90 or more, Accessibility 100 (with its meaning qualified as above), Best Practices 95 or more, SEO 95 or more [studio rule from the quality standards]. A miss is reported with its cause; the targets are the bar the release decision reads, and the report never trades honesty for them [studio rule].

## Numbers the report refuses

- A single run quoted as the result.
- A projection ("this will improve conversions by N per cent"): conversion claims are conversion-rate-design's discipline, and it refuses them too.
- A third party's benchmark presented as this site's expectation.
- Any number without a path on disk.
