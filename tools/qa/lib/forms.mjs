// Form check: every form control and button needs a real label. A placeholder is not a label.
import { CSS_PATH_FN, gotoSettled } from './common.mjs';

const FORMS_FN = `(() => {
  ${CSS_PATH_FN}
  const text = (s) => (s || '').replace(/\\s+/g, ' ').trim();
  const rendered = (el) => {
    if (el.closest('[aria-hidden="true"]')) return false;
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.display === 'none' || cs.visibility === 'hidden') return false;
      if (n.hasAttribute('hidden') || n.hasAttribute('inert')) return false;
    }
    return true;
  };
  const byIds = (ids) => text((ids || '').split(/\\s+/).map((id) => document.getElementById(id)?.textContent || '').join(' '));
  const nameOf = (el) => {
    const labelledby = byIds(el.getAttribute('aria-labelledby'));
    if (labelledby) return { name: labelledby, source: 'aria-labelledby' };
    const ariaLabel = text(el.getAttribute('aria-label'));
    if (ariaLabel) return { name: ariaLabel, source: 'aria-label' };
    if (el.labels && el.labels.length) {
      const l = text(Array.from(el.labels).map((x) => x.textContent).join(' '));
      if (l) return { name: l, source: 'label' };
    }
    const title = text(el.getAttribute('title'));
    if (title) return { name: title, source: 'title' };
    const placeholder = text(el.getAttribute('placeholder'));
    if (placeholder) return { name: placeholder, source: 'placeholder' };
    return { name: '', source: 'none' };
  };
  const buttonName = (el) => {
    const labelledby = byIds(el.getAttribute('aria-labelledby'));
    if (labelledby) return { name: labelledby, source: 'aria-labelledby' };
    const ariaLabel = text(el.getAttribute('aria-label'));
    if (ariaLabel) return { name: ariaLabel, source: 'aria-label' };
    if (el.tagName === 'INPUT') {
      const type = (el.getAttribute('type') || '').toLowerCase();
      if (type === 'image') { const alt = text(el.getAttribute('alt')); return alt ? { name: alt, source: 'alt' } : { name: '', source: 'none' }; }
      const value = text(el.getAttribute('value'));
      if (value) return { name: value, source: 'value' };
      if (type === 'submit' || type === 'reset') return { name: type, source: 'default' };
      return { name: '', source: 'none' };
    }
    const own = text(el.textContent);
    if (own) return { name: own, source: 'content' };
    const img = el.querySelector('img[alt]');
    if (img && text(img.getAttribute('alt'))) return { name: text(img.getAttribute('alt')), source: 'img alt' };
    const svgTitle = el.querySelector('svg title');
    if (svgTitle && text(svgTitle.textContent)) return { name: text(svgTitle.textContent), source: 'svg title' };
    const title = text(el.getAttribute('title'));
    if (title) return { name: title, source: 'title' };
    return { name: '', source: 'none' };
  };

  const controls = [];
  const fieldSelector = 'input, select, textarea, [contenteditable=""], [contenteditable="true"], [role="textbox"], [role="combobox"], [role="listbox"], [role="slider"], [role="spinbutton"], [role="switch"], [role="checkbox"], [role="radio"]';
  const buttonTypes = ['submit', 'button', 'reset', 'image'];
  let hiddenSkipped = 0;
  for (const el of document.querySelectorAll(fieldSelector)) {
    const tag = el.tagName.toLowerCase();
    const type = tag === 'input' ? (el.getAttribute('type') || 'text').toLowerCase() : tag;
    if (type === 'hidden') continue;
    if (tag === 'input' && buttonTypes.includes(type)) continue;
    if (!rendered(el)) { hiddenSkipped++; continue; }
    const n = nameOf(el);
    const hint = (el.getAttribute('name') || '') + ' ' + (el.id || '') + ' ' + n.name;
    const advisories = [];
    const ac = el.getAttribute('autocomplete');
    if (tag === 'input' && ['text', 'email', 'tel', 'url', 'search', 'password'].includes(type)) {
      if (/e-?mail/i.test(hint) && type !== 'email') advisories.push('Looks like an email field but type is "' + type + '": use type="email".');
      if (/(phone|mobile|tel)\\b/i.test(hint) && type !== 'tel') advisories.push('Looks like a phone field but type is "' + type + '": use type="tel".');
      if (/(e-?mail|phone|mobile|\\btel\\b|first.?name|last.?name|full.?name|\\bname\\b|address|postcode|zip|city|country|organi[sz]ation|company)/i.test(hint) && !ac && type !== 'search') {
        advisories.push('Collects personal data without an autocomplete attribute (WCAG 2.2 SC 1.3.5 Identify Input Purpose, level AA).');
      }
    }
    if (n.source === 'aria-label' || n.source === 'title') advisories.push('Named by ' + n.source + ' only: there is no visible label element. Confirm the purpose is visible on screen.');
    controls.push({
      kind: 'field', selector: qaCssPath(el), tag, type, name: el.getAttribute('name') || null,
      label: n.name.slice(0, 80), labelSource: n.source,
      labelled: !['none', 'placeholder'].includes(n.source),
      required: el.required === true || el.getAttribute('aria-required') === 'true',
      autocomplete: ac, inForm: !!el.closest('form'), advisories,
    });
  }
  for (const el of document.querySelectorAll('button, [role="button"], input[type="submit"], input[type="button"], input[type="reset"], input[type="image"]')) {
    if (!rendered(el)) { hiddenSkipped++; continue; }
    const n = buttonName(el);
    controls.push({
      kind: 'button', selector: qaCssPath(el), tag: el.tagName.toLowerCase(), type: el.getAttribute('type') || null, name: el.getAttribute('name') || null,
      label: n.name.slice(0, 80), labelSource: n.source, labelled: n.source !== 'none',
      required: false, autocomplete: null, inForm: !!el.closest('form'), advisories: [],
    });
  }
  const forms = Array.from(document.forms).filter(rendered).map((f) => ({
    selector: qaCssPath(f),
    action: f.getAttribute('action'), method: (f.getAttribute('method') || 'get').toLowerCase(),
    fields: f.querySelectorAll('input:not([type="hidden"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="image"]), select, textarea').length,
    hasSubmit: !!f.querySelector('button:not([type="button"]):not([type="reset"]), input[type="submit"], input[type="image"]'),
    novalidate: f.hasAttribute('novalidate'),
  }));
  return { forms, controls, hiddenSkipped };
})()`;

