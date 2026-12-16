/* Patient stories for V1.2+, by category (Smile / Breathe / Thrive).
   Videos: the practice's own YouTube uploads (channel "The Flossery by Dr. Yasmin Chebbi" and the Docsites patient reviews),
   re-encoded small in assets/testimonials/<id>.mp4 + .jpg poster; `yt` is the original for "Watch on YouTube".
   Reviews: verbatim excerpts from 5-star Google reviews (Google Maps, read 2026-11-24 while signed in; 234 reviews,
   211 five-star, none with video). Names shortened to first name + initial.
   Results: the before/after pairs and clips from the live site's Before and After Gallery (assets/results/). */
window.TESTIMONIALS = {
  videos: [
    // Smile
    { id: 'AMSfrilg2ps', cat: 'smile', svc: 'Dental Extractions', title: 'Pain-free wisdom tooth extraction' },
    { id: 'jssXtcTZhE0', cat: 'smile', svc: 'Dental Extractions', title: 'A gentle extraction, the biological way' },
    { id: 'wibuLAnjuEI', cat: 'smile', svc: 'Ceramic Dental Implants', title: 'Extraction and a ceramic zirconia implant' },
    { id: 'qOWL-Y272Nc', cat: 'smile', svc: 'Amalgam Filling Removal', title: 'Removing old amalgam fillings, comfortably' },
    { id: 'TM_8IodiOpI', cat: 'smile', svc: 'Dental Extractions', title: 'Patient review: extractions', landscape: true },
    { id: 'DMq04ccjAQI', cat: 'smile', svc: 'General Dentistry', title: '“The best dental experience”' },
    // Breathe
    { id: 'vfE2jrnAVxY', cat: 'breathe', svc: 'Snoring and Sleep Apnea', title: 'A solution to snoring, without CPAP' },
    { id: 'jzxDNSiy8qU', cat: 'breathe', svc: 'Snoring and Sleep Apnea', title: 'NightLase: no more snoring' },
    { id: '3Z968mQnmKo', cat: 'breathe', svc: 'Tongue Tie Release', title: 'Tension relief right after a tongue-tie release' },
    { id: 'c-yIPSNW2Zg', cat: 'breathe', svc: 'Tongue Tie Release', title: 'A baby’s tongue-tie release: a dad’s story' },
    { id: 'E4_nNdcantI', cat: 'breathe', svc: 'Functional Orthodontics', title: 'Breathing better after MARPE expansion' },
    { id: 'lKMgY0_vT0I', cat: 'breathe', svc: 'Functional Orthodontics', title: 'What jaw expansion changed' },
    { id: 'RmZnvhuG2Vc', cat: 'breathe', svc: 'Functional Orthodontics', title: '“This changed my entire life”' },
    // Thrive
    { id: 'kjGLkUKMPg0', cat: 'thrive', svc: 'FDOJ (Fatty Degeneration of the Jaw)', title: 'Lighter and clearer after treating a hidden infection' },
    { id: 'xZYfifyPATA', cat: 'thrive', svc: 'FDOJ (Fatty Degeneration of the Jaw)', title: 'A patient’s story: daily vomiting gone' },
    { id: 'kspMzThLRO0', cat: 'thrive', svc: 'Jaw Pain and Headaches', title: 'Patient review: TMJ', landscape: true },
  ],
  reviews: [
    { cat: 'smile', svc: 'Pediatric Dentistry', name: 'Kaitlin F.', when: 'November 2026', quote: 'Dr. Santander was so amazing with my 2 year old. Patient yet fast and effective to make our appointment quick and a positive experience for him.' },
    { cat: 'smile', svc: 'Dental Extractions', name: 'Deb D.', when: '2026', quote: 'He performed my root canal extraction and was incredibly clear in explaining each step of the procedure. His confidence and calming energy made what could have been a stressful experience feel completely manageable.' },
    { cat: 'smile', svc: 'General Dentistry', name: 'Rachel T.', when: '2026', quote: 'All of the staff were so kind and inviting, accommodating in every way. They were extremely patient with me and my over active gag reflex issue.' },
    { cat: 'smile', svc: 'Minimally Invasive Dentistry', name: 'Christian M.', when: '2026', quote: 'I had sworn off returning to traditional dentists, but then one of my fillings fell out so I began looking for an alternative, holistic dental approach and found The Flossery. Everyone is so kind and genuinely cares about the patient.' },
    { cat: 'smile', svc: 'Pediatric Dentistry', name: 'Andrea D.', when: 'November 2026', quote: 'They’re kind and non-judgemental, gentle and very accommodating to my kids who have fear around dentistry after previous traumatic experiences with conventional dentistry.' },
    { cat: 'breathe', svc: 'Tongue Tie Release', name: 'Paola S.', when: '2026', quote: 'One of the best changes I experienced was the release of my back pain and tension immediately after getting my tongue tie release. Since this treatment my back and jaw pain have disappeared and I’m more confident in my body.' },
    { cat: 'breathe', svc: 'Tongue Tie Release', name: 'Thompson', when: '2025', quote: 'During a routine visit, they diagnosed a tongue tie that had been missed my whole life. I had it corrected, and it’s honestly improved my quality of life in ways I didn’t expect, things like breathing, posture, speech and even sleep.' },
    { cat: 'breathe', svc: 'Functional Orthodontics', name: 'Chris R.', when: '2026', quote: 'From the moment we walked in we knew this was the right place for our daughter’s orthodontics journey.' },
    { cat: 'breathe', svc: 'Functional Orthodontics', name: 'Shahna C.', when: '2026', quote: 'No matter how much they may be under time constraints, they NEVER make me feel rushed or hurried.' },
    { cat: 'thrive', svc: 'Jaw Pain and Headaches', name: 'Joseph J.', when: 'October 2026', quote: 'Fast forward two years and treatment is complete, my TMJ is essentially gone and causes me no discomfort, my bite is even, and on top of it, I snore less.' },
    { cat: 'thrive', svc: 'Dental Extractions', name: 'Damian L.', when: '2026', quote: 'I’ve never felt more safe, heard, and cared for before. The Flossery in Waltham has gone above and beyond to not only fix my teeth but completely eliminate the root of my problems.' },
    { cat: 'thrive', svc: 'Jaw Pain and Headaches', name: 'Crystal G.', when: '2024', quote: 'I have TMJ… After that experience I don’t like to schedule cleanings but my last two cleanings here 10/10.' },
  ],
  results: [
    { cat: 'smile', pair: 'g1', label: 'Whitening and smile refresh' },
    { cat: 'smile', pair: 'g3', label: 'New crowns' },
    { cat: 'smile', pair: 'g4', label: 'Chipped front teeth, bonded' },
    { cat: 'smile', pair: 'g5', label: 'A broken front tooth, restored' },
    { cat: 'smile', pair: 'g2', label: 'Gaps closed' },
    { cat: 'smile', pair: 'g6', label: 'Gum treatment' },
    { cat: 'breathe', pair: 'g7', label: 'Crowding corrected' },
    { cat: 'breathe', pair: 'g8', label: 'A child’s crowding corrected' },
    { cat: 'breathe', pair: 'g9', label: 'A child’s crowding corrected' },
  ],
  clips: ['danielle-B-video', 'emma-Z-video', 'priya-video', 'sharin-day-video'], // 4 s before→after clips (cosmetic), in assets/results/
  googleLink: 'https://g.page/theflosseryexperience?share',
  googleSummary: { rating: 4.7, count: 235 },
  channel: 'https://www.youtube.com/@theflossery',
};
