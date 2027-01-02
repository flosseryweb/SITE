/* Copy and structure from the client's brief (client-brief/PREFERENCES.md), for versions built on it (V1.1+, V4+).
   Load AFTER data.js: <script src="/assets/data.js"></script><script src="/assets/brief.js"></script>
   Facts (names, prices, hours, people) still come from window.FLOSSERY; this file holds the brief's approved wording,
   the Smile/Breathe/Thrive structure and the palette. Older versions (V1–V3) do not load it and stay unchanged. */
window.BRIEF = {
  tagline: ['Smile.', 'Breathe.', 'Thrive.'],
  palette: { teal: '#174C4A', ivory: '#F8F6F1', stone: '#E8E2D8', sage: '#78918A', sand: '#B99D82', charcoal: '#343B38', white: '#FFFFFF' },
  fonts: { display: 'Cormorant Garamond', body: 'DM Sans', altDisplay: ['Playfair Display', 'Libre Baskerville'], altBody: ['Lato', 'Manrope'] },
  cta: 'Book a Consultation',
  hero: {
    options: [
      { h: 'Smile. Breathe. Thrive.', sub: 'A different perspective on dentistry.' },
      { h: 'Beyond dentistry. Beyond the smile.', sub: 'A more thoughtful approach to oral health and whole-body wellness.' },
      { h: 'A different kind of dentistry.', sub: 'Designed around your whole health.' },
    ],
    line: 'Thoughtful dentistry. Advanced technology. Personalized wellness.',
    // Rebuilt 2026-11-21 from the live site's office film: frames stacked and AI-upscaled 4x (tools/stack_frames.py + tools/upscale.py, model 4xRealWebPhoto_v4_dat2)
    video: 'data:video/mp4;base64,',               // 1920x1080, 12 s seamless push-in, ~2 MB
    poster: '/assets/video/office-loop-poster.jpg',
    videoPortrait: 'data:video/mp4;base64,',      // 1080x1920 for phones / portrait tablets (core.js swaps it in)
    posterPortrait: '/assets/video/office-loop-portrait-poster.jpg',
    videoNote: 'Stand-in: the new office, until the sizzle reel is ready.',
  },
  philosophy: {
    eyebrow: 'The Flossery philosophy',
    h: 'A different perspective on health.',
    sub: 'Because your mouth is connected to so much more than your smile.',
    body: 'We believe oral health is an important part of whole-body health. From breathing and sleep to facial development and the materials used in your dental care, we consider the bigger picture. Our approach combines thoughtful dentistry, advanced diagnostics and personalized care to support your long-term health.',
    short: 'The way you breathe, sleep, grow and function is deeply connected to your oral health. We look beyond individual teeth to understand the bigger picture, bringing together thoughtful dentistry, airway health, facial development and whole-body wellness.',
    link: 'Explore our philosophy',
  },
  differences: [
    ['Personalized by Design', 'Biocompatibility, microbiome testing and individualized care.'],
    ['Beyond the Teeth', 'The relationship between oral health, airway and whole-body health.'],
    ['Science Meets a Broader Perspective', 'Advanced diagnostics and carefully selected complementary approaches.'],
    ['Care That Feels Different', 'A thoughtful, attentive experience at every visit.'],
  ],
  // The three pillars. `groups` map each dropdown item to services that exist in FLOSSERY.serviceGroups.
  pillars: [
    { id: 'smile', name: 'Smile', line: 'Thoughtful dentistry and healthy smiles.', img: 'office-dental.jpg',
      groups: [
        { name: 'General & Preventive Dentistry', items: ['General Dentistry', 'Holistic Dental Cleanings', 'Periodontal Gum Therapy', 'Perio Protect Therapy', 'Laser Dental Cleaning', 'Emergency Dentistry', 'Senior Care'] },
        { name: 'Biological & Minimally Invasive Dentistry', items: ['Biological Dentistry', 'Minimally Invasive Dentistry', 'Amalgam Filling Removal', 'Ozone Therapy', 'Vital Pulp Therapy', 'Picasso Laser Treatment'] },
        { name: 'Ceramic Implants & Restorative Care', items: ['Ceramic Dental Implants', 'Dental Extractions'] },
        { name: 'Cosmetic & Regenerative Dentistry', items: ['Teeth Whitening', 'Laser Teeth Whitening', 'Smile Makeovers'] },
        { name: 'Pediatric Dentistry', items: ['Pediatric Dentistry'] },
      ] },
    { id: 'breathe', name: 'Breathe', line: 'Airway health and facial development.', img: 'hero-dentist-new11.jpg',
      groups: [
        { name: 'Airway & Facial Development', items: ['Functional Orthodontics'] },
        { name: 'Sleep Apnea & Snoring', items: ['Snoring and Sleep Apnea'] },
        { name: 'CPAP Alternatives & Oral Appliances', items: ['Snoring and Sleep Apnea'] },
        { name: 'Myofunctional Therapy', items: ['Myofunctional Therapy'] },
        { name: 'Tongue & Lip Ties', items: ['Tongue Tie Release'] },
      ] },
    { id: 'thrive', name: 'Thrive', line: 'Whole-body wellness and personalized care.', img: 'office-treatment.jpg',  // the chiropractic / wellness room
      groups: [
        { name: 'TMJ & Jaw Health', items: ['Jaw Pain and Headaches'] },
        { name: 'Oral Microbiome Testing', items: ['Oral Microbiome Testing'] },
        { name: 'Biocompatibility Testing', items: ['Personalized Biocompatibility'] },
        { name: 'Regenerative Dentistry', items: ['Regenerative Dentistry', 'FDOJ (Fatty Degeneration of the Jaw)'] },
        { name: 'Whole-Body Wellness', items: ['Chiropractic Care', 'Photobiomodulation Therapy', 'Regenerative Aesthetics', 'Head and Neck Cancer Patients', 'Oral Mucositis', 'Dental Care for MAST Cell Patients'], note: 'Wellness services, offered alongside dental care.' },
      ] },
  ],
  nav: [
    { name: 'Our Approach', page: 'about', items: [['Our Philosophy', 'about'], ['Meet Our Doctors', 'team'], ['The Flossery Experience', 'new-patients']] },
    { name: 'Smile', page: 'services', sec: 'smile' },
    { name: 'Breathe', page: 'services', sec: 'breathe' },
    { name: 'Thrive', page: 'services', sec: 'thrive' },
    { name: 'Membership', page: 'membership', items: [['Adult Membership (Mint)', 'membership'], ["Children's Membership (Bubblegum)", 'membership'], ['Membership Benefits', 'membership']] },
    { name: 'Patient Resources', page: 'new-patients', items: [['Your First Visit', 'new-patients'], ['Financial Information', 'new-patients'], ['Patient Comfort & Amenities', 'new-patients'], ['Patient Forms', 'new-patients'], ['Contact & Directions', 'contact']] },
  ],
  sleep: {
    h: 'A different approach to better sleep.',
    alt: ['Sleep is about more than getting eight hours.', 'Better breathing. More restorative sleep.'],
    body: 'We evaluate airway health and sleep-disordered breathing, and offer appropriate assessment and treatment options, including oral appliance therapy for eligible patients, as an alternative to CPAP where clinically appropriate.',
    link: 'Explore sleep solutions',
  },
  doctorsH: 'Meet the people behind The Flossery.',
  chebbiLine: 'A different perspective on oral health and its connection to the whole body.',
  membership: { h: 'Your health, on your terms.', alt: 'A more thoughtful way to care for your health.', adult: 'Mint', child: 'Bubblegum' },
  experience: { h: 'The patient experience.', sub: 'Stories from our patients.' },
  final: { h: 'Your smile is just the beginning.', sub: 'We’d love to help you see your health from a different perspective.', cta: 'Schedule a Consultation' },
  start: 'Let’s start a conversation.',
  // Wording the brief rules out. A version must not show any of these.
  banned: ['Ditch the CPAP', 'missing out on', 'What Can We Help You With Today', 'Amazing Reviews', '5 Star Customer Reviews', 'Holistic Botox', 'permanent relief', 'pain free bite', 'Best solutions', 'remove the oral contributions', 'miracle', 'magic'],
};
