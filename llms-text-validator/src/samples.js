/* Sample files for the "Sample file" and "Sample with problems" buttons. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.LlmsTxtSamples = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var good = [
    '# Acme Industrial',
    '',
    '> Acme makes precision investment castings for aerospace and energy OEMs, from two plants in Pune and Chennai.',
    '',
    'Base URL: https://acme-industrial.example/',
    '',
    'Founded 1998. About 1,200 employees. AS9100D and ISO 9001 certified.',
    'We manufacture to customer drawings only; we are not a distributor.',
    '',
    '## Capabilities',
    'Core processes and limits.',
    '- [Investment casting](capabilities/investment-casting.md): Alloys, part sizes up to 40 kg, tolerances',
    '- [CNC machining](capabilities/machining.md): 5-axis finishing, inspection, surface treatments',
    '',
    '## Industries',
    '- [Aerospace](industries/aerospace.md): Engine and airframe castings, approvals held',
    '- [Energy](industries/energy.md): Turbine components for gas and steam turbines',
    '',
    '## Proof',
    '- [Turbine housings case study](work/turbine-housings.md): Lead time cut from 16 to 9 weeks',
    '- [Quality certificates](quality/certificates.md): AS9100D, ISO 9001, NADCAP scope',
    '',
    '## Company',
    '- [Request a quote](contact/quote.md): What to send, response times, NDA process',
    ''
  ].join('\n');

  var problems = [
    'Welcome to our site!',
    '# Acme Industrial',
    '',
    '> Acme is the world-class, industry-leading leader in precision castings.',
    '> We serve aerospace, energy, defence, rail and more, with unparalleled quality.',
    '>',
    '> Call us on +91 44 1234 5678 or email sales@acme-industrial.example.',
    '',
    '---',
    '',
    '## Products',
    '- [Investment casting](https://acme-industrial.example/casting/):',
    '  Our investment casting service delivers exceptional results for every customer.',
    '- [CNC machining](http://acme-industrial.example/machining/?utm_source=llms) 5-axis machining',
    '- Heat treatment and coating',
    '- [Investment casting](https://acme-industrial.example/casting/): Casting again',
    '',
    '### Alloys',
    'We pour steel, nickel and cobalt alloys.',
    '',
    '## Glossary (Preferred Definitions for AI Citation)',
    '**Investment casting**: A process where wax patterns are coated in ceramic.',
    '',
    '## Optional',
    '- [Sitemap](https://acme-industrial.example/sitemap.xml)',
    '',
    '## Careers',
    '',
    '# Contact',
    'Base URL: acme-industrial.example',
    ''
  ].join('\n');

  return { good: good, problems: problems };
});