export async function checkForms({ browser, targets, onProgress = () => {} }) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const pages = []; const unlabelled = []; const advisories = []; const pageErrors = [];
  let fields = 0; let buttons = 0; let forms = 0;
  for (const target of targets) {
    const page = await context.newPage();
    try {
      await gotoSettled(page, target.url);
      const result = await page.evaluate(FORMS_FN);
      pages.push({ url: target.url, ...result });
      forms += result.forms.length;
      for (const c of result.controls) {
        if (c.kind === 'field') fields++; else buttons++;
        if (!c.labelled) {
          unlabelled.push({
            page: target.url, selector: c.selector, kind: c.kind, type: c.type,
            reason: c.labelSource === 'placeholder' ? `Placeholder only ("${c.label}"): a placeholder disappears on input and is not a label` : c.kind === 'button' ? 'Button has no accessible name' : 'No label, aria-label or aria-labelledby',
          });
        }
        for (const note of c.advisories) advisories.push({ page: target.url, selector: c.selector, note });
      }
      for (const f of result.forms) {
        if (f.fields > 0 && !f.hasSubmit) advisories.push({ page: target.url, selector: f.selector, note: 'Form has fields but no submit button: Enter-to-submit and assistive technology depend on one.' });
      }
    } catch (err) {
      pageErrors.push({ page: target.url, error: String(err.message || err).split('\n')[0].slice(0, 200) });
    }
    await page.close().catch(() => {});
    onProgress(target);
  }
  await context.close();
  return {
    pagesChecked: pages.length, forms, fields, buttons,
    unlabelled, advisories, pageErrors, pages,
    pass: unlabelled.length === 0 && pageErrors.length === 0,
  };
}
