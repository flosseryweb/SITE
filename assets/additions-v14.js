/* V1.4: the Chiropractic Care and Regenerative Aesthetics pages, redone from the client's doc
   ("Flossery Website Updates: Chiropractic and Regenerative Aesthetics", Dec 10). Replaces the blocks V1.3 took from the live site.
   Block types are those of services-full.js plus three the V1.4 page code adds:
     cta  {x, call}  : booking button with its own label, and "or call" when call is true
     bio  {x, to}    : link to a person's bio on the Team page (to = the person's anchor id)
     link {x, to}    : link to another treatment's page (as before)
   `**bold**` inside text is bold (rich() in V1.4). Search keeps reading these blocks, so every word here is searchable.
   Not shown in a mockup: the title tag, meta description and meta keywords, the heading levels' HTML and the alt text rules
   (those go to the web developer in the doc). The image alt texts below follow the doc. */
(function () {
  const SF = window.SERVICES_FULL = window.SERVICES_FULL || {};
  const words = bl => bl.reduce((n, b) => n + (b.items ? b.items.map(i => (i.b || '') + ' ' + i.x).join(' ') : (b.b || '') + ' ' + (b.x || '')).split(/\s+/).filter(Boolean).length, 0);
  const faq = (q, a) => [{ t: 'h3', x: q }, { t: 'p', x: a }];

  const chiro = [
    { t: 'h2', x: 'What most people think chiropractic is' },
    { t: 'p', x: 'Most people picture a quick twist and a pop. That’s one small piece of a much bigger picture.' },
    { t: 'p', x: 'At The Flossery, chiropractic care is about how well your **nervous system, joints, muscles, and movement patterns work together.** Your spine protects your nervous system, and your nervous system helps coordinate how you move, balance, react, breathe, and recover.' },
    { t: 'p', x: 'When something is out of balance, your body compensates. Over time, those compensations can show up as pain, tension, headaches, poor posture, or feeling “off” without a clear reason.' },
    { t: 'p', x: 'We look for **why** your body is compensating, and we use gentle techniques to help it function better.' },

    { t: 'h2', x: 'The only chiropractor on your dental team' },
    { t: 'p', x: 'Your jaw, neck, posture, and airway all affect one another. A tight neck can influence how your jaw moves, and your jaw position can affect your posture and breathing.' },
    { t: 'p', x: 'Dr. Johnson works side by side with The Flossery’s dentists and orthodontic team, so your care can be **coordinated instead of siloed.** For patients in orthodontic treatment, jaw therapy, or airway and sleep care, she helps support the body’s structure and function so your treatment has the best foundation to work from.' },
    { t: 'p', x: '“Most chiropractors never see your dental records, and most dentists never see your spine. Here, they’re in the same conversation.”' },

    { t: 'h2', x: 'Meet Dr. Katie Johnson' },
    { t: 'img', src: 'katie.jpg', alt: 'Dr. Katie Johnson, DC' },
    { t: 'p', x: 'Dr. Katie Johnson, DC, is a graduate of Sherman College of Chiropractic. She is certified in **Applied Kinesiology** and **Torque Release Technique**, with additional training in **pediatric and perinatal care.**' },
    { t: 'p', x: 'Her care is gentle, thorough, and personal. She evaluates how your whole body is working, including posture, movement, muscle function, and nervous system patterns, and builds a plan around you.' },
    { t: 'p', x: 'She has a special interest in how posture, breathing, sleep, and jaw function connect.' },
    { t: 'bio', x: 'Read Dr. Johnson’s full bio', to: 'p-katie-johnson' },

    { t: 'h2', x: 'Gentle by design' },
    { t: 'p', x: 'Many adjustments at The Flossery involve **no twisting and no forceful cracking.** Torque Release Technique is a low-force method, and Dr. Johnson chooses techniques based on your age, comfort, and body. That’s why her care works for a nervous first-timer, a newborn, a pregnant mother, and an 85-year-old.' },

    { t: 'h2', x: 'Who we help' },
    { t: 'ul', items: [
      { b: 'Jaw, headache, and TMJ patients', x: 'care coordinated with your dental team' },
      { b: 'Orthodontic and airway patients', x: 'support for posture, breathing, and function alongside treatment' },
      { b: 'Pregnancy and postpartum', x: 'gentle care to support comfort, posture, and movement' },
      { b: 'Babies and children', x: 'age-appropriate, very gentle care' },
      { b: 'Adults and athletes', x: 'neck and back pain, stiffness, posture, performance, and recovery' },
      { b: 'Seniors', x: 'care adapted to support mobility, balance, and comfort' },
      { b: 'Anyone who wants to feel better', x: 'not just less sore' },
    ] },

    { t: 'h2', x: 'What to expect at your first visit' },
    { t: 'ul', items: [
      { b: 'We listen', x: 'your history, symptoms, and goals' },
      { b: 'We evaluate', x: 'posture, movement, joint motion, muscle function, and nervous system patterns' },
      { b: 'We explain', x: 'what Dr. Johnson finds, in plain language' },
      { b: 'We start gently', x: 'if care is appropriate, treatment may begin that day' },
      { b: 'We build a plan', x: 'how often to come and what to do between visits, coordinated with your dental team if you’re a Flossery patient' },
    ] },
    { t: 'p', x: '**Evaluation: $199**' },
    { t: 'cta', x: 'Book Your $199 Evaluation' },

    { t: 'h2', x: 'Frequently asked questions' },
    ...faq('Will you crack my back?', 'Not necessarily. Many adjustments are gentle and involve no popping or twisting.'),
    ...faq('Is it safe for babies, pregnancy, and older adults?', 'Dr. Johnson uses gentle techniques adapted to each person and has specific training in pediatric and perinatal care. She’ll evaluate first and will refer you elsewhere if another provider is the better fit.'),
    ...faq('What is applied kinesiology?', 'A hands-on approach that evaluates muscle function and movement, alongside posture and your health history, to help guide care.'),
    ...faq('Do I need to be in pain?', 'No. Many patients come for prevention, performance, or because they feel generally “off.”'),
    ...faq('I’m already a dental or ortho patient here. How does this work together?', 'Dr. Johnson can coordinate with your dentist or orthodontist on jaw, posture, and airway concerns so everyone is working from the same picture. Just let us know at your visit.'),

    { t: 'h2', x: 'Ready to feel what whole-body chiropractic is like?' },
    { t: 'cta', x: 'Book Your $199 Evaluation', call: true },
  ];

  const aes = [
    { t: 'h2', x: 'A different way to age well' },
    { t: 'p', x: 'Most cosmetic treatments work by relaxing muscles or adding volume. Ours work by **encouraging your own tissue to renew itself**, supporting collagen, skin quality, and healthy-looking tone and texture.' },
    { t: 'p', x: 'The results are subtle by design: refreshed, rested, and still unmistakably you.' },
    { t: 'p', x: 'It’s the same philosophy as everything we do at The Flossery: support the body’s natural ability to heal, use what fits the individual, and think long-term.' },

    { t: 'h2', x: 'Our treatments' },
    { t: 'h3', x: 'Fotona SmoothLase®: firmer, smoother skin' },
    { t: 'p', x: 'Laser energy gently stimulates collagen remodeling to help firm skin, soften fine lines, and improve texture, without injections.' },
    { t: 'h3', x: 'Fotona LipLase®: fuller-looking lips' },
    { t: 'p', x: 'An injection-free option for patients who want fuller-looking lips while keeping a natural shape.' },
    { t: 'h3', x: 'PRF (Platelet-Rich Fibrin): your own growth factors' },
    { t: 'p', x: 'Made from a small sample of your blood, PRF concentrates your body’s own healing proteins and is used to support skin quality and soften areas like under-eye hollows and marionette lines. Because it’s made from you, it’s an option for people who want to avoid synthetic products.' },
    { t: 'h3', x: 'PRP (Platelet-Rich Plasma)' },
    { t: 'p', x: 'A related treatment using your own platelets to support skin renewal.' },
    { t: 'h3', x: 'Combination plans' },
    { t: 'p', x: 'Many patients do best with a personalized plan. Candace will recommend only what makes sense for you.' },

    { t: 'h2', x: 'What we can help with' },
    { t: 'ul', items: [
      { x: 'Fine lines and skin texture' }, { x: 'Skin firmness and tone' }, { x: 'Lip fullness' },
      { x: 'Under-eye hollows' }, { x: 'Marionette lines' }, { x: 'Overall skin quality and a refreshed look' },
    ] },

    { t: 'h2', x: 'Coordinated with your dental and sleep care' },
    { t: 'p', x: 'Because Candace works inside a biological dental practice, your aesthetic care can fit with the rest of your treatment instead of happening in isolation.' },
    { t: 'ul', items: [
      { b: 'After lip tie release', x: 'once the area has healed, LipLase® can help address how the lips look and feel, supporting a natural, fuller-looking result.' },
      { b: 'With NightLase® for snoring', x: 'if you’re already being treated for snoring or sleep-related breathing concerns, your team can plan your laser care together.' },
      { b: 'With cosmetic and functional dental work', x: 'your dentist and Candace can coordinate timing and goals so treatments complement each other.' },
    ] },
    { t: 'link', x: 'Tongue Tie Release', to: 'Tongue Tie Release' },
    { t: 'link', x: 'Snoring and Sleep Apnea', to: 'Snoring and Sleep Apnea' },
    { t: 'link', x: 'Smile Makeovers', to: 'Smile Makeovers' },
    { t: 'p', x: 'Just let us know at your consultation which care you’re already receiving here.' },

    { t: 'h2', x: 'Meet Candace Rodrigues, RN' },
    { t: 'img', src: 'candace.jpg', alt: 'Candace Rodrigues, RN, regenerative aesthetics provider at The Flossery' },
    { t: 'p', x: 'Candace is a registered nurse and licensed cosmetologist with more than six years of nursing experience, including community health, and four years specializing in medical aesthetics. That combination gives her a clinical understanding of skin health along with a trained eye for facial harmony.' },
    { t: 'p', x: 'Her philosophy is simple: support the body’s ability to heal, and enhance each person’s natural features rather than changing them. She takes the time to listen, educate, and build a plan around your goals.' },
    { t: 'bio', x: 'Read Candace’s full bio', to: 'p-candace-rodrigues' },

    { t: 'h2', x: 'Why choose The Flossery?' },
    { t: 'ul', items: [
      { b: 'Injection-free, by design', x: 'Our whole approach is built on your own biology.' },
      { b: 'Nurse-led care', x: 'Treatments are provided by a registered nurse with clinical and aesthetic training.' },
      { b: 'Natural-looking results', x: 'Refreshed, never overdone.' },
      { b: 'Whole-person philosophy', x: 'Skin reflects health, sleep, stress, and inflammation, and we look at the bigger picture.' },
    ] },

    { t: 'h2', x: 'What to expect' },
    { t: 'ul', items: [
      { b: 'Free consultation', x: 'Candace reviews your goals, skin, and health history.' },
      { b: 'Personalized plan', x: 'a clear recommendation based on your goals.' },
      { b: 'Treatment', x: 'performed by Candace in our Waltham office.' },
      { b: 'Follow-up', x: 'results build over time as your body responds, and some plans include multiple sessions.' },
    ] },
    { t: 'cta', x: 'Book Your Free Consultation' },

    { t: 'h2', x: 'Frequently asked questions' },
    ...faq('Why a regenerative approach?', 'We focus on regenerative approaches that support your skin’s own biology. Other cosmetic options work differently, and some people prefer them. If we think another option would serve you better, we’ll tell you honestly.'),
    ...faq('Is PRF safe?', 'It’s made from your own blood, which lowers the risk of allergic reaction. As with any procedure, there are possible side effects such as bruising, swelling, or infection, and Candace will review them with you.'),
    ...faq('Is the consultation really free?', 'Yes, with no obligation.'),

    { t: 'h2', x: 'Ready for a more natural approach?' },
    { t: 'cta', x: 'Book Your Free Consultation', call: true },
  ];

  SF['Chiropractic Care'] = Object.assign({}, SF['Chiropractic Care'], {
    banner: 'Chiropractic Is More Than Cracking Your Back',
    h1: 'Gentle, whole-body chiropractic care in Waltham, from newborns to seniors, coordinated with your jaw, airway, and orthodontic care.',
    cta: 'Book Your $199 Evaluation',
    removed: [], changed: [], quotes: [], blocks: chiro, words: words(chiro),
  });
  SF['Regenerative Aesthetics'] = Object.assign({}, SF['Regenerative Aesthetics'], {
    banner: 'Natural Rejuvenation. Beautifully You.',
    h1: 'Regenerative aesthetics in Waltham: laser and PRF treatments that help your skin rebuild itself. No injectables. Just your own biology.',
    cta: 'Book Your Free Consultation',
    rnote: 'Photos shared with patient permission. Results vary.',
    ig: 'https://www.instagram.com/the_flossery/',
    removed: [], changed: [], quotes: [], blocks: aes, words: words(aes),
  });
})();
