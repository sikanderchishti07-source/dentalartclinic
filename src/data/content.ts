export const IMAGES = {
  hero: "https://image.qwenlm.ai/generated-images/e385f8a6-9d10-48dc-bea9-451d34641886/_result.png",
  clinic:
    "https://image.qwenlm.ai/generated-images/cc0e92f9-0c71-4d8a-bade-9dcc28ae4083/_result.png",
  drRaza:
    "https://image.qwenlm.ai/generated-images/ad33f408-0a42-4173-937d-d6570bb532b0/_result.png",
  drMadiha:
    "https://image.qwenlm.ai/generated-images/b40ace46-fa34-48b8-83df-867447f7e3bf/_result.png",
  drJaveria:
    "https://image.qwenlm.ai/generated-images/14add754-1f5b-4b38-bf9e-0eb3f1b6afa8/_result.png",
  whitening:
    "https://image.qwenlm.ai/generated-images/a70829be-7354-433d-87bb-dab961c1067b/_result.png",
  veneers:
    "https://image.qwenlm.ai/generated-images/05d25077-4347-4034-a968-dba7f605f3bf/_result.png",
  implants:
    "https://image.qwenlm.ai/generated-images/2fff45c4-88fa-4577-a712-473d9c334abf/_result.png",
  orthoBefore:
    "https://image.qwenlm.ai/generated-images/88b9ac4e-5339-4c20-b4f0-4877e42d7a6f/_result.png",
  orthoAfter:
    "https://image.qwenlm.ai/generated-images/41d79f53-eede-4bd3-938e-f6e8df463aae/_result.png",
};

export const CONTACT = {
  whatsappNumber: "923429069970",
  whatsappDisplay: "+92 342 9069970",
  whatsappChat:
    "https://wa.me/923429069970?text=Hi!%20I%27d%20like%20to%20inquire%20about%20booking%20an%20appointment%20with%20DentalArtCare.",
  instagram: "https://www.instagram.com/dentalartcarepk/",
  instagramHandle: "@dentalartcarepk",
  facebook: "https://www.facebook.com/p/Dental-Art-Care-61590875231118/",
  facebookHandle: "Dental Art Care",
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Doctors", href: "#doctors" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
];

export type Service = {
  num: string;
  name: string;
  desc: string;
  icon: "whitening" | "implant" | "braces" | "rootcanal" | "cleaning" | "veneer";
};

export const SERVICES: Service[] = [
  {
    num: "01",
    name: "Teeth Whitening",
    desc: "Brighten your smile up to 8 shades with professional in-office whitening. Fast, safe and long-lasting results.",
    icon: "whitening",
  },
  {
    num: "02",
    name: "Dental Implants",
    desc: "Replace missing teeth with titanium implants that look, feel and function exactly like natural teeth — a permanent solution for a confident smile.",
    icon: "implant",
  },
  {
    num: "03",
    name: "Braces & Orthodontics",
    desc: "From traditional metal braces to virtually invisible clear aligners — customised orthodontic solutions to straighten any smile at any age.",
    icon: "braces",
  },
  {
    num: "04",
    name: "Root Canal Therapy",
    desc: "Modern, pain-free root canal treatment that saves your natural tooth and eliminates infection. Most patients are surprised how comfortable it is.",
    icon: "rootcanal",
  },
  {
    num: "05",
    name: "Professional Cleaning",
    desc: "Comprehensive cleaning and oral hygiene assessment that removes plaque, tartar and stains regular brushing can't reach. Recommended every 6 months.",
    icon: "cleaning",
  },
  {
    num: "06",
    name: "Porcelain Veneers",
    desc: "Ultra-thin custom porcelain shells bonded to the front of teeth to correct chips, cracks, gaps and discolouration — transform your smile in two visits.",
    icon: "veneer",
  },
];

export const BOOKING_SERVICES = [
  ...SERVICES.map((s) => s.name),
  "General Consultation",
];

export type Doctor = {
  name: string;
  role: string;
  credentials: string;
  bio: string;
  tags: string[];
  img: string;
};

