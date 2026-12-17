/* Central clinic content — the single source of truth for the whole site.
   Phone, address, doctor credentials and registration are the clinic's
   current details (confirmed Dec 2026). Every section reads from here, so
   a change in this file updates the hero, About, Visit Us, footer, stats
   and the reviews carousel at once — nothing is hardcoded in components. */

export const CLINIC = {
  brand: "Bijayalakshmi Physiotherapy Clinic",
  shortName: "Bijayalakshmi Physiotherapy",
  nickname: "Healing Here",
  legalName: "Bijayalakshmi Physiotherapy Clinic",
  doctor: "Dr. Abhilash Nanda",
  doctorSuffix: "BPT, MPT (Orthopedic)",
  doctorReg: "Reg-PT00369",
  /** Single hero portrait cutout (background removed), both themes. */
  doctorImage: "/images/dr-abhilash-cutout-single.webp",
  /** Empty clinic-interior backdrop for the hero (plant, lamp, shelving). */
  heroBackground: "/images/hero-clinic-bg.webp",
  /** Light-theme version of the hero backdrop (bright beige clinic). */
  heroBackgroundLight: "/images/hero-clinic-bg-light.webp",
  /** Foreground consultation desk layered in front of the doctor, like his
      real desk: iPad on a stand showing minimal skeleton/anatomy research,
      notebook and papers; front panel fills the bottom-right corner. */
  heroDesk: "/images/hero-desk.webp",
  tagline:
    "Personalized treatments for injury recovery, chronic pain management, and enhanced physical performance.",
  phoneDisplay: "+91 80932 84536",
  phoneHref: "tel:+918093284536",
  whatsappHref: "https://wa.me/918093284536",
  addressLines: ["Sonepur, Patabhadi, near RTO office", "Sonepur, Odisha 767017"],
  mapsUrl:
    "https://www.google.com/maps/place/Bijayalakshmi+physiotherapy+clinic(Dr+Abhilash+NandaPT)/@20.8418913,83.8965689,17z/data=!3m1!4b1!4m6!3m5!1s0x3a23f330557aa273:0x34182999ff11a86f!8m2!3d20.8418913!4d83.8991438!16s%2Fg%2F11rt_sgp1x?entry=ttu&g_ep=EgoyMDI2MTIxNC4wIKXMDSoASAFQAw%3D%3D",
  /* No-key Google Maps embed for the map shown next to the address. */
  mapsEmbedUrl:
    "https://maps.google.com/maps?cid=3753796030799390831&z=16&output=embed",
  googleReviewsUrl:
    "https://www.google.com/maps/place/Bijayalakshmi+physiotherapy+clinic(Dr+Abhilash+NandaPT)/@20.8418913,83.8991438,17z/data=!4m8!3m7!1s0x3a23f330557aa273:0x34182999ff11a86f!8m2!3d20.8418913!4d83.8991438!9m1!1b1!16s%2Fg%2F11rt_sgp1x?entry=ttu&g_ep=EgoyMDI2MTIwNy4wIKXMDSoASAFQAw%3D%3D",
  hours: [
    { days: "Monday – Saturday", time: "Morning 8:00 AM – 12:00 PM · Evening 4:00 – 8:00 PM" },
    { days: "Sunday", time: "Morning only · 8:00 AM – 12:00 PM" },
  ],
  rating: "5.0",
  reviewCount: 132,
} as const;

export interface Step {
  index: string;
  title: string;
  body: string;
}

export const STEPS: Step[] = [
  {
    index: "01",
    title: "Call for appointment",
    body: "Reach out and tell us what hurts — we will find you the earliest suitable slot.",
  },
  {
    index: "02",
    title: "Get a date & serial",
    body: "Your visit is scheduled with a serial number, so there is no waiting-room queue.",
  },
  {
    index: "03",
    title: "Consult your physiotherapist",
    body: "A one-on-one assessment, a clear plan, and treatment that starts the same day.",
  },
];

export interface Service {
  name: string;
  fee: string;
  per: string;
  body: string;
  featured?: boolean;
}

