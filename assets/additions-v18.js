/* V1.8 additions (client, Dec 11). Loaded only by V1.8, after additions-v15.js.
   - Orthodontic before/afters: five new pairs from the client's slides (cropped to the photos, exposure matched, no names)
     plus the three crowding pairs (g7 to g9) from the live Before and After Gallery that are already in the Breathe results.
     They show on the Functional Orthodontics page and on the Abu Dhabi page (`abu: true`); the Breathe page keeps all of them.
   - Regenerative Aesthetics: one more arm before/after (e4).
   - Videos: Chiropractic Care (Dr. Katie Johnson's reel) and Regenerative Aesthetics (the esthetician's four videos). */
(function () {
  const T = window.TESTIMONIALS;
  // V1.9 (client, Dec 11): only "Book a discovery call" goes to Setmore; every other "Book a consultation" / "Contact us" button opens the Jotform.
  const D = window.FLOSSERY;
  D.book = '#contact';   // every Book button opens the Contact page, which has the Jotform embedded
  const ORTHO = 'Functional Orthodontics';
  [['o1', 'Smile alignment'], ['o2', 'Smile alignment'], ['o3', 'Smile alignment'],
   ['o4', 'A younger patient’s smile alignment'], ['o5', 'A child’s smile alignment']]
    .forEach(([pair, label]) => T.results.push({ cat: 'breathe', svc: ORTHO, abu: true, pair, label }));
  ['g7', 'g8', 'g9'].forEach(id => { const r = T.results.find(x => x.pair === id); if (r) { r.svc = ORTHO; r.abu = true; } });
  // eyes: true only blanks the “Eyes covered for privacy” note, which doesn’t apply to an arm
  T.results.push({ cat: 'thrive', svc: 'Regenerative Aesthetics', pair: 'e4', label: 'Upper arm', ratio: '8/5', eyes: true });

  window.V18 = {
    videos: {
      'svc/biological-dentistry': {
        eb: 'Video', h: 'Inside The Flossery.',
        items: [{ f: 'sizzle-reel', t: 'The Flossery welcome reel', s: 'Plays silently as you scroll to it · turn the sound on in the video controls' }],
      },
      'svc/chiropractic-care': {
        eb: 'Video', h: 'Meet Dr. Johnson.',
        items: [{ f: 'chiro-reel', t: 'Chiropractic care with Dr. Katie Johnson', s: 'About 30 seconds · with sound' }],
      },
      'svc/regenerative-aesthetics': {
        eb: 'Videos', h: 'From our esthetician.',
        items: [
          { f: 'aes-1', t: 'The process and the results', s: 'With sound' },
          { f: 'aes-2', t: 'A word from our esthetician', s: 'With sound' },
          { f: 'aes-3', t: 'In the treatment room', s: 'With sound' },
          { f: 'aes-4', t: 'A LipLase journey', s: 'With sound' },
        ],
        note: 'Shared with patient permission. Results vary.',
      },
    },
  };
})();

/* V1.9 (client, Dec 11): the Abu Dhabi page rebuilt word for word from the client's text of the live page
   (myflossery.com/abu-dhabi), plus the Google review, two before/after pairs and the mouth-breathing graphic the client sent.
   The viewer swaps the 'abu-dhabi' route for V19.abuRoute (see V1.9/index.html). */