export const DOCTORS: Doctor[] = [
  {
    name: "Dr. Raza Ansari",
    role: "Oral & Maxillofacial Surgeon",
    credentials: "BDS, MDS (Oral & Maxillofacial Surgery)",
    bio: "10+ years of clinical excellence. Graduated BDS from Nishtar Medical College (2015). Specialises in dental implants, wisdom tooth surgery, facial trauma, bone grafting and TMJ disorders.",
    tags: ["Implants", "Wisdom Teeth", "Jaw Surgery"],
    img: IMAGES.drRaza,
  },
  {
    name: "Dr. Madiha Chishti",
    role: "Orthodontist",
    credentials: "BDS, FCPS (Orthodontics)",
    bio: "10+ years in clinical dentistry. BDS (2015) and FCPS in Orthodontics. Expert in fixed braces, clear aligners, growth modification, interceptive orthodontics and smile design.",
    tags: ["Braces", "Clear Aligners", "Smile Design"],
    img: IMAGES.drMadiha,
  },
  {
    name: "Dr. Javeria Sohail",
    role: "Dental Surgeon",
    credentials: "BDS — Distinction in Oral Pathology",
    bio: "BDS (2021) with Distinction in Oral Pathology. Compassionate care in preventive and restorative dentistry, extractions, scaling, dental emergencies and long-term oral health management.",
    tags: ["Restorative", "Preventive", "Oral Care"],
    img: IMAGES.drJaveria,
  },
];

export type Testimonial = {
  name: string;
  treatment: string;
  quote: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Zainab Malik",
    treatment: "Orthodontics Patient",
    quote:
      "I was terrified of dentists for years, but DentalArtCare completely changed that. Dr. Chishti was so patient and gentle. My braces journey was actually enjoyable! My smile is now perfect.",
  },
  {
    name: "Muhammad Bilal",
    treatment: "Implant Patient",
    quote:
      "Dr. Ansari gave me back my confidence with dental implants. After losing a tooth in an accident, I thought I'd never smile freely again. The procedure was painless and the results are stunning.",
  },
  {
    name: "Ayesha Khan",
    treatment: "Whitening Patient",
    quote:
      "The whitening treatment was incredible! I went 7 shades lighter in one visit. Dr. Javeria is an artist. The entire team was warm and professional. I now recommend DentalArtCare to everyone I know.",
  },
  {
    name: "Hamza Yousuf",
    treatment: "Root Canal Patient",
    quote:
      "I had a root canal that I was dreading for months. The DentalArtCare team made the whole experience so easy. I barely felt a thing. Modern dentistry is amazing when you're in the right hands.",
  },
  {
    name: "Mariam Shah",
    treatment: "Veneers Patient",
    quote:
      "My porcelain veneers look completely natural — everyone thinks they're my real teeth! Dr. Javeria spent hours planning the perfect shape for my face. Worth every penny. I smile in every photo now.",
  },
];

export type GalleryCase = {
  id: string;
  label: string;
  title: string;
  result: string;
  before: string;
  after: string;
  filtered: boolean;
};

export const GALLERY: GalleryCase[] = [
  {
    id: "whitening",
    label: "Whitening",
    title: "Teeth Whitening",
    result: "8 shades brighter in one visit",
    before: IMAGES.whitening,
    after: IMAGES.whitening,
    filtered: true,
  },
  {
    id: "implants",
    label: "Implants",
    title: "Dental Implants",
    result: "Permanent, natural tooth replacement",
    before: IMAGES.implants,
    after: IMAGES.implants,
    filtered: true,
  },
  {
    id: "veneers",
    label: "Veneers",
    title: "Porcelain Veneers",
    result: "A complete smile makeover in two visits",
    before: IMAGES.veneers,
    after: IMAGES.veneers,
    filtered: true,
  },
  {
    id: "orthodontics",
    label: "Orthodontics",
    title: "Braces & Aligners",
    result: "A straightened, confident smile",
    before: IMAGES.orthoBefore,
    after: IMAGES.orthoAfter,
    filtered: false,
  },
];

export const TECH_FEATURES = [
  {
    num: "01",
    title: "Digital Diagnosis",
    desc: "Every treatment begins with a precise digital assessment — so nothing about your oral health is ever guessed.",
  },
  {
    num: "02",
    title: "Advanced Treatment Planning",
    desc: "Procedures are mapped and measured before they begin, down to the millimetre, for predictable outcomes.",
  },
  {
    num: "03",
    title: "Modern Imaging",
    desc: "High-resolution imaging gives our specialists — and you — a complete, clear picture of every tooth.",
  },
  {
    num: "04",
    title: "Precision Dentistry",
    desc: "Minimally invasive techniques that preserve more of your natural tooth and heal faster.",
  },
];

export const EXPERIENCE_STEPS = [
  {
    num: "01",
    title: "Consultation",
    desc: "A relaxed, unhurried conversation and a full digital assessment. We listen first — then explain your options honestly.",
  },
  {
    num: "02",
    title: "Personalized Treatment Plan",
    desc: "A clear, written plan with transparent options and pacing that respects your schedule. No pressure, no surprises.",
  },
  {
    num: "03",
    title: "Confident Smile",
    desc: "Gentle, precise treatment and attentive aftercare — until you love the smile you see in the mirror.",
  },
];