export const SERVICES: Service[] = [
  {
    name: "Physiotherapy Home Visit",
    fee: "₹1000",
    per: "1 session",
    body: "Personalized care in the comfort of your home — full assessment and treatment at your doorstep.",
    featured: true,
  },
  {
    name: "Orthopedic Physiotherapy",
    fee: "₹300",
    per: "1 session",
    body: "Rehabilitation of musculoskeletal injuries and post-surgery recovery — mobility restored, pain reduced.",
  },
  {
    name: "Neurological Physiotherapy",
    fee: "₹300",
    per: "1 session",
    body: "Recover function after stroke, Parkinson's disease and other neurological conditions.",
  },
  {
    name: "Sports Physiotherapy",
    fee: "₹300",
    per: "1 session",
    body: "Prevent and treat sports injuries, sharpen performance, and return to play with confidence.",
  },
  {
    name: "Pediatric Physiotherapy",
    fee: "₹300",
    per: "1 session",
    body: "Gentle, tailored care for children's developmental and physical challenges — motor skills, strength, mobility.",
  },
  {
    name: "Musculoskeletal Physiotherapy",
    fee: "₹300",
    per: "1 session",
    body: "Targeted treatment for disorders of muscles, bones and joints — move freely again.",
  },
];

/** Services from the old "What we provide" list not covered above. */
export const ALSO_OFFERED: string[] = [
  "Check-ups",
  "Geriatric Care",
  "Manual Therapy",
  "Telephone Consultations",
];

export interface Feature {
  name: string;
  body: string;
}

export const FEATURES: Feature[] = [
  {
    name: "Kinesio Taping",
    body: "Supports muscles and joints while allowing full movement — aiding pain reduction and injury prevention.",
  },
  {
    name: "Vestibular Rehabilitation",
    body: "Improves balance and reduces dizziness through specialized exercises.",
  },
  {
    name: "Electrotherapy",
    body: "Uses electrical impulses to reduce pain, improve circulation, and stimulate muscle function.",
  },
  {
    name: "Dry Needling",
    body: "Relieves muscle tension and pain by targeting trigger points with fine needles.",
  },
  {
    name: "Pilates-Based Physiotherapy",
    body: "Enhances core strength and flexibility through tailored Pilates exercises.",
  },
  {
    name: "Joint Mobilization",
    body: "Gentle, skilled movements to improve joint mobility and reduce pain.",
  },
];

/* Clinic photos that ride with the reviews — the storefront, the treatment
   room, Dr. Abhilash at his desk and treatment photos. The carousel uses
   them as cover art for the review cards (round-robin), the way the
   Behance reference uses book covers on its shelf. */
export const REVIEW_PHOTOS: string[] = [
  "/images/reviews/clinic/clinic-01.webp",
  "/images/reviews/clinic/clinic-02.webp",
  "/images/reviews/clinic/clinic-03.webp",
  "/images/reviews/clinic/clinic-04.webp",
  "/images/reviews/clinic/clinic-05.webp",
  "/images/reviews/illustrated/physio-shoulder.webp",
  "/images/reviews/clinic/clinic-06.webp",
  "/images/reviews/clinic/clinic-07.webp",
  "/images/reviews/clinic/clinic-08.webp",
  "/images/reviews/clinic/clinic-09.webp",
  "/images/reviews/clinic/clinic-10.webp",
  "/images/reviews/illustrated/physio-knee.webp",
  "/images/reviews/clinic/clinic-11.webp",
  "/images/reviews/clinic/clinic-12.webp",
  "/images/reviews/clinic/clinic-13.webp",
  "/images/reviews/clinic/clinic-14.webp",
  "/images/reviews/clinic/clinic-15.webp",
  "/images/reviews/illustrated/physio-back.webp",
  "/images/reviews/clinic/clinic-16.webp",
  "/images/reviews/clinic/clinic-17.webp",
  "/images/reviews/clinic/clinic-18.webp",
  "/images/reviews/clinic/clinic-19.webp",
  "/images/reviews/clinic/clinic-20.webp",
  "/images/reviews/illustrated/physio-gait.webp",
  "/images/reviews/clinic/clinic-21.webp",
  "/images/reviews/clinic/clinic-22.webp",
];