(function () {
  const FORM = 'https://form.jotform.com/263441881341052';
  const li = a => a.map(x => `<li>${x}</li>`).join('');
  window.V19 = {
    form: FORM,
    // The page runtime strips <video> elements that are in a route's own markup, so the video is added after the page is drawn
    mountVideo() {
      document.querySelectorAll('.abu-vd[data-src]:not([data-ok])').forEach(f => {
        f.dataset.ok = '1';
        const v = document.createElement('video');
        v.src = f.dataset.src; v.poster = f.dataset.poster; v.controls = true; v.playsInline = true; v.preload = 'none';
        v.width = 404; v.height = 720; v.setAttribute('aria-label', f.dataset.label || 'Patient video');
        f.prepend(v);
      });
    },
    // Two extra before/after pairs for the Abu Dhabi grid: the profile pair (eyes already covered) and the front-teeth pair
    pairs: [
      { cat: 'breathe', pair: 'ab1', label: 'Profile before and after orthodontics', ratio: '6/5', eyes: true },
      { cat: 'breathe', pair: 'ab2', label: 'Smile before and after orthodontics', ratio: '16/9', eyes: true },
    ],
    abuRoute(c) {
      const { esc, pic, img, more, slug, chebbi, T, baGrid, V13 } = c;
      const WA = 'https://wa.me/971562288379', MAIL = 'dryasminabudhabi@gmail.com';
      const book = (V13.book || {}).url;
      const pillars = [
        ['01.', 'Airway & Breathing', 'Healthy breathing is foundational to health.',
          ['Nasal breathing, proper tongue posture, and adequate airway function play important roles in sleep, oral function, and facial development.',
           'Dr. Chebbi looks beyond obvious symptoms to understand potential contributors to mouth breathing, snoring, congestion, and disrupted sleep.',
           'An airway-focused evaluation considers oral structures, breathing patterns, and signs that may warrant further assessment or collaboration with other healthcare professionals.'],
          null, null, ['Snoring and Sleep Apnea', 'svc/snoring-and-sleep-apnea']],
        ['02.', 'Facial Growth & Development', 'Supporting how the face grows, not just how the teeth look.',
          ['The relationship between the upper and lower jaws, dental arches, tongue posture, and oral muscle function all influence craniofacial development.',
           'Functional orthodontics and early orthodontic assessment can help identify developmental concerns while children are still growing.'],
          ['An individualized evaluation may consider:', ['Upper and lower jaw development', 'Narrow dental arches and palate development', 'Dental crowding and bite relationships', 'Crossbites and developing malocclusions', 'Tongue posture and oral habits', 'Breathing patterns and airway concerns']],
          ['The goal is to recognize opportunities for healthy development and determine whether early intervention may be appropriate.'], ['Functional Orthodontics', 'svc/functional-orthodontics']],
        ['03.', 'TMJ & Jaw Function', 'Understanding the connection between your jaw, muscles, and bite.',
          ['The temporomandibular joints connect the jaw to the skull and work alongside the muscles of the face, head, and neck.'],
          ['When this system is not functioning comfortably, symptoms may include:', ['Jaw clicking or popping', 'Jaw pain or restricted movement', 'Teeth grinding and clenching', 'Facial muscle tension', 'Headaches, particularly around the temples', 'Discomfort when chewing', 'Jaw fatigue or changes in bite']],
          ['A comprehensive TMJ evaluation considers joint movement, muscle function, bite relationships, and relevant contributing factors.',
           'Care is individualized and may involve conservative management, oral appliances, functional exercises, or collaboration with other healthcare professionals.'], ['Jaw Pain and Headaches', 'svc/jaw-pain-and-headaches']],
        ['04.', 'Myofunctional Therapy & Oral Strength', 'Building strength through function.',
          ['The tongue, lips, cheeks, and facial muscles work together to support breathing, swallowing, chewing, speech, and facial development.',
           'Orofacial myofunctional therapy uses targeted exercises and functional retraining to improve muscle coordination, strength, endurance, and resting posture.'],
          ['Therapy may be beneficial for individuals experiencing:', ['Low or dysfunctional tongue posture', 'Open-mouth resting posture', 'Mouth breathing', 'Tongue thrust or swallowing dysfunction', 'Oral muscle coordination difficulties', 'Functional patterns that may contribute to orthodontic relapse']],
          ['The focus is not simply on strengthening muscles, but on teaching them to work together more effectively.'], ['Myofunctional Therapy', 'svc/myofunctional-therapy']],
      ];
      const faqs = [
        ['What is airway-focused dentistry?', 'Airway-focused dentistry considers the relationship between oral structures, jaw development, tongue posture, and breathing. It aims to identify functional concerns that may warrant further evaluation or coordinated care.'],
        ['Can mouth breathing affect facial development in children?', 'Persistent mouth breathing may be associated with altered oral posture and differences in craniofacial development. Identifying the reasons for mouth breathing is important, and assessment may involve dental and medical professionals.'],
        ['What is functional orthodontics?', 'Functional orthodontics considers jaw relationships, dental arch development, bite function, and growth patterns alongside tooth alignment. Some children may benefit from early assessment and appropriately timed intervention.'],
        ['What is myofunctional therapy?', 'Myofunctional therapy is a structured approach to improving the coordination and function of the tongue, lips, cheeks, and facial muscles. It may support more appropriate oral resting posture, swallowing, and breathing habits.'],
        ['Can TMJ problems be related to teeth grinding?', 'Teeth grinding and clenching can contribute to jaw muscle discomfort and may coexist with temporomandibular disorders. A proper assessment helps identify contributing factors and appropriate management.'],
        ['At what age should my child have a facial development assessment?', 'An orthodontic evaluation by age seven is a commonly recommended starting point, although concerns about breathing, oral habits, or jaw development can warrant earlier assessment.'],
        ['Where can I find airway-focused dental care in Abu Dhabi?', 'Dr. Yasmin Chebbi offers an individualized approach focused on airway health, facial development, jaw function, and myofunctional therapy in Abu Dhabi.'],
      ];
      const creds = [
        ['Fellow of the Academy of General Dentistry (FAGD)', 'An honor recognizing a commitment to advanced education and continuing professional development, achieved by approximately 6% of dentists in the United States.'],
        ['Diplomate of the American Board of Dental Sleep Medicine (ABDSM)', 'Recognizing special competency in dental sleep medicine, including the management of snoring and obstructive sleep apnea through oral appliance therapy.'],
        ['ASAP Pathway Comprehensive Provider', 'Advanced training through a program focused on facial development in growing patients.'],
        ['Certified VIVOS Provider', 'Trained in the VIVOS approach to addressing craniofacial and airway-related concerns.'],
      ];
      const res = [...window.V19.pairs, ...T.results.filter(x => x.abu)];
      return `
      <section class="ph ph-solo" id="abu-hd"><div class="wrap">
        <nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="#about">Our approach</a></li><li><span aria-current="page">Abu Dhabi</span></li></ol></nav>
        <div class="g12"><p class="eyebrow">Dr. Yasmin Chebbi</p><h1>A Better Way to Breathe. A Stronger Foundation to Thrive.</h1></div>
        <p class="abu-sub">Airway Health | Facial Development | TMJ &amp; Jaw Function</p>
        <div class="abu-lede">
          <p class="body"><b>The way we breathe, grow, and function shapes more than our smile.</b></p>
          <p class="body">The mouth is the gateway to the body, and its influence extends far beyond teeth.</p>
          <p class="body">Breathing patterns, tongue posture, jaw development, facial growth, and oral muscle function are deeply interconnected. When these systems are not functioning optimally, they may influence sleep, development, comfort, and overall well-being.</p>
          <p class="body">Dr. Yasmin Chebbi takes a comprehensive, whole-person approach to understanding these connections, helping children and adults address functional concerns that extend beyond traditional dentistry.</p>
          <p class="body">With a foundation in Harvard dental education and more than a decade of advanced training in airway health, facial development, and jaw function, Dr. Chebbi brings a different perspective to oral healthcare in Abu Dhabi.</p>
          <p class="body"><b>Because a healthy smile begins long before the teeth are straight.</b></p>
        </div>
        <div class="abu-act"><a class="btn btn-pri" href="${FORM}" target="_blank" rel="noopener">Book a consultation</a><a class="more" href="${WA}" target="_blank" rel="noopener"><span>WhatsApp</span></a><a class="more" href="mailto:${MAIL}"><span>Email</span></a></div><p class="fm-n abu-loc" style="margin-top:14px">Looking for care in Waltham, MA? <a href="/contact/">Book with our Waltham team</a>.</p>
      </div></section>

      <section class="sec bg-ivory" id="abu"><div class="wrap">
        <p class="eyebrow">Beyond straight teeth. Understanding how the face develops.</p>
        <h2>The connection between breathing, facial growth, and overall health.</h2>
        <div class="abu-t"><p class="body">Facial development is about much more than appearance. It involves the coordinated development of the jaws, dental arches, tongue, airway, and surrounding muscles.</p>
        <p class="body">Mouth breathing, poor tongue posture, narrow dental arches, and disrupted sleep can be signs of underlying functional concerns that deserve attention.</p>
        <p class="body">Airway-focused dentistry considers how these structures work together and identifies opportunities to support healthier function and development.</p></div>
        <h3 class="abu-h3">Signs Worth Investigating</h3>
        <ul class="abu-ul">${li(['Mouth breathing or difficulty maintaining nasal breathing', 'Snoring or restless sleep', 'Narrow palate or crowded teeth', 'Teeth grinding and clenching', 'Persistent nasal congestion', 'Poor tongue posture', 'Difficulty chewing or swallowing', 'Jaw clicking, discomfort, or facial muscle tension', 'Frequent headaches or morning fatigue'].map(esc))}</ul>
        <p class="body" style="margin-top:20px">Recognizing these patterns can help identify when further evaluation or early intervention may be beneficial.</p>
      </div></section>

      <section class="sec bg-white" id="abu-pillars"><div class="wrap">
        <p class="eyebrow">The four pillars of functional development</p>
        <div class="abu-pg">${pillars.map(p => `<article class="abu-pl"><span class="abu-n" aria-hidden="true">${esc(p[0])}</span><h3>${esc(p[1])}</h3><p class="abu-s">${esc(p[2])}</p>
          ${p[3].map(t => `<p class="body">${esc(t)}</p>`).join('')}
          ${p[4] ? `<p class="body"><b>${esc(p[4][0])}</b></p><ul class="abu-ul one">${li(p[4][1].map(esc))}</ul>` : ''}
          ${(p[5] || []).map(t => `<p class="body">${esc(t)}</p>`).join('')}
          <p class="svc-link">${more(p[6][0], p[6][1])}</p></article>`).join('')}</div>
      </div></section>

      <section class="sec bg-ivory" id="abu-meet"><div class="wrap">
        <div class="abu-m">
          ${pic(img(chebbi.img), chebbi.name, 'r45')}
          <div><p class="eyebrow">Meet Dr. Yasmin Chebbi</p><h2>Harvard-Educated Dentist. Author. Advocate for Whole-Body Oral Health.</h2>
          <p class="body" style="margin-top:14px;max-width:62ch">Dr. Yasmin Chebbi graduated from Harvard School of Dental Medicine, where she learned the value of total-body care and the importance of caring for patients as oral physicians.</p>
          <p class="body" style="max-width:62ch">Her philosophy is rooted in the understanding that the mouth is not separate from the body, but an integral part of overall health and well-being.</p>
          <p class="body" style="max-width:62ch">Her approach to dentistry extends beyond teeth and smiles. She considers the interconnected relationships between oral health, airway function, facial development, jaw health, sleep, and whole-body function.</p>
          <p class="body" style="max-width:62ch">Dr. Chebbi is the author of <i>Eat, Sleep, Breathe: Oral Health – Why Your Mouth Matters</i>, a book exploring the often-overlooked connection between oral health and overall wellness, available on Amazon and at The Flossery.</p>
          <p class="svc-link">${more('Read her full bio', 'team', slug(chebbi.name))} <a class="more" href="${book}" target="_blank" rel="noopener"><span>Her book on Amazon</span></a></p></div>
        </div>
        <h3 class="abu-h3">Advanced Education &amp; Professional Distinctions</h3>
        <dl class="abu-cr">${creds.map(c => `<div><dt>${esc(c[0])}</dt><dd>${esc(c[1])}</dd></div>`).join('')}</dl>
        <h3 class="abu-h3">A Decade of Advanced Training</h3>
        <div class="abu-t"><p class="body">Dr. Chebbi has completed more than 1,000 hours of continuing education over 10 years, with a focus on facial development, airway health, jaw pain, and whole-body alignment.</p>
        <p class="body">This extensive educational foundation allows her to approach patient concerns from a broader perspective, considering not only what is happening, but why.</p>
        <p class="body">Her philosophy is simple:</p>
        <blockquote class="abu-bq">Understanding how the body functions is just as important as treating what we see.</blockquote>
        <p class="body">Whether working with a growing child or an adult experiencing airway or jaw concerns, Dr. Chebbi looks beyond isolated symptoms to understand the bigger picture.</p>
        <p class="body">Her goal is to support healthier breathing, balanced facial development, functional strength, and lifelong well-being.</p></div>
      </div></section>

      <section class="sec bg-white" id="abu-care"><div class="wrap">
        <p class="eyebrow">Care for children &amp; adults</p>
        <div class="abu-cg">
          <article><h3>For Children: Building a Healthy Foundation for Life</h3>
            <p class="body">Childhood is an important window for facial and jaw development. Recognizing functional concerns early may help identify opportunities to support healthy growth.</p>
            <p class="body"><b>Consider an evaluation if your child:</b></p>
            <ul class="abu-ul one">${li(['Breathes through their mouth', 'Snores or sleeps restlessly', 'Grinds their teeth', 'Has crowded or narrow dental arches', 'Has difficulty keeping their lips together at rest', 'Experiences persistent congestion', 'Has difficulty chewing or swallowing', 'Has a history of prolonged oral habits'].map(esc))}</ul>
            <p class="body">An individualized assessment can help determine whether further airway evaluation, early orthodontic intervention, or myofunctional therapy may be beneficial.</p>
          </article>
          <article><h3>For Adults: It’s Never Too Late to Improve Function</h3>
            <p class="body">Functional concerns do not necessarily disappear with age. Adults may also benefit from a comprehensive evaluation of airway, jaw function, and oral muscle patterns.</p>
            <p class="body"><b>Consider an evaluation if you experience:</b></p>
            <ul class="abu-ul one">${li(['Jaw clicking, pain, or tension', 'Clenching or teeth grinding', 'Frequent morning headaches', 'Mouth breathing or snoring', 'Sleep-related concerns', 'Tongue posture or swallowing difficulties', 'Persistent facial muscle fatigue'].map(esc))}</ul>
            <p class="body">Understanding the contributing factors is the first step toward a more individualized approach to care.</p>
          </article>
        </div>
        <figure class="abu-gr"><img src="/assets/img/abu-mouth-breathing.jpg" width="439" height="527" alt="A child sleeping with her mouth open. “Just a little mouth breathing? It could be more than just a habit.” Signs it can be linked to: ADHD, congestion, picky eating, ear infections, snoring, grinding and bed wetting. “We can help. Whole-body solutions for better sleep, breathing and behavior.”" loading="lazy"></figure>
      </div></section>

      <section class="sec bg-ivory" id="abu-res"><div class="wrap">
        <p class="eyebrow">Results</p><h2>Life changing orthodontics.</h2>
        <p class="body" style="max-width:62ch;margin-top:12px">Life changing orthodontics- breathes better after MARPE</p>
        <figure class="abu-vd" data-src="/assets/testimonials/E4_nNdcantI.mp4" data-poster="/assets/testimonials/E4_nNdcantI.jpg" data-label="Patient story: Breathing better after MARPE expansion"><figcaption><b>Breathing better after MARPE expansion</b><span>A patient story · with sound</span></figcaption></figure>
        ${baGrid(res)}
        <p class="rnote">Real Flossery patients, shared with permission. Individual results vary.</p>
      </div></section>

      <section class="sec bg-white" id="abu-rev"><div class="wrap">
        <p class="eyebrow">What our patients say</p>
        <figure class="abu-q"><blockquote>“I reached out to The Flossery a few years back for help with a TMJ problem. Over a few consultant appointments with Dr. Chebbi we came up with a plan involving PRP and Invisalign. I was skeptical at the time as the time and cost were substantial but I really wanted to address the underlying problems. Dr. Chebbi helped me to understand exactly why she was hopeful the plan would work. Fast forward two years and treatment is complete, my TMJ is essentially gone and causes me no discomfort, my bite is even, and on top of it, I snore less because there was some amount of palate expansion from the Invisalign treatment which improved airflow. I am glad she took the time to set me on the right path. Thanks to everyone at the Flossery for helping to address these issues - the level of care was top notch and I couldn't be more satisfied with the final result.<br><br>All that and my teeth look cosmetically better too, I highly recommend Dr. Chebbi and the whole team at The Flossery.”</blockquote>
        <figcaption class="who"><b>Joseph J.</b><span>Google review</span><span class="st" aria-label="5 out of 5 stars">★★★★★</span></figcaption></figure>
      </div></section>

      <section class="sec bg-ivory" id="abu-faq"><div class="wrap">
        <p class="eyebrow">Frequently asked questions</p>
        <div class="abu-fq">${faqs.map(f => `<details><summary>${esc(f[0])}</summary><p class="body">${esc(f[1])}</p></details>`).join('')}</div>
      </div></section>

      <section class="sec bg-white" id="abu-book"><div class="wrap">
        <h2>Your health deserves a bigger picture.</h2>
        <div class="abu-t"><p class="body">Whether you are concerned about your child’s facial development, struggling with jaw discomfort, or looking to better understand your breathing and oral function, the first step is understanding the underlying picture.</p>
        <p class="body">Every individual is different. Care begins with listening, evaluating, and creating an approach that reflects your unique needs.</p></div>
        <h3 class="abu-h3">Let’s start with how you function.</h3>
        <p class="body" style="max-width:62ch">Discover a more comprehensive perspective on oral health and functional development with Dr. Yasmin Chebbi in Abu Dhabi.</p>
        <div class="abu-ct"><a class="btn btn-pri" href="${FORM}" target="_blank" rel="noopener">Book your discovery consultation</a></div>
        <h3 class="abu-h3">Contact Dr. Yasmin Chebbi</h3>
        <dl class="abu-cd">
          <div><dt>WhatsApp</dt><dd><a href="${WA}" target="_blank" rel="noopener">+971 56 228 8379</a></dd></div>
          <div><dt>Email</dt><dd><a href="mailto:${MAIL}">${MAIL}</a></dd></div>
          <div><dt>Location</dt><dd>Abu Dhabi, United Arab Emirates</dd></div>
        </dl>
        <div class="fm fm-embed" id="abu-form"><h2>Send an enquiry.</h2><p class="fm-n" style="font-weight:600">This form is for Dr. Yasmin's practice in Abu Dhabi. In Massachusetts? <a href="/contact/">Book with our Waltham team instead</a>.</p><p class="body">Tell us a little about you and what you're interested in, and Dr. Yasmin's team in Abu Dhabi will be in touch by WhatsApp, phone or email.</p><p class="fm-n">Please don't include health or medical details. We only need to know generally what you're interested in.</p><iframe id="jfForm" title="Abu Dhabi enquiry with The Flossery" src="${FORM}" loading="lazy" allow="geolocation; microphone; camera" style="width:100%;min-height:760px;border:0;display:block" scrolling="no"></iframe><p class="fm-n">If the form doesn't load, message us on <a href="https://wa.me/971562288379" target="_blank" rel="noopener">WhatsApp</a> or <a href="${FORM}" target="_blank" rel="noopener">open it in a new tab</a>.</p></div>
        <p class="abu-end">Supporting healthier breathing, balanced facial development, and lifelong oral function.</p>
      </div></section>`;
    },
  };
})();

