import fs from 'node:fs';
const d = JSON.parse(fs.readFileSync('./research/barometre-2026-12-18/raw.json', 'utf8'));

const esc = (v) => String(v === '' ? '' : v).replace(/"/g, '""');
const services = d.services;
const header = [
  'Service', 'Official URL', 'Country', 'Model', 'Access', 'Ads', 'Status', 'HTTP status',
  'Final URL', 'Redirected', 'Redirect hops', 'Response time ms', 'Page size KB', 'Scripts',
  'External hosts', 'Ad tech vendors', 'Ad tech count', 'Analytics vendors', 'Consent vendors',
  'Video vendors', 'Forms', 'Password inputs', 'Email inputs', 'Sign-in mentions',
  'Sign-up mentions', 'Credit card mentions', 'No credit card mentions', 'Free trial mentions',
  'Subscription mentions', 'Ad-free mentions', 'Geo mentions', 'Challenge',
];
const lines = [header.map((h) => '"' + esc(h) + '"').join(',')];
for (const s of services) {
  const c = s.crawl || {};
  const t = c.text || {};
  const joinLabels = (arr) => (arr || []).map((v) => v.label).join('; ');
  const adTech = joinLabels(c.adTech);
  const analytics = joinLabels(c.analytics);
  const consent = joinLabels(c.consent);
  const video = joinLabels(c.video);
  const adTechCount = (c.adTech || []).reduce((a, v) => a + (v.count || 0), 0);
  const row = [
    s.name, s.officialUrl, s.country, s.model, s.accessFilter, s.adsFilter, s.statusTone,
    c.httpStatus, c.finalUrl, c.redirected ? 1 : 0, c.redirectHops || 0, c.elapsedMs,
    Math.round((c.bodyBytes || 0) / 1024), c.scriptsTotal || 0,
    (c.externalScriptHosts || []).join('; '), adTech, adTechCount, analytics, consent, video,
    c.forms || 0, c.passwordInputs || 0, c.emailInputs || 0, t.signIn || 0, t.signUp || 0,
    t.creditCard || 0, t.noCreditCard || 0, t.freeTrial || 0, t.subscription || 0, t.adFree || 0,
    t.freeWord || 0, t.geoMention || 0, c.challenge || '',
  ];
  lines.push(row.map((v) => '"' + esc(v) + '"').join(','));
}
fs.writeFileSync('src/pages/barometre/barometre-2026-12-18.csv', lines.join('\n'));
console.log('CSV lignes écrites :', lines.length);