/* Google reviews — verbatim patient reviews from the clinic's Google
   profile. The carousel reads this array, so adding a review here is all
   it takes to show it on the site. To add more: paste the reviewer's name
   and their exact Google review text as a new entry (stars are 5 unless
   the review says otherwise). */
export interface Review {
  name: string;
  quote: string;
  stars: number;
  /** Relative date as shown on Google, e.g. "3 months ago". */
  when: string;
}

export const REVIEWS: Review[] = [
  {
    name: "Roja Meher",
    quote: "I was experiencing back and neck pain for about more than 4 months.some neurologist had suggested me for surgery .it took me about 1.5 months of physiotherapy and now its almost gone.",
    stars: 5,
    when: "3 months ago",
  },
  {
    name: "Abhignya Panda",
    quote: "Dr Abhilash Nanda is an amazing physiotherapist and true gem of our town .After ACL reconstruction surgery,sir helped me to walk and climb stairs within 30 days.He is an expert and the treatment is outstanding. Highly recommended",
    stars: 5,
    when: "11 months ago",
  },
  {
    name: "Dukhishyam Padhan",
    quote: "Dr. Abhilash Nanda is the best physiotherapist in our locality.He is not only a good physiotherapist but also a good human being. Before going to any other physiotherapist one must consult him at least once.",
    stars: 5,
    when: "9 months ago",
  },
  {
    name: "Piyushkanta Parida",
    quote: "My experience at Bijayalakshmi Physiotherapy Clinic was fantastic,I came in with chronic lower back pain and saw incredible results. Dr. Abhilash Nanda was incredibly knowledgeable and empathetic, tailoring my treatment plan perfectly. The clinic is clean, well-equipped, and the staff are all so friendly. Highly recommend for anyone seeking effective and compassionate physio!",
    stars: 5,
    when: "a year ago",
  },
  {
    name: "SWAYAMBHU",
    quote: "Good location, great ambiance, and more importantly, effective results. Very profesdrelief, visit this clinic. Long-term solutions and expert advice. Visited for my mother's knee pain—Dr. Abhilash explained everything patiently and treated her with utmost care. Excellent experience!",
    stars: 5,
    when: "a year ago",
  },
  {
    name: "Angad Biswal",
    quote: "My wife suffering from compressive mylopathy,after treatment bijayalakshmi physiotherapy clinic dr Nanda sir cure my wife problem in between 1month.best dr in our district.",
    stars: 5,
    when: "Edited 6 months ago",
  },
  {
    name: "Omkar Nanda",
    quote: "Dr. Abhilash Nanda is an exceptional physiotherapist. His treatment helped me recover from chronic back pain within weeks. The clinic is clean, well-maintained, and equipped with modern tools.",
    stars: 5,
    when: "a year ago",
  },
  {
    name: "Swayambhu sekhar Bhoi",
    quote: "Very thankful to Dr. Nanda for helping me avoid surgery through proper physiotherapy. A true gem in our town. If you're in pain and tired of temporary relief, visit this clinic. Long-term solutions and expert advice.",
    stars: 5,
    when: "a year ago",
  },
  {
    name: "Subhranshu Shekhar Nayak",
    quote: "Dr. Nanda is a very skilled physiotherapist. He is a saviour.His deep knowledge of Analysis of the condition and Treatment is rare to see now a days. Thanks for helping me to keep away from doing MRI and my fear of facing that sound. In that money I got relief.",
    stars: 5,
    when: "2 years ago",
  },
  {
    name: "Biranchi Nanda",
    quote: "Best Physiotherapy Dr in sonepur",
    stars: 5,
    when: "6 days ago",
  },
  {
    name: "dinesh mishra",
    quote: "Best Dr., very friendly & confident. Great services in the clinic to fix any issue relating to spine, bones, joints, nerves, muscles and many more. I just fixed my piriformis issue and feeling fantastic. I would definitely love to recommend anyone in need of physiotherapist to consult Dr. Nanda without second thought. All the best👍🏻",
    stars: 5,
    when: "3 years ago",
  },
  {
    name: "janardan meher",
    quote: "Such a nice place,,,I m suffering from rotater cuff injury ,,,after 15 days I was fully recovered. Thanks to Dr Abhilash nanda...",
    stars: 5,
    when: "a year ago",
  },
  {
    name: "Devrushi Mishra",
    quote: "A very professional and meanwhile charming and friendly Dr. Abhilash Nanda fixed my lower back pain , Thank you for your excellent care. The best physiotherapy clinic in Sonpur",
    stars: 5,
    when: "4 years ago",
  },
  {
    name: "Sanjay Ray",
    quote: "Best physiotherapy in Sonepur I'm very satisfied your therapy",
    stars: 5,
    when: "8 months ago",
  },
  {
    name: "Om Prakash Bhoi",
    quote: "Very thankful to Dr. Nanda for helping me avoid surgery through proper physiotherapy. A true gem in our town",
    stars: 5,
    when: "a year ago",
  },
  {
    name: "Bratananda Bhoi",
    quote: "The combination of expert hands and a kind heart—Dr. Nanda gives you both. I am very happy with my treatment",
    stars: 5,
    when: "a year ago",
  },
  {
    name: "Roshan Meher",
    quote: "Such a well treatment clinic,Sending healthy vibes your way for a speedy recovery...visit once and get this opportunity for good health and recovery....",
    stars: 5,
    when: "Edited 4 years ago",
  },
  {
    name: "Pratap Kumar",
    quote: "Here by Best physiotherapist Dr.Abhilash Nanda in kantamal . Get treatment and clear all type of back pain .",
    stars: 5,
    when: "4 years ago",
  },
  {
    name: "Smruti ranjan Sahoo",
    quote: "Best clinic for physiotherapeutic treatment available in this locality. Skillful therapist and very well behaved.",
    stars: 5,
    when: "4 years ago",
  },
  {
    name: "ARYAN SUPREET NATH",
    quote: "A place where you feel heared and healed.I recommend bijayalakshmi clinic to anyone in pain ✨✨💐",
    stars: 5,
    when: "a year ago",
  },
  {
    name: "Jay Shankar",
    quote: "The best physiotherapy clinic in Sonepur.Dr Abhilash sir very friendly and kindhearted.",
    stars: 5,
    when: "4 years ago",
  },
  {
    name: "Dr Nirakar Meher",
    quote: "The best physiotherapy clinic in kantamal,Dr Abhilash Nanda is the best for manipulation techniq.",
    stars: 5,
    when: "Edited 4 years ago",
  },
  {
    name: "Dr NIHARIKA JAIN",
    quote: "It's a best place with a humble physio... must visit if u r searching for a physiotherapist..",
    stars: 5,
    when: "4 years ago",
  },
  {
    name: "Manas ranjan Jyotish",
    quote: "It was a great visit. Been suffering from shoulder pain due to sports injury feeling relaxed now. Worth recommending.",
    stars: 5,
    when: "Edited 4 years ago",
  },
  {
    name: "Abakash Behera",
    quote: "M suffering from back pain last 1mont ,,I have done 4 session and my back pain is gone ,,,tq dr Abhilash.",
    stars: 5,
    when: "Edited 4 years ago",
  },
  {
    name: "pallavi pattnaik",
    quote: "Best experience. Really good place for physiotherapy treatment.",
    stars: 5,
    when: "4 years ago",
  },
  {
    name: "Gyana Ranjan",
    quote: "“Take care of your body, it’s the only place you have to live.”",
    stars: 5,
    when: "a year ago",
  },
  {
    name: "Tapu sahoo",
    quote: "Outstanding work sir 🥰 I felt 100% relief in knee pain after 4 session thank you soo much sir 🙏🙏🙏",
    stars: 5,
    when: "4 years ago",
  },
  {
    name: "Manoj Panigrahi",
    quote: "I am fully satisfied and also my condition better improvement. Thank you Sir",
    stars: 5,
    when: "3 years ago",
  },
  {
    name: "abhishek mishra",
    quote: "Nice place for therapy... I completely got the best treatment.",
    stars: 5,
    when: "4 years ago",
  },
  {
    name: "Kirti rani",
    quote: "Must visit this clinic if u r searching for a humble physio ...",
    stars: 5,
    when: "4 years ago",
  },
  {
    name: "Dipika Padhi",
    quote: "Dr Abhilash best Physiotherapist in sonepur Town.",
    stars: 5,
    when: "2 years ago",
  },
  {
    name: "Sagara Bhoi",
    quote: "Such a nice clinic.....plz visit once",
    stars: 5,
    when: "Edited 4 years ago",
  },
  {
    name: "Rohan Samal",
    quote: "Cherry on top is that, they even call you afterwards for checking your condition.",
    stars: 5,
    when: "4 years ago",
  },
  {
    name: "Samit Mallik",
    quote: "great experience humble Dr abhilash nanda",
    stars: 5,
    when: "4 years ago",
  },
  {
    name: "We Learn",
    quote: "One of the best physiotherapy centre of odisha",
    stars: 5,
    when: "2 years ago",
  },
  {
    name: "Ronit Prusty",
    quote: "Congratulation 🎉 Good Job👍🏻",
    stars: 5,
    when: "a year ago",
  },
  {
    name: "Sadananda Bhoi",
    quote: "An excellent place for physiotherapy treatments ...😊😊😊",
    stars: 5,
    when: "4 years ago",
  },
  {
    name: "Subhankar Karmi",
    quote: "Very good",
    stars: 5,
    when: "a year ago",
  },
  {
    name: "Debasmita Sahoo",
    quote: "Too good",
    stars: 5,
    when: "a year ago",
  },
  {
    name: "Ronak Mohanty",
    quote: "Active Listening and effective treatmen",
    stars: 5,
    when: "a year ago",
  },
  {
    name: "Anjana Padhi",
    quote: "Best place for therapy.",
    stars: 5,
    when: "a year ago",
  },
  {
    name: "Diptiranjan Mahakud",
    quote: "Great for treatment",
    stars: 5,
    when: "a year ago",
  },
  {
    name: "Sradhanjali Prusty",
    quote: "Good Luck😇",
    stars: 5,
    when: "a year ago",
  },
  {
    name: "diptimayee padhi",
    quote: "Best 👍",
    stars: 5,
    when: "4 years ago",
  },
  {
    name: "Unknown Hacker",
    quote: "Best experience",
    stars: 5,
    when: "a year ago",
  },
  {
    name: "Riti Prava Nayak",
    quote: "Awesome place",
    stars: 5,
    when: "a year ago",
  },
  {
    name: "Rohan Sahoo",
    quote: "Quality service 👍👍✅✅",
    stars: 5,
    when: "4 years ago",
  },
  {
    name: "Suraj Kumar Mund",
    quote: "No 1 clinic",
    stars: 5,
    when: "4 years ago",
  },
  {
    name: "Subrat Pani",
    quote: "Excellent",
    stars: 5,
    when: "4 years ago",
  },
  {
    name: "PRADOSH KUMAR MISHRA",
    quote: "Very good",
    stars: 5,
    when: "4 years ago",
  },
  {
    name: "Ayan Satapathy",
    quote: "Best Physiotherapy ...",
    stars: 5,
    when: "Edited 4 years ago",
  },
  {
    name: "Sabita Bhoi",
    quote: "Best",
    stars: 5,
    when: "4 years ago",
  },
  {
    name: "Dr. Saumya OAS - I",
    quote: "Many many Thanks to Dr. Abhilash Sir for making my Papa walk who was bed- ridden for one year after Second Brain Stroke with complete loss of physical mobility and mental confidence. Now he can go to the Park, to the Market himself and live his life smoothly without any help.",
    stars: 5,
    when: "3 days ago",
  },
  {
    name: "Raghab Mishra",
    quote: "My father had a lot of back pain. He could not walk and had problems sitting. Now after the massage therapy, he has completely recovered. 💯 We are very happy to have come to this place. Thankyou Dr. Abhilash Nanda Sir.",
    stars: 5,
    when: "a month ago",
  },
  {
    name: "Swetapadma Dash",
    quote: "Good physio hub by Dr Abhilash Nanda",
    stars: 5,
    when: "4 years ago",
  },
  {
    name: "Subhashree Biswal",
    quote: "Very good jaga",
    stars: 5,
    when: "a year ago",
  },
];