/* Biological Dentistry: the overall page, written from the practice's own pages (biocompatibility, SMART amalgam removal,
   ceramic implants, oral microbiome testing, ozone, regenerative dentistry, FDOJ, minimally invasive dentistry). No new medical claims. */
(function () {
  const SF = window.SERVICES_FULL = window.SERVICES_FULL || {};
  const words = bl => bl.reduce((n, b) => n + (b.items ? b.items.map(i => (i.b || '') + ' ' + i.x).join(' ') : (b.b || '') + ' ' + (b.x || '')).split(/\s+/).filter(Boolean).length, 0);
  const faq = (q, a) => [{ t: 'h3', x: q }, { t: 'p', x: a }];
  const bio = [
    { t: 'p', x: 'At The Flossery, biological dentistry means **caring for the whole person, not just the tooth.** Your mouth is part of your body, and what happens in one can affect the other. So we look at the materials that go into your mouth, the bacteria that live there, and how your teeth, jaw, and airway work together.' },

    { t: 'h2', x: 'What is biological dentistry?' },
    { t: 'p', x: 'You may also hear it called functional, bio-integrative, or holistic dentistry. These approaches share one idea: **the body works as one system, and a healthy body needs a healthy mouth.** Research has linked bacteria in the mouth to inflammation elsewhere in the body, so we pay attention to your overall health, not only to your next filling.' },
    { t: 'p', x: 'It is still real dentistry. We diagnose, treat, and restore teeth. The difference is how we choose materials and treatments, and how much of your whole health we consider along the way.' },

    { t: 'h2', x: 'How our approach is different' },
    { t: 'ul', items: [
      { b: 'Materials chosen for you', x: 'Everyone reacts differently to dental materials. We can test for biocompatibility before treatment so the products we use are a better fit for your body.' },
      { b: 'Root causes, not just symptoms', x: 'We look at why a problem started, including your oral bacteria, bite, airway, and inflammation, so we can treat the cause.' },
      { b: 'Gentle and minimally invasive', x: 'We aim to protect healthy tooth structure, support prevention, and use the least invasive option that works.' },
      { b: 'Protocols built for safety', x: 'From our mercury-safe amalgam removal to our air purification, our methods are designed to protect you and our team.' },
      { b: 'One connected team', x: 'Dentistry, airway care, orthodontics, and chiropractic care work together under one roof.' },
    ] },

    { t: 'h2', x: 'What biological dentistry includes at The Flossery' },
    { t: 'ul', items: [
      { b: 'Personalized biocompatibility testing', x: 'a non-invasive Bioscan to help match dental materials to your body before treatment.' },
      { b: 'SMART amalgam filling removal', x: 'a Safe Mercury Amalgam Removal Technique protocol with a rubber dam, air purification, high-speed vacuum, and support for you before and after.' },
      { b: 'Ceramic (zirconia) implants', x: 'a metal-free option for replacing missing teeth, which matches natural tooth color and attracts less plaque.' },
      { b: 'Oral microbiome testing', x: 'a simple saliva test that measures the bacteria in your mouth so we can personalize your home care and your treatment.' },
      { b: 'Ozone therapy', x: 'used alongside treatment to disinfect and support healing, for example before a filling or after an extraction.' },
      { b: 'Regenerative dentistry', x: 'regenerative healing support that works with your body’s own repair process, used with extractions, implants, and other procedures.' },
      { b: 'FDOJ evaluation and care', x: 'we use 3D imaging to look for areas of unhealed jawbone, often where a tooth was removed, and clean them out with a biological protocol.' },
      { b: 'Minimally invasive care', x: 'prevention, re-mineralization, and conservative repairs that keep as much healthy tooth as possible.' },
    ] },

    { t: 'h2', x: 'Explore each treatment' },
    { t: 'link', x: 'Personalized Biocompatibility', to: 'Personalized Biocompatibility' },
    { t: 'link', x: 'Amalgam Filling Removal', to: 'Amalgam Filling Removal' },
    { t: 'link', x: 'Ceramic Dental Implants', to: 'Ceramic Dental Implants' },
    { t: 'link', x: 'Oral Microbiome Testing', to: 'Oral Microbiome Testing' },
    { t: 'link', x: 'Ozone Therapy', to: 'Ozone Therapy' },
    { t: 'link', x: 'Regenerative Dentistry', to: 'Regenerative Dentistry' },
    { t: 'link', x: 'FDOJ (Fatty Degeneration of the Jaw)', to: 'FDOJ (Fatty Degeneration of the Jaw)' },
    { t: 'link', x: 'Minimally Invasive Dentistry', to: 'Minimally Invasive Dentistry' },

    { t: 'h2', x: 'Who it may be right for' },
    { t: 'ul', items: [
      { x: 'People who want to avoid metals or certain materials in their mouth' },
      { x: 'People who want to understand why they keep having gum, cavity, or sensitivity problems' },
      { x: 'Anyone planning an implant, a crown, or other restorative work' },
      { x: 'Patients who want gentle, conservative care and a say in their own treatment' },
      { x: 'Families who want a whole-health approach to dental care' },
    ] },

    { t: 'h2', x: 'What to expect' },
    { t: 'ul', items: [
      { b: 'A consultation', x: 'we ask about your health history, your concerns, and your goals.' },
      { b: 'A personalized plan', x: 'we recommend only what makes sense for you and explain your options.' },
      { b: 'Care you control', x: 'you decide what to do and when, with clear information along the way.' },
    ] },
    { t: 'cta', x: 'Book a Consultation', call: true },

    { t: 'h2', x: 'Frequently asked questions' },
    ...faq('Is biological dentistry the same as holistic dentistry?', 'They overlap. Both look at the whole body and favor gentle, conservative care. At The Flossery, we use the term biological dentistry for care that chooses materials and treatments with your whole health in mind.'),
    ...faq('Do I have to remove my old silver fillings?', 'No. Many patients choose to remove amalgam fillings for esthetic or safety reasons, and we will talk with you about whether it makes sense in your case. If you decide to, we follow our SMART protocol.'),
    ...faq('Is biocompatibility testing required?', 'No. It is an option for patients who want help choosing materials that suit their body, especially before implants or larger restorative work.'),
    ...faq('Will I still get regular dental care here?', 'Yes. We offer general and preventive dentistry, cleanings, fillings, and restorations, along with our biological options.'),

    { t: 'h2', x: 'Ready for dental care that looks at the whole you?' },
    { t: 'cta', x: 'Book a Consultation', call: true },
  ];
  SF['Biological Dentistry'] = Object.assign({}, SF['Biological Dentistry'], {
    slug: 'biological-dentistry',
    banner: 'Biological Dentistry',
    h1: 'Biological dentistry in Waltham, MA: dental care that looks at your whole body.',
    cta: 'Book a Consultation',
    removed: [], changed: [], quotes: [], blocks: bio, words: words(bio),
  });
})();

