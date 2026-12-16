/* V1.5: the book, the Abu Dhabi page, and the special-report sign-up on the perio and sleep pages
   (client notes of Dec 10: "no mention of the book I authored", "no link for Abu Dhabi patients to book a consult",
   "the perio and sleep subscribe list"). Read from https://www.myflossery.com/ and /abu-dhabi/ on Dec 10.
   Loaded ONLY by V1.5, after additions-v14.js. */
(function () {
  const V = (window.V13 = window.V13 || {});
  // The book band: the live site shows it at the foot of every page, with an Amazon button.
  V.book = {
    eyebrow: 'Our book',
    title: 'Eat, Sleep, Breathe Oral Health',
    sub: 'Why your mouth matters',
    by: 'By Dr. Yasmin N. Chebbi, DMD',
    cta: 'Buy on Amazon',
    url: 'https://www.amazon.com/Eat-Sleep-Breathe-Oral-Health/dp/B08D4T8YXH',
    alt: 'Cover of Eat, Sleep, Breathe Oral Health: Why your mouth matters, by Yasmin N. Chebbi, D.M.D.',
  };
  // Abu Dhabi: rebuilt from the outline of the live page (headings, pillars, credentials, contact links).
  V.abuDhabi = {
    title: 'Abu Dhabi',
    eyebrow: 'Dr. Yasmin Chebbi in Abu Dhabi',
    lede: 'Breathing, facial growth and sleep are connected. Dr. Chebbi sees patients in Abu Dhabi for airway-focused dental care, for children and adults.',
    h2: 'Beyond straight teeth.',
    intro: 'How a person breathes at night and through the day shapes how the face grows, how the jaw works and how well they sleep. We look at those links first, then plan care around them.',
    pillars: [
      ['Airway and breathing', 'svc/snoring-and-sleep-apnea'],
      ['Facial growth and development', 'svc/functional-orthodontics'],
      ['TMJ and jaw function', 'svc/jaw-pain-and-headaches'],
      ['Myofunctional therapy', 'svc/myofunctional-therapy'],
    ],
    meetH: 'Meet Dr. Chebbi.',
    meet: 'A Harvard School of Dental Medicine graduate, Fellow of the Academy of General Dentistry and Diplomate of the American Board of Dental Sleep Medicine, with more than 1,000 hours of continuing education. She is an ASAP Pathway and VIVOS provider and the author of Eat, Sleep, Breathe Oral Health.',
    ctaH: 'Book a consultation.',
    ctaP: 'Message Dr. Chebbi’s Abu Dhabi team on WhatsApp or by email and we will find the right time.',
    waBtn: 'Book on WhatsApp', mailBtn: 'Or email us',
    wa: 'https://wa.me/971562288379', waLabel: 'WhatsApp +971 56 228 8379',
    mail: 'dryasminabudhabi@gmail.com',
    note: 'Preview note: Written from the outline of the live Abu Dhabi page. Its patient video, FAQ and before-and-after photos are not copied here yet. Send the final text and we will drop it in.',
  };
  // Service pages that get a "Get the special report" card (index into newsletter.reports).
  V.reports = { 'Periodontal Gum Therapy': 0, 'Snoring and Sleep Apnea': 1 };
  // Team: matched to the live site (myflossery.com/meet-our-team and the About menu, read Dec 10).
  // Dr. Biyi Ogunjimi and Kenny are not on the live site; Dr. Diego Rodriguez is.
  const D = window.FLOSSERY;
  if (D) {
    D.doctors = D.doctors.filter(d => !/Ogunjimi/.test(d.name));
    if (!D.doctors.some(d => /Rodriguez/.test(d.name))) D.doctors.push({
      name: 'Dr. Diego Rodriguez', cred: 'Periodontal specialist', img: 'dr-diego.jpg',
      focus: ['Advanced gum therapy', 'Laser-assisted treatments', 'Regenerative care, including PRF'],
      bio: 'Periodontal specialist with experience in comprehensive gum and surgical care, including periodontal regeneration, bone surgery, soft tissue grafting, implants and sinus augmentation. He favors preserving natural tissue and minimally invasive, biocompatible care. Outside the office he likes to travel, hike and snowmobile.',
    });
    D.team = D.team.filter(t => t.name !== 'Kenny');
  }
})();
