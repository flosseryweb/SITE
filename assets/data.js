/* All practice content, taken from myflossery.com on 2026-11-20 (see ../../legacy-scrape/page-text/).
   Every mockup renders from this file, so a fact fixed here is fixed in every version.
   Wording is lightly tightened from the site; facts, names, prices and quotes are unchanged. */
window.FLOSSERY = {
  name: 'The Flossery',
  tagline: 'Personalized biological dental care focused on your long-term health.',
  kind: 'Biological and holistic dental practice',
  phone: '781-894-0500',
  fax: '781-209-0234',
  address: ['77 Rumford Ave, Suite 8', 'Waltham, MA 02453'],
  moved: 'We have moved. Our new address is 77 Rumford Ave, Suite 8, Waltham MA 02453.',
  hours: [['Monday–Thursday', '8am–4pm'], ['Friday', '8am–2pm'], ['Saturday–Sunday', 'Closed']],
  book: '#contact',
  virtual: 'https://doxy.me/dryasminchebbi',
  guide: 'https://www.myflossery.com/client/FlosseryNewPatientGuide.pdf',
  forms: 'https://www.myflossery.com/registration-forms/',
  social: [
    ['Instagram', 'https://www.instagram.com/the_flossery/'],
    ['Facebook', 'https://www.facebook.com/theflosserydental/'],
    ['Google', 'https://g.page/theflosseryexperience?share'],
  ],
  areas: 'Waltham, Weston, Wellesley, Lexington, Dover, Concord, Sherborn, Carlisle, Wayland, Boston, Cambridge, Newton, Brookline, Needham and Somerville',
  newNote: 'New: Regenerative Esthetics and Functional Medicine Care',
  mission: 'At The Flossery, we remove the oral contributions to systemic disease. You are unique, and your care should be too.',
  philosophy: 'With personalized biocompatibility testing and microbiome testing, we tailor your care to your body’s needs, for better healing and better outcomes. We combine ancient wisdom about healing with the latest technology: less pain, faster healing, long-term health.',
  ce: 'Our dentists take over 200 hours of continuing education every year.',

  concerns: [
    { id: 'tired', title: 'Feeling tired and unwell', sub: 'Is the answer in your mouth?', icon: 'leaf', svc: ['Oral Microbiome Testing', 'FDOJ (Fatty Degeneration of the Jaw)', 'Personalized Biocompatibility'] },
    { id: 'sleep', title: 'Snoring, breathing and sleep', sub: 'CPAP alternatives and airway care', icon: 'moon', svc: ['Snoring and Sleep Apnea', 'Myofunctional Therapy', 'Tongue Tie Release'] },
    { id: 'missing', title: 'Wisdom teeth and missing teeth', sub: 'Gentle extractions, ceramic implants', icon: 'tooth', svc: ['Dental Extractions', 'Ceramic Dental Implants', 'Regenerative Dentistry'] },
    { id: 'jaw', title: 'Jaw pain and headaches', sub: 'TMJ care, posture and bite', icon: 'wave', svc: ['Jaw Pain and Headaches', 'Chiropractic Care', 'Photobiomodulation Therapy'] },
    { id: 'ortho', title: 'Whole-body orthodontics', sub: 'Straight teeth, better breathing', icon: 'arch', svc: ['Functional Orthodontics', 'Myofunctional Therapy', 'Pediatric Dentistry'] },
    { id: 'beauty', title: 'Biological beauty and esthetics', sub: 'Natural, regenerative results', icon: 'spark', svc: ['Regenerative Aesthetics', 'Smile Makeovers', 'Teeth Whitening'] },
  ],

  differences: [
    ['Personalized care', 'Precision medicine and personalized biocompatibility testing.'],
    ['Beyond teeth', 'Healing the oral contributions to systemic disease.'],
    ['Old and new', 'The best of ancient healing medicine with the latest technology.'],
    ['A team behind you', 'Call, text or email us whenever you need us.'],
  ],
  promises: [
    'A team that keeps up with the latest techniques through continuing education',
    'Care tailored to your needs and preferences',
    'Preventive care that looks after your whole body and rewards healthy habits',
    'Direct, friendly communication: call, text or email any time',
    'Honest information about your options',
    'Transparent pricing and flexible payment',
    'Second opinions',
  ],

  serviceGroups: [
    { id: 'everyday', name: 'Everyday care', blurb: 'Checkups, cleanings and gentle repairs for the whole family.', items: ['General Dentistry', 'Holistic Dental Cleanings', 'Minimally Invasive Dentistry', 'Pediatric Dentistry', 'Senior Care', 'Emergency Dentistry', 'Periodontal Gum Therapy', 'Perio Protect Therapy', 'Laser Dental Cleaning'] },
    { id: 'airway', name: 'Breathing, sleep and jaw', blurb: 'Airway, posture and bite, treated together.', items: ['Snoring and Sleep Apnea', 'Myofunctional Therapy', 'Tongue Tie Release', 'Jaw Pain and Headaches', 'Functional Orthodontics', 'Chiropractic Care'] },
    { id: 'biological', name: 'Biological and root-cause', blurb: 'Testing and treatment for the mouth’s effect on the rest of you.', items: ['Biological Dentistry', 'Oral Microbiome Testing', 'Personalized Biocompatibility', 'Amalgam Filling Removal', 'FDOJ (Fatty Degeneration of the Jaw)', 'Ozone Therapy', 'Vital Pulp Therapy', 'Photobiomodulation Therapy', 'Picasso Laser Treatment', 'Head and Neck Cancer Patients', 'Oral Mucositis', 'Dental Care for MAST Cell Patients'] },
    { id: 'restore', name: 'Restore and replace', blurb: 'Extractions, ceramic implants and regenerative care.', items: ['Dental Extractions', 'Ceramic Dental Implants', 'Regenerative Dentistry'] },
    { id: 'esthetic', name: 'Esthetics', blurb: 'Brighter, natural-looking smiles and skin.', items: ['Teeth Whitening', 'Laser Teeth Whitening', 'Smile Makeovers', 'Regenerative Aesthetics'] },
  ],
  servicesIntro: 'Each treatment is chosen to support your health, well-being and comfort. We use materials such as MI Paste and Silver Diamine Fluoride to help your body heal on its own, rather than removing more tissue than we need to.',

  sleep: {
    title: 'Ditch the CPAP',
    sub: 'Get the sleep you’ve been missing.',
    quotes: [
      'The sleep appliance has been great so far. My husband is amazed. He said it’s magic! Adjusting to it was much easier than the CPAP.',
      'I’m not snoring anymore, my partner says it’s a miracle.',
      'I have always needed sleeping pills to go to bed. Using the appliance is the first time I’ve had restful sleep without pills.',
    ],
  },

  stories: [
    { who: 'Barbara', what: 'hidden infection and treatment', quote: 'I’ve been taking medication for my sinuses for years, none of my doctors knew what was wrong, it’s finally cleared up!' },
    { who: 'Liz', what: 'hidden infection and treatment', quote: 'My eyes have never looked and felt better. They have really cleared up since the surgery. My husband even noticed it. My eyes have been red and unhappy for 25 years or more.' },
  ],
  review: 'During a routine visit, they diagnosed a tongue tie that had been missed my whole life. I had it corrected, and it’s honestly improved my quality of life in ways I didn’t expect: breathing, posture, speech and even sleep. If you’re looking for a dental practice that looks at the bigger picture, I recommend The Flossery.',

  body: [
    { id: 'eyes', name: 'Eyes', x: 57, y: 11.5, text: 'Upper molar roots sit close to the sinuses and the optic nerve. An infection that spreads can put pressure on the eyes and blur vision.' },
    { id: 'sinus', name: 'Sinuses', x: 43, y: 14.5, text: 'A tooth infection in the upper molars or premolars can spread into the sinuses: stuffiness, facial pain, pressure and headaches.' },
    { id: 'brain', name: 'Memory', x: 50, y: 7, text: 'Research is linking gum disease to cognitive decline. Bacteria from inflamed gums can enter the bloodstream and may add to inflammation in the brain.' },
    { id: 'ears', name: 'Ears', x: 64, y: 14, text: 'A narrow palate can restrict airflow and the Eustachian tube, which raises the risk of repeated ear infections in children.' },
    { id: 'face', name: 'Face shape', x: 50, y: 21, text: 'Children who breathe through the mouth can develop narrow arches, a high palate and jaw changes that affect how teeth grow.' },
    { id: 'heart', name: 'Heart', x: 54, y: 37, text: 'Gum bacteria in the bloodstream can inflame blood vessels. Sleep apnea is also tied to medication-resistant high blood pressure and irregular heartbeats.' },
    { id: 'womb', name: 'Pregnancy', x: 50, y: 52, text: 'Gum disease has been linked to preterm birth and low birth weight. Regular dental care during pregnancy matters.' },
    { id: 'joints', name: 'Joints', x: 38, y: 80, text: 'The bacteria behind gum disease may trigger the immune response in rheumatoid arthritis and worsen joint inflammation.' },
  ],

  doctors: [
    { name: 'Dr. Yasmin Chebbi', cred: 'DMD, FAGD, D-ABDSM', img: 'about-dr-yasmin-chebbi.jpg', focus: ['Dental sleep medicine', 'Whole-body oral health', 'Virtual consultations'], bio: 'A Harvard School of Dental Medicine graduate and author of Eat, Sleep, Breathe Oral Health: Why Your Mouth Matters. Fellow of the Academy of General Dentistry (an honor held by about 6% of US dentists) and Diplomate of the American Board of Dental Sleep Medicine.' },
    { name: 'Dr. Claudia Santander', cred: 'DDS', img: 'claudia.jpg', focus: ['Gentle, tear-free care for young children', 'Vital pulp therapy', 'Restorative dentistry'], bio: 'Earned her first dental degree in Havana, then a master’s in dental emergencies, and graduated with High Honors from Boston University’s Goldman School of Dental Medicine.' },
    { name: 'Dr. Biyi Ogunjimi', cred: 'DDS', img: 'biyi.jpg', focus: ['Extractions', 'Implants', 'Oral surgery'], bio: 'Holds a master’s in Public Health from Harvard and dental degrees from the University of Minnesota and the University of Lagos. Runs most weekdays and follows Liverpool FC, the Celtics and the Patriots.' },
    { name: 'Dr. Samir Ali Ahmad', cred: 'DMD, MPH', img: 'samir.jpg', focus: ['Comprehensive treatment planning', 'Restorative and endodontic care', 'Patient education'], bio: 'Tufts DMD and Boston University MPH. Explains treatment in plain language and works through complex cases to build a plan that feels right for each patient.' },
    { name: 'Dr. Katie Johnson', cred: 'DC', img: 'katie.jpg', focus: ['Chiropractic care', 'Posture and airway', 'Pediatric and perinatal care'], bio: 'Sherman College of Chiropractic graduate, certified in Applied Kinesiology and Torque Release Technique. Works with the team on posture, breathing, sleep and jaw function.' },
  ],
  clinicians: [
    { name: 'Candace Rodrigues', cred: 'RN', img: 'candace.jpg', role: 'Regenerative aesthetics', bio: 'Registered nurse and licensed cosmetologist. Specializes in PRF, PRP and Fotona laser therapies such as SmoothLase and LipLase.' },
    { name: 'Samantha R. Bergeron', cred: 'BSDH, RDH', img: 'samantha.jpg', role: 'Hygiene and myofunctional therapy', bio: 'Registered dental hygienist trained in orofacial myofunctional therapy, airway health and sleep-disordered breathing. Mother of three.' },
  ],
  team: [
    { name: 'Ani', role: 'Lead Assistant, Biocompatibility Tester and Phlebotomist', img: 'ani.jpg' },
    { name: 'Jess', role: 'Office Manager', img: 'team-jess.jpg' },
    { name: 'Abby', role: 'Patient Concierge', img: 'abby.jpg' },
    { name: 'Charie', role: 'Office Assistant', img: 'charie.jpg' },
    { name: 'Rochelle', role: 'Patient Care Coordinator', img: 'rochelle.jpg' },
    { name: 'Kenny', role: 'Dental Assistant and 3D Printing Lead', img: 'kenny.jpg' },
  ],

  firstVisit: {
    quote: ['It is more important to know what sort of person has a disease than to know what sort of disease a person has.', 'Hippocrates'],
    steps: [
      ['Before you come', 'Fill in the “handle me with care” form so we know your preferences before you walk in.'],
      ['A full hour for you', 'Your doctor takes a thorough history of your symptoms and goals, with no rush.'],
      ['The exam', 'Airway, facial muscles, jaw, bite, oral cancer screening, breathing, orthodontics, esthetics, gums, inflammation, teeth, home care and nutrition.'],
      ['Finding the root cause', 'A 3D cone beam CT, an intraoral scanner and microbiome testing show what is really going on.'],
      ['Your plan', 'Most patients have their cleaning at the next visit. Ask if you’d like an extended first visit that includes it.'],
    ],
    insurance: 'We are out-of-network with all insurance plans, but you can still use your insurance. Many plans reimburse part of the cost of cleanings, exams, X-rays, fillings and crowns. We give you a completed claim form (superbill) to send in.',
    financing: 'Financing is available through Cherry.',
    fees: [['Comprehensive exam', '$220'], ['Limited exam', '$180'], ['Cone beam CT scan', '$480']],
  },
  comfort: [
    { id: 'aroma', name: 'Aromatherapy', text: 'Soothing scents from the moment you arrive.' },
    { id: 'music', name: 'Your music, or silence', text: 'Bring a playlist, choose ours, or have a quiet visit.' },
    { id: 'light', name: 'Soft or no overhead light', text: 'Low lighting, or the overheads off.' },
    { id: 'blanket', name: 'Blankets and pillows', text: 'Stay warm and supported in the chair.' },
    { id: 'tv', name: 'TV to watch', text: 'Something on screen to take your mind off things.' },
    { id: 'alpha', name: 'Alpha-Stim', text: 'A gentle microcurrent device that eases anxiety.' },
    { id: 'numb', name: 'Other ways to numb', text: 'Topical gels and gentler anesthesia delivery.' },
    { id: 'nodrill', name: 'No-drill options', text: 'Air abrasion and laser instead of the drill where possible.' },
    { id: 'sedation', name: 'Oral conscious sedation', text: 'A prescribed medication so you feel deeply calm.' },
  ],
  calmIntro: 'Up to 20% of patients have dental anxiety. You are in charge of your care: no pressure, no rush, no judgment.',

  plans: [
    { name: 'Silver', price: 675, value: 900, who: 'Adults', items: ['2 exams', '2 cleanings', 'X-rays and photos', '10% off all treatment'] },
    { name: 'Gold', price: 975, value: 1300, who: 'Adults', items: ['2 exams', '3 cleanings', 'X-rays and photos', 'Bristle test for cavities and gum disease', '15% off all treatment'] },
    { name: 'Platinum', price: 1475, value: 2000, who: 'Adults', items: ['2 exams', '4 cleanings', 'X-rays, 3D CBCT scan and photos', 'Bristle test for cavities and gum disease', '15% off all treatment and in-house products', '$500 off orthodontics', '$150 off myofunctional therapy'] },
    { name: 'Bubblegum', price: 625, value: 800, who: 'Children 0–12', items: ['Everything in Silver', '$500 off orthodontics', '$200 off myofunctional therapy'] },
  ],
  planIntro: 'Make your own oral health decisions without relying on an insurance company. Plans are annual. A warranty plan covers repairs to your dental work for up to five years.',
  bookTitle: 'Eat, Sleep, Breathe Oral Health: Why Your Mouth Matters',
};
