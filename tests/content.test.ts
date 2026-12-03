import assert from 'node:assert/strict';
import { test } from 'node:test';
import { addons, validateAddons } from '../content/addons.ts';
import { business, validateBusiness } from '../content/business.ts';
import { faqItems, validateFaq } from '../content/faq.ts';
import { formatUsd, packages, validatePackages } from '../content/packages.ts';
import { businessStructuredData, jsonLd } from '../lib/structured-data.ts';

test('business content has actionable required fields and valid hours', () => {
  assert.doesNotThrow(() => validateBusiness(business));
  assert.throws(() => validateBusiness({ ...business, email: 'not-an-email' }), /business\.email/);
  assert.throws(
    () => validateBusiness({ ...business, enquiries: { ...business.enquiries, usefulToInclude: [''] } }),
    /usefulToInclude\[0\]/,
  );
});

test('security packages validate IDs, codes, pricing, enums, hardware lists, and featured flags', () => {
  assert.equal(packages.length, 8);
  assert.doesNotThrow(() => validatePackages(packages));
  assert.equal(formatUsd(1690), '$1,690');

  assert.throws(
    () => validatePackages([packages[0], { ...packages[1], id: packages[0].id }, ...packages.slice(2)]),
    new RegExp(packages[0].id),
  );
  assert.throws(
    () => validatePackages(packages.map(p => (p.id === 'home-cctv-4cam' ? { ...p, installedPriceUsd: 0 } : p))),
    /home-cctv-4cam/,
  );
  assert.throws(
    () => validatePackages(packages.map(p => (p.id === 'home-alarm-smart' ? { ...p, optionalMonitoringMonthlyUsd: -5 } : p))),
    /home-alarm-smart/,
  );
  assert.throws(
    () => validatePackages(packages.map(p => (p.id === 'shop-cctv-8cam' ? { ...p, hardwareIncluded: [] } : p))),
    /shop-cctv-8cam/,
  );
  assert.throws(
    () => validatePackages(packages.map(p => (p.propertyType === 'shop' ? { ...p, featured: false } : p))),
    /shop package must have featured/,
  );
});

test('hardware add-ons validate IDs, codes, positive prices, and compatibleWith references', () => {
  assert.equal(addons.length, 6);
  assert.doesNotThrow(() => validateAddons(addons));

  assert.throws(
    () => validateAddons(addons.map(a => (a.id === 'addon-4k-turret' ? { ...a, installedPriceUsd: -10 } : a))),
    /addon-4k-turret/,
  );
  assert.throws(
    () => validateAddons(
      addons.map(a => (a.id === 'addon-ups-battery' ? { ...a, compatibleWith: ['invalid' as never] } : a)),
    ),
    /addon-ups-battery/,
  );
});

test('technical FAQ items validate unique URL-safe IDs, topics, and non-empty copy', () => {
  assert.equal(faqItems.length, 6);
  assert.doesNotThrow(() => validateFaq(faqItems));

  assert.throws(
    () => validateFaq(faqItems.map(f => (f.id === 'faq-monthly-fees' ? { ...f, answer: '   ' } : f))),
    /faq-monthly-fees/,
  );
});

test('structured data emits HomeAndConstructionBusiness with OfferCatalog and escapes JSON-LD', () => {
  const schema = businessStructuredData();
  assert.equal(schema['@type'], 'HomeAndConstructionBusiness');
  assert.equal(schema.email, business.email);
  assert.equal(schema.hasOfferCatalog.itemListElement.length, packages.length);

  const value = { name: '</script><script>alert(1)</script>', text: '< & >' };
  const encoded = jsonLd(value);
  assert.ok(!encoded.includes('<'), 'JSON-LD must escape <');
  assert.deepEqual(JSON.parse(encoded), value);
});