/* Welcome reel on the Biological Dentistry page: starts muted (and loops) when it scrolls into view; the viewer turns the sound on
   in the video controls. A press of pause is respected, and Reduce Motion waits for play. */
(function () {
  function wire() {
    var v = document.querySelector('video[src*="sizzle-reel"]');
    if (!v || v.getAttribute('data-silent')) return;
    v.setAttribute('data-silent', '1'); v.muted = true; v.loop = true; v.setAttribute('muted', ''); v.setAttribute('loop', '');
    var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, inView = false, manual = false;
    v.addEventListener('pause', function () { if (inView) manual = true; });
    v.addEventListener('play', function () { manual = false; });
    if (!reduced && 'IntersectionObserver' in window) new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        inView = e.isIntersecting;
        if (inView && !manual) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else if (!inView) v.pause();
      });
    }, { threshold: 0.4 }).observe(v);
  }
  if ('MutationObserver' in window) new MutationObserver(wire).observe(document.documentElement, { childList: true, subtree: true });
  wire();
})();

/* Oral Mucositis: written from the practice's own photobiomodulation and head-and-neck cancer pages plus published
   MASCC/ISOO guidance. No claims about outcomes; no treatment promises. */
(function () {
  const SF = window.SERVICES_FULL = window.SERVICES_FULL || {};
  const words = bl => bl.reduce((n, b) => n + (b.items ? b.items.map(i => (i.b || '') + ' ' + i.x).join(' ') : (b.b || '') + ' ' + (b.x || '')).split(/\s+/).filter(Boolean).length, 0);
  const faq = (q, a) => [{ t: 'h3', x: q }, { t: 'p', x: a }];
  const muc = [
    { t: 'p', x: 'Oral mucositis is painful inflammation and sores in the lining of the mouth. It is a common side effect of **radiation to the head and neck, chemotherapy, and stem cell transplant.** At The Flossery, we help cancer patients protect their mouths before, during, and after treatment.' },

    { t: 'h2', x: 'What is oral mucositis?' },
    { t: 'p', x: 'Cancer treatments work by targeting fast-growing cells. The cells that line the mouth also renew quickly, so they can be affected too. The lining becomes red and sore, and ulcers can form.' },
    { t: 'ul', items: [
      { b: 'Pain', x: 'from mild soreness to pain that makes eating, drinking, and speaking difficult.' },
      { b: 'Mouth sores', x: 'on the cheeks, tongue, lips, gums, or the floor of the mouth.' },
      { b: 'Dry mouth and taste changes', x: 'which often come along with it.' },
      { b: 'Higher risk of infection', x: 'because the lining of the mouth protects you from bacteria.' },
    ] },
    { t: 'p', x: 'Severe mucositis can make it hard to eat and can interrupt cancer treatment, so prevention and early care matter.' },

    { t: 'h2', x: 'Photobiomodulation for oral mucositis' },
    { t: 'p', x: 'Photobiomodulation (PBM) is a painless, low-level laser light therapy. International oral-care guidelines from MASCC/ISOO (the Multinational Association of Supportive Care in Cancer and the International Society of Oral Oncology) recommend photobiomodulation to **help prevent oral mucositis** in people receiving head and neck radiation, and in people receiving stem cell transplants. We already use photobiomodulation at The Flossery to support healing and comfort, and we can talk with you and your oncology team about whether it fits your care.' },
    { t: 'link', x: 'Photobiomodulation Therapy', to: 'Photobiomodulation Therapy' },

    { t: 'h2', x: 'How we support you' },
    { t: 'ul', items: [
      { b: 'A dental exam before cancer treatment', x: 'ideally before radiation begins, so we can treat problem teeth and gum disease while your mouth is healthy.' },
      { b: 'Coordination with your oncology team', x: 'we work alongside your doctors so your dental care fits your treatment plan.' },
      { b: 'Gentle home-care guidance', x: 'a soft toothbrush, mild rinses, and a routine that keeps your mouth clean without irritating it.' },
      { b: 'Dry mouth support', x: 'ways to keep your mouth comfortable and protect your teeth.' },
      { b: 'Low-level laser therapy', x: 'photobiomodulation for comfort and healing, when appropriate for you.' },
      { b: 'Ongoing check-ins', x: 'continued care during and after treatment, including for your jawbone and teeth.' },
    ] },
    { t: 'link', x: 'Head and Neck Cancer Patients', to: 'Head and Neck Cancer Patients' },

    { t: 'h2', x: 'Who may benefit' },
    { t: 'ul', items: [
      { x: 'People about to start radiation therapy for head and neck cancer' },
      { x: 'People preparing for a stem cell or bone marrow transplant' },
      { x: 'People already having mouth soreness or sores during cancer treatment' },
      { x: 'Caregivers who want to know how to help protect a loved one’s mouth' },
    ] },
    { t: 'cta', x: 'Book a Consultation', call: true },

    { t: 'h2', x: 'Frequently asked questions' },
    ...faq('Is oral mucositis the same as canker sores?', 'No. Canker sores are small, common sores that appear on their own. Oral mucositis is a wider inflammation of the mouth lining caused by cancer treatment, and it is usually more painful and more extensive.'),
    ...faq('When should I see a dentist?', 'Ideally before cancer treatment starts, so any dental problems can be treated first. If treatment has already begun, call us anyway. We can still help.'),
    ...faq('Is photobiomodulation painful?', 'No. It uses a gentle, low-level light and most people feel little or nothing.'),
    ...faq('Will photobiomodulation prevent mucositis completely?', 'We cannot promise that. Guidelines recommend it to help prevent mucositis in certain groups of patients, and results vary from person to person. We will talk with you and your oncology team about what is right for you.'),
    ...faq('Do I need a referral?', 'No, you can call us directly. With your permission, we are happy to coordinate with your oncology team.'),

    { t: 'h2', x: 'Protect your mouth during cancer treatment' },
    { t: 'p', x: 'This page is general information and not medical advice. Always follow the guidance of your oncology team.' },
    { t: 'cta', x: 'Book a Consultation', call: true },
  ];
  SF['Oral Mucositis'] = Object.assign({}, SF['Oral Mucositis'], {
    slug: 'oral-mucositis',
    banner: 'Oral Mucositis',
    h1: 'Oral mucositis care in Waltham, MA: protecting your mouth during cancer treatment.',
    cta: 'Book a Consultation',
    removed: [], changed: [], quotes: [], blocks: muc, words: words(muc),
  });
})();