export interface ResiliencePanel {
  src: string;
  alt: string;
  tag: string;
  title: string;
  body: string;
}

export const RESILIENCE: {
  eyebrow: string;
  titleA: string;
  titleAccent: string;
  lede: string;
  panels: ResiliencePanel[];
} = {
  eyebrow: "Frontline roots",
  titleA: "A Journey of",
  titleAccent: "Resilience",
  lede: "Before the clinic had walls, it had a frontline.",
  panels: [
    {
      src: "/images/covid-internship.png",
      alt: "Dr. Abhilash Nanda in full PPE during his COVID-19 internship",
      tag: "Peak COVID-19",
      title: "Internship on the frontline",
      body: "In the midst of the pandemic, Dr. Abhilash Nanda undertook his internship at Sum Ultimate, Bhubaneswar — specializing in COVID-19 rehabilitation and managing complex recovery cases when it mattered most.",
    },
    {
      src: "/images/clinic-doctor.png",
      alt: "Dr. Abhilash Nanda in his well-equipped Bijayalakshmi Physiotherapy clinic",
      tag: "The clinic",
      title: "The same discipline, every patient",
      body: "That frontline discipline now lives in a well-equipped clinic of his own — the same commitment to care, carried into every session with every patient who walks in.",
    },
  ],
};

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Treatments", href: "#treatments" },
  { label: "About", href: "#about" },
  { label: "Resilience", href: "#resilience" },
  { label: "Reviews", href: "#reviews" },
  { label: "Our Videos", href: "#videos" },
  { label: "Visit", href: "#visit" },
  { label: "3D Anatomy", href: "/anatomy" },
] as const;


