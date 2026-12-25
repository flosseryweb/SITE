/* V1.3 additions (client notes of 2026-11-28). Loaded ONLY by V1.3+, after data.js, brief.js and testimonials.js,
   so the shared files keep showing older versions exactly as they were. Each change says where it came from. */
(function () {
  const T = window.TESTIMONIALS, B = window.BRIEF, D = window.FLOSSERY;

  // Client: "Please remove holistic dental cleanings service".
  const drop = 'Holistic Dental Cleanings';
  B.pillars.forEach(p => p.groups.forEach(g => { g.items = g.items.filter(n => n !== drop); }));
  (D.serviceGroups || []).forEach(g => { if (g.items) g.items = g.items.filter(n => n !== drop); });
  if (window.SERVICES) delete window.SERVICES[drop];

  // Airway Improvement: in the live site's main Services menu, missing from V1.2.
  const air = B.pillars.find(p => p.id === 'breathe').groups.find(g => g.name === 'Airway & Facial Development');
  if (air && !air.items.includes('Airway Improvement')) air.items.push('Airway Improvement');

  // Client: "add the vomiting YouTube video to pediatrics and tongue tie release". A video shows on the page of its
  // `svc` and of every service in `also`.
  const vom = T.videos.find(v => v.id === 'xZYfifyPATA');
  if (vom) { vom.also = ['Pediatric Dentistry', 'Tongue Tie Release']; vom.title = 'Daily vomiting gone: a parent’s review'; }
  // Two more of the practice's own videos from the live service pages (local copies in assets/testimonials/).
  T.videos.push(
    { id: 'j8_LbFPjttU', cat: 'smile', svc: 'Pediatric Dentistry', title: 'Tear-free dental care for kids' },
    { id: 'ERfdTe3rNr0', cat: 'thrive', svc: 'Jaw Pain and Headaches', title: 'Jaw pain and headache relief' },
  );
  // Educational (not testimonials): shown on the service page only.
  T.edu = [
    { id: 'h2qeXAE_6l0', svc: 'Dental Extractions', title: 'After your extraction: instructions from our team' },
  ];

  // Client's regenerative-aesthetics before/afters. Eyes covered on all but the eye close-up (client's rule);
  // pairs aligned on pupils (tools/esthetics_pairs.py). `ratio` = the photo's shape. Captions are drafts.
  T.results.push(
    { cat: 'thrive', svc: 'Regenerative Aesthetics', pair: 'e1', label: 'Skin tone and texture', ratio: '3/4' },
    { cat: 'thrive', svc: 'Regenerative Aesthetics', pair: 'e2', label: 'Under-eye area', ratio: '2/1', eyes: true },
    { cat: 'thrive', svc: 'Regenerative Aesthetics', pair: 'e3', label: 'Pigmentation and tone', ratio: '3/4' },
  );

  window.V13 = {
    // Client: "We lost … the provider referral page". Live: /referring-providers (JotForm "Referral Form") + a printable PDF.
    referral: {
      title: 'Referring Providers',
      intro: 'Thank you for trusting us with your patients. Send a referral online and our team will contact the patient to schedule, or use the printable form.',
      fields: [
        ['Contact name', 'text', true], ['Referring office', 'text', true], ['Office email', 'email', true],
        ['Office phone number', 'tel', true], ['Fax number', 'tel', true], ['Patient name', 'text', true],
        ['Patient phone number', 'tel', true], ['Patient email', 'email', true],
      ],
      // From the printable PDF ("Sleep Apnea and TMJ Referral"): what the patient is referred for, and findings.
      reasons: ['Possible sleep apnea', 'Diagnosed sleep apnea, oral appliance (E0486)', 'TMJ pain', 'Something else'],
      findings: ['Does not tolerate CPAP', 'Drug-resistant hypertension', 'Snoring', 'Mouth breathing', 'Jaw pain', 'Headaches', 'Locked jaw', 'Tooth wear'],
      pdfLabel: 'Printable referral form (PDF)',
      pdfNote: 'The current PDF still shows the old address (32 South Street, Suite 100). It needs the new address before it goes back up.',
      fax: '781-209-0234',
    },
    // Client: "We lost … the subscribe button". Live: Mailchimp sign-ups on every page (two special reports + newsletter).
    newsletter: {
      eyebrow: 'Stay in touch',
      h: 'Notes on whole-body health, now and then.',
      body: 'Occasional news from The Flossery. Ask for either of our special reports and we’ll send it to you.',
      reports: ['Special report: How gum disease affects your overall health', 'Special report: The dangers of snoring and sleep apnea'],
      cta: 'Subscribe',
      done: 'Thank you. If you’re new to our list, please check your email for a confirmation message.',
      note: 'If you don’t see it within a few minutes, check your spam folder.',
    },
    // Client: "We lost … the Abu Dhabi page". Not found on myflossery.com (live, or in the Internet Archive since 2020).
    abuDhabi: {
      title: 'Abu Dhabi',
      note: 'Placeholder. We couldn’t find this page on myflossery.com or in the web archive. Please send us the link or the text and we’ll rebuild it here.',
    },
  };
})();