export const TRUST_STATS = [
  { value: 4.9, decimals: 1, suffix: "/5", label: "Patient Rating", stars: true },
  { value: 10, decimals: 0, suffix: "+", label: "Years Experience", stars: false },
  { value: 3, decimals: 0, suffix: "", label: "Specialist Doctors", stars: false },
  { value: 100, decimals: 0, suffix: "%", label: "Patient Focused", stars: false },
];

export const TIME_SLOTS = [
  "11:00 AM",
  "12:00 PM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
  "06:00 PM",
  "07:00 PM",
  "08:00 PM",
];

export const HOURS = [
  { days: "Monday – Saturday", time: "11:00 AM – 9:00 PM" },
  { days: "Sunday", time: "By appointment" },
];

export const ABOUT_POINTS = [
  { title: "Patient-first care", desc: "Your comfort sets the pace of every visit." },
  { title: "Honest communication", desc: "Clear explanations — never clinical jargon." },
  { title: "Comfortable environment", desc: "A calm space that doesn't feel clinical." },
  { title: "Modern technology", desc: "Digital tools for safer, gentler dentistry." },
  { title: "Specialist expertise", desc: "Board-qualified doctors across disciplines." },
  { title: "Respectful pacing", desc: "Scheduled around school and work life." },
];

export type FinderOption = {
  id: string;
  label: string;
  icon: "pain" | "sparkle" | "implant" | "whitening" | "cleaning" | "family" | "braces";
  service: string;
  doctor: string;
  duration: string;
  note: string;
};

export const FINDER_OPTIONS: FinderOption[] = [
  {
    id: "pain",
    label: "Tooth Pain",
    icon: "pain",
    service: "Root Canal Therapy",
    doctor: "Dr. Javeria Sohail",
    duration: "45–60 min",
    note: "Gentle, pain-managed care to find and treat the cause — most patients feel relief in a single visit.",
  },
  {
    id: "makeover",
    label: "Smile Makeover",
    icon: "sparkle",
    service: "Porcelain Veneers",
    doctor: "Dr. Madiha Chishti",
    duration: "2–3 visits",
    note: "Digital smile design previews your new smile before any treatment begins.",
  },
  {
    id: "implants",
    label: "Dental Implants",
    icon: "implant",
    service: "Dental Implants",
    doctor: "Dr. Raza Ansari",
    duration: "Planned digitally",
    note: "Permanent, natural-feeling replacement — planned to the millimetre by our surgeon.",
  },
  {
    id: "whitening",
    label: "Teeth Whitening",
    icon: "whitening",
    service: "Teeth Whitening",
    doctor: "Dr. Javeria Sohail",
    duration: "One visit",
    note: "Up to 8 shades brighter with professional in-office whitening. Fast, safe, long-lasting.",
  },
  {
    id: "cleaning",
    label: "Cleaning",
    icon: "cleaning",
    service: "Professional Cleaning",
    doctor: "Dr. Javeria Sohail",
    duration: "30–40 min",
    note: "Recommended every 6 months — fresh, polished and fully assessed.",
  },
  {
    id: "family",
    label: "Family Dentistry",
    icon: "family",
    service: "General Consultation",
    doctor: "Dr. Javeria Sohail",
    duration: "Flexible",
    note: "Calm, unhurried visits for every age — paced around school and work schedules.",
  },
  {
    id: "ortho",
    label: "Orthodontics",
    icon: "braces",
    service: "Braces & Orthodontics",
    doctor: "Dr. Madiha Chishti",
    duration: "Personal plan",
    note: "Fixed braces or clear aligners, monitored closely at every milestone.",
  },
];

export type JourneyStep = {
  num: string;
  title: string;
  when: string;
  desc: string;
  deliverables: string[];
};

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    num: "01",
    title: "Consultation & Digital Records",
    when: "Day 0",
    desc: "A relaxed consultation plus 3D imaging and before-photos — everything about your smile, captured once and stored digitally.",
    deliverables: ["3D imaging records", "Smile photography", "Digital dental chart"],
  },
  {
    num: "02",
    title: "Your Digital Treatment Plan",
    when: "Week 1",
    desc: "Your specialist maps every step and walks you through options, timelines and costs — before anything begins.",
    deliverables: ["Written treatment plan", "Transparent cost breakdown", "Digital smile preview"],
  },
  {
    num: "03",
    title: "Guided Treatment",
    when: "Weeks 2–6",
    desc: "Comfort-first treatment with progress photos at every milestone, so you can watch the change happen.",
    deliverables: ["Milestone photos", "Comfort checkpoints", "Direct WhatsApp updates"],
  },
  {
    num: "04",
    title: "Aftercare & Smile Care",
    when: "Ongoing",
    desc: "Recall reminders and hygiene reviews keep your result lasting — we stay with you long after the final polish.",
    deliverables: ["Recall reminders", "Hygiene review schedule", "Long-term care guide"],
  },
];