/** Local-search FAQ — mirrored as FAQPage structured data in app/layout.tsx. */
export const FAQS = [
  {
    q: "Which is the best physiotherapy clinic in Sonepur?",
    a: "Bijayalakshmi Physiotherapy Clinic at Patabhadi, near the RTO office in Sonepur, is rated 5.0 from 132 Google reviews. Treatment is by Dr. Abhilash Nanda, BPT, MPT (Orthopedic), Reg-PT00369.",
  },
  {
    q: "What are the clinic timings?",
    a: "Monday to Saturday: morning 8:00 AM–12:00 PM and evening 4:00–8:00 PM. Sunday: morning only, 8:00 AM–12:00 PM.",
  },
  {
    q: "How much does a physiotherapy session cost in Sonepur?",
    a: "A clinic session is ₹300. A physiotherapy home visit in Sonepur is ₹1000 per session.",
  },
  {
    q: "Do you provide physiotherapy at home in Sonepur?",
    a: "Yes. Home visits are available across Sonepur for patients who cannot travel to the clinic — call or WhatsApp +91 80932 84536 to book.",
  },
  {
    q: "What conditions do you treat?",
    a: "Back and neck pain, slip disc and sciatica, frozen shoulder, knee pain and post-knee-replacement rehabilitation, sports injuries, stroke and neurological recovery, and children's physiotherapy.",
  },
  {
    q: "How do I book an appointment?",
    a: "Call or WhatsApp +91 80932 84536, or use the booking form on this page. You will get a confirmed date and serial number, so there is no waiting-room queue.",
  },
  {
    q: "Where exactly is the clinic located?",
    a: "Sonepur, Patabhadi, near the RTO office, Sonepur, Odisha 767017 — easy to reach from anywhere in Sonepur.",
  },
];
