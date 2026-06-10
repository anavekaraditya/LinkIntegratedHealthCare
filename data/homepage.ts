export type ServiceItem = {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaHref: string;
  ctaLabel: string;
};

export type TeamMember = {
  name: string;
  specialty: string;
  image: string;
};

export type TeamCategory = {
  id: string;
  title: string;
  members: TeamMember[];
};

export type LocationItem = {
  id: string;
  city: string;
  address: string;
  phone: string;
  hours: string;
  directionsHref: string;
  markerLeft: string;
  markerTop: string;
};

export const navigationLinks = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Reviews", href: "/reviews" },
  { label: "Blog", href: "/blog" }
];

export const footerLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms & Conditions", href: "#" },
  { label: "Accessibility", href: "#" }
];

export const socialLinks = [
  {
    label: "LinkedIn",
    href: "#",
    icon: "https://www.figma.com/api/mcp/asset/5a73d0da-6837-4e85-9e21-94c357a3f434"
  },
  {
    label: "Facebook",
    href: "#",
    icon: "https://www.figma.com/api/mcp/asset/187e8555-a483-4728-a2b2-906cbc41975e"
  },
  {
    label: "Instagram",
    href: "#",
    icon: "https://www.figma.com/api/mcp/asset/082980db-1e9e-4362-a88b-bf97ca91730f"
  }
];

export const stats = [
  { value: "16+", label: "Providers" },
  { value: "75+", suffix: " years", label: "Combined experience" },
  { value: "6", label: "Locations" }
];

export const homePageData = {
  logo: "/logo.png",
  footerLogo: "/logo.png",
  heroMedia: "/Hero.mp4",
  hero: {
    heading:
      "Experienced providers serving patients across Ventura and Santa Barbara Counties",
    body:
      "Link Integrated Healthcare provides personalized neurology, neurosurgery, pain, movement disorder, and primary care services for patients across Santa Barbara, Northridge, Oxnard, Camarillo, and Simi Valley.",
    ctaLabel: "Request Appointment"
  },
  intro: {
    lead:
      "Your leading multispecialty medical group serving Ventura and Santa Barbara Counties.",
    body:
      "At Link Integrated Healthcare, patients of all ages receive highly specialized diagnostics and treatments for a comprehensive range of neurological, neurosurgical, pain, and primary care conditions. Our dedicated specialists combine years of clinical experience with modern technology (such as electromyography diagnostics and deep brain stimulation therapies) to treat neurologic diseases, relieve chronic symptoms, and coordinate your care pathway across Oxnard, Camarillo, Santa Barbara, Simi Valley, and Northridge."
  },
  services: [
    {
      id: "spine",
      title: "Spine",
      description:
        "Evaluation and treatment for back pain, herniated discs, spinal stenosis, and other spine-related conditions, including advanced surgical options when needed.",
      image: "/Spine.png",
      imageAlt: "Physician explaining a spine model during a consultation",
      ctaHref: "#contact",
      ctaLabel: "View More"
    },
    {
      id: "cranial",
      title: "Cranial",
      description:
        "Comprehensive cranial care for tumors, trauma, hydrocephalus, and other complex brain conditions, with treatment plans tailored to each patient's needs.",
      image: "/Cranial.png",
      imageAlt: "Clinical consultation for cranial and brain care",
      ctaHref: "#contact",
      ctaLabel: "View More"
    },
    {
      id: "movement-disorders",
      title: "Movement Disorders",
      description:
        "Specialized evaluation and treatment for Parkinson's disease, tremor, dystonia, and other movement-related neurological conditions.",
      image: "/MovementDisorders.png",
      imageAlt: "Neurology provider discussing movement disorder treatment with a patient",
      ctaHref: "#contact",
      ctaLabel: "View More"
    },
    {
      id: "pain",
      title: "Pain",
      description:
        "Personalized pain management focused on identifying root causes, improving daily function, and reducing chronic discomfort through coordinated care.",
      image: "/Pain.png",
      imageAlt: "Pain care consultation between provider and patient",
      ctaHref: "#contact",
      ctaLabel: "View More"
    },
    {
      id: "neurology",
      title: "Neurology",
      description:
        "Advanced neurological care for headaches, seizures, neuropathy, stroke recovery, memory changes, and other nervous system conditions.",
      image: "/Neurology.png",
      imageAlt: "Neurology visit with provider and patient in exam room",
      ctaHref: "#contact",
      ctaLabel: "View More"
    },
    {
      id: "primary-care",
      title: "Primary Care",
      description:
        "Accessible primary care that supports prevention, wellness, chronic disease management, and long-term coordination across your full care journey.",
      image: "/PrimaryCare.png",
      imageAlt: "Primary care provider meeting with a patient",
      ctaHref: "#contact",
      ctaLabel: "View More"
    }
  ] satisfies ServiceItem[],
  insuranceLogos: [
    "/anthem.png",
    "/kaiser.png",
    "/medicare.png",
    "/veterans.png",
    "/western-growers.png",
    "/regal.jpg",
    "/tricare.png",
    "/multiplan.png",
    "/coventry.png",
    "/healthnet.png",
    "/seaview.png",
    "/healthsmart.png",
    "/medical.png",
    "/cigna.png",
    "/aetna.png",
    "/unitedhealthcare.jpg",
    "/bluecross-blueshield.jpg"
  ],
  testimonials: [
    {
      tone: "light",
      quote: "“I chose Dr. Oni-Orisan after consultations with two different neurosurgeons. Dr. Oni was calm, listened, and gave his opinion regarding my broken vertebrae, slippage, and degenerate discs. I was becoming crippled from pain down my right leg for years! He was not pushy about surgery... I am now two weeks post-op, and I have full function of my right leg after many years of serious pain! Beyond grateful to this skilled surgeon.”",
      name: "Sabrina L.",
      date: "02 Nov 2022",
      avatar: "/avatar-1.png"
    },
    {
      tone: "mid",
      quote: "“Dr. Nezhad is so kind, compassionate, and extremely patient in my care process. He truly advocates for me when I have severe flare-ups that require hospital admissions. He assists the hospitalist in managing my pain and care plan. Thank you, Dr. Nezhad.”",
      name: "John P.",
      date: "22 Dec 2021",
      avatar: "/avatar-3.png"
    },
    {
      tone: "dark",
      quote: "“Dr. Oni-Orisan is my miracle worker. God sent him to me to make sure I’d be all right, and I am. Thank you.”",
      name: "Linda T.",
      date: "23 Mar 2022",
      avatar: "/avatar-5.png"
    },
    {
      tone: "light",
      quote: "“First visit to get to know Dr. Nezhad. He recommended a different regimen for Myasthenia gravis which precludes IVIG infusions and relies on taking Mestinon instead. So far, the change is working in that I have not had any adverse symptoms or recurrence of MG.”",
      name: "Donald W.",
      date: "28 Dec 2021",
      avatar: "/avatar-6.png"
    },
    {
      tone: "mid",
      quote: "“Dr. Nezhad was very good explaining my health situation in a way that I could understand. He came to my room in the hospital everyday to check on my progress.”",
      name: "Mike H.",
      date: "22 Dec 2021",
      avatar: "/avatar-4.png"
    },
    {
      tone: "dark",
      quote: "“The doctor listened to me and took his time. A great exam and experience. He also answered questions.”",
      name: "Gary R.",
      date: "25 Aug 2022",
      avatar: "/avatar-2.png"
    }
  ],
  reviewAvatar:
    "https://www.figma.com/api/mcp/asset/a68fad9b-ba85-4c27-ad21-40847b139fc1",
  teamCategories: [
    {
      id: "neurosurgery",
      title: "Neurosurgery",
      members: [
        {
          name: "Amit Goyal, MD",
          specialty: "Neurosurgery",
          image: "https://sa1s3optim.patientpop.com/filters:format(webp)/assets/production/practices/32cc0e7c17ac455083a79774723e662df2414074/images/2767322.jpg"
        },
        {
          name: "Akin Oni-Orisan, MD",
          specialty: "Neurosurgery & Neurointerventional Surgery",
          image: "https://sa1s3optim.patientpop.com/filters:format(webp)/assets/production/practices/32cc0e7c17ac455083a79774723e662df2414074/images/2767333.jpg"
        },
        {
          name: "Brittni Mack, PA-C",
          specialty: "Neurosurgery",
          image: "https://sa1s3optim.patientpop.com/filters:format(webp)/assets/production/practices/32cc0e7c17ac455083a79774723e662df2414074/images/2767329.jpg"
        },
        {
          name: "Akshay Gupte, MD",
          specialty: "Neurosurgery",
          image: "https://sa1s3optim.patientpop.com/filters:format(webp)/assets/production/practices/32cc0e7c17ac455083a79774723e662df2414074/images/2833152.jpg"
        }
      ]
    },
    {
      id: "neurology",
      title: "Neurology",
      members: [
        {
          name: "Mani Nezhad, MD",
          specialty: "General Neurology & Vascular Neurology",
          image: "https://sa1s3optim.patientpop.com/filters:format(webp)/assets/production/practices/32cc0e7c17ac455083a79774723e662df2414074/images/2767331.jpg"
        },
        {
          name: "Melissa Burney, PA-C",
          specialty: "Neurology",
          image: "https://sa1s3optim.patientpop.com/filters:format(webp)/assets/production/practices/32cc0e7c17ac455083a79774723e662df2414074/images/2767320.jpg"
        },
        {
          name: "Bradley C Hiner, MD",
          specialty: "Movement Disorders Neurology",
          image: "https://sa1s3optim.patientpop.com/filters:format(webp)/assets/production/practices/32cc0e7c17ac455083a79774723e662df2414074/images/2767324.jpg"
        },
        {
          name: "Erika Lan, MD",
          specialty: "Headache/Pain Neurology",
          image: "https://sa1s3optim.patientpop.com/filters:format(webp)/assets/production/practices/32cc0e7c17ac455083a79774723e662df2414074/images/2767337.jpg"
        },
        {
          name: "Jonathan Marehbian, MD",
          specialty: "Neurology",
          image: "https://sa1s3optim.patientpop.com/filters:format(webp)/assets/production/practices/32cc0e7c17ac455083a79774723e662df2414074/images/2769416.jpg"
        },
        {
          name: "Omair Sheikh, MD",
          specialty: "General Neurology & Epilepsy Specialist",
          image: "https://sa1s3optim.patientpop.com/filters:format(webp)/assets/production/practices/32cc0e7c17ac455083a79774723e662df2414074/images/2434772.jpg"
        }
      ]
    },
    {
      id: "neurointerventional-surgery",
      title: "Neurointerventional Surgery",
      members: [
        {
          name: "Brian Behdad Miremadi, MD",
          specialty: "Vascular Neurology & Neurointerventional Surgery",
          image: "https://sa1s3optim.patientpop.com/filters:format(webp)/assets/production/practices/32cc0e7c17ac455083a79774723e662df2414074/images/2769414.jpg"
        },
        {
          name: "Akin Oni-Orisan, MD",
          specialty: "Neurosurgery & Neurointerventional Surgery",
          image: "https://sa1s3optim.patientpop.com/filters:format(webp)/assets/production/practices/32cc0e7c17ac455083a79774723e662df2414074/images/2767333.jpg"
        },
        {
          name: "Robert Taylor, MD",
          specialty: "Vascular Neurology & Neurointerventional Surgery",
          image: "https://sa1s3optim.patientpop.com/filters:format(webp)/assets/production/practices/32cc0e7c17ac455083a79774723e662df2414074/images/2434758.jpg"
        }
      ]
    },
    {
      id: "neuropsychology",
      title: "Neuropsychology",
      members: [
        {
          name: "Steve Rogers, PhD",
          specialty: "Neuropsychology",
          image: "https://sa1s3optim.patientpop.com/filters:format(webp)/assets/production/practices/32cc0e7c17ac455083a79774723e662df2414074/images/2767327.jpg"
        }
      ]
    },
    {
      id: "primary-care-team",
      title: "Primary Care",
      members: [
        {
          name: "Christopher Brana, MD",
          specialty: "Primary Care / Family Medicine",
          image: "https://sa1s3optim.patientpop.com/filters:format(webp)/assets/production/practices/32cc0e7c17ac455083a79774723e662df2414074/images/2822293.jpg"
        },
        {
          name: "Michelle Fishman, PA-C",
          specialty: "Primary Care / Physician Assistant",
          image: "https://sa1s3optim.patientpop.com/filters:format(webp)/assets/production/practices/32cc0e7c17ac455083a79774723e662df2414074/images/2822295.jpg"
        },
        {
          name: "Tessa Shuler, FNP-C",
          specialty: "Primary Care / Family Nurse Practitioner",
          image: "https://sa1s3optim.patientpop.com/filters:format(webp)/assets/production/practices/32cc0e7c17ac455083a79774723e662df2414074/images/2822297.jpg"
        }
      ]
    }
  ] satisfies TeamCategory[],
  countyMap: {
    background:
      "https://www.figma.com/api/mcp/asset/960f96f0-2c20-4fa1-b679-c808c418028f",
    locationPin:
      "https://www.figma.com/api/mcp/asset/bde72a04-cfe2-4f62-9e25-d2903eaab4f9",
    directionsIcon: "/directions-arrow.svg"
  },
  locations: [
    {
      id: "santa-barbara",
      city: "Santa Barbara",
      address: "2323 De La Vina Street, Suite 205 Santa Barbara, CA 93105",
      phone: "805-983-0425",
      hours: "Mon- Fri 9:00AM - 5:00PM",
      directionsHref:
        "https://www.google.com/maps/search/?api=1&query=2323+De+La+Vina+Street+Suite+205+Santa+Barbara+CA+93105",
      markerLeft: "55.5%",
      markerTop: "8.5%"
    },
    {
      id: "oxnard",
      city: "Oxnard",
      address: "Oxnard location details coming soon. Call the office for scheduling assistance.",
      phone: "805-983-0425",
      hours: "Mon- Fri 9:00AM - 5:00PM",
      directionsHref:
        "https://www.google.com/maps/search/?api=1&query=Oxnard+CA",
      markerLeft: "69.2%",
      markerTop: "21.5%"
    },
    {
      id: "northridge",
      city: "Northridge",
      address:
        "Northridge location details coming soon. Please contact the practice for exact address information.",
      phone: "805-983-0425",
      hours: "Mon- Fri 9:00AM - 5:00PM",
      directionsHref:
        "https://www.google.com/maps/search/?api=1&query=Northridge+CA",
      markerLeft: "76.8%",
      markerTop: "12.5%"
    },
    {
      id: "simi-valley",
      city: "Simi Valley",
      address:
        "Simi Valley location details coming soon. Please contact the practice for exact address information.",
      phone: "805-983-0425",
      hours: "Mon- Fri 9:00AM - 5:00PM",
      directionsHref:
        "https://www.google.com/maps/search/?api=1&query=Simi+Valley+CA",
      markerLeft: "73.4%",
      markerTop: "24.5%"
    },
    {
      id: "camarillo",
      city: "Camarillo (Opening Spring 2026)",
      address:
        "Camarillo is opening soon. Contact the office for waitlist and launch updates.",
      phone: "805-983-0425",
      hours: "Call for opening updates",
      directionsHref:
        "https://www.google.com/maps/search/?api=1&query=Camarillo+CA",
      markerLeft: "71.2%",
      markerTop: "19.5%"
    }
  ] satisfies LocationItem[],
  blogPosts: [
    {
      id: "deep-brain-stimulation",
      title: "Understanding the Science Behind Deep Brain Stimulation",
      excerpt: "Deep Brain Stimulation (DBS) is a revolutionary neurosurgical procedure that acts like a pacemaker for the brain. Learn how it can alleviate severe movement disorder symptoms.",
      category: "Neurology",
      date: "May 15, 2026",
      readTime: "6 min read"
    },
    {
      id: "primary-care-long-term",
      title: "How Primary Care Affects Your Long-Term Health",
      excerpt: "Your primary care provider is your health advocate. Discover why routine checkups, prevention, and coordinated care are vital for longevity and neuro-health.",
      category: "Primary Care",
      date: "Apr 28, 2026",
      readTime: "5 min read"
    },
    {
      id: "carpal-tunnel-syndrome",
      title: "Can Carpal Tunnel Syndrome Go Away?",
      excerpt: "Carpal tunnel syndrome affects millions. Discover the early warning signs, on-site EMG diagnostics, and non-surgical vs. surgical treatment options.",
      category: "Pain Care",
      date: "Mar 12, 2026",
      readTime: "4 min read"
    },
    {
      id: "back-pain-neurosurgeon",
      title: "Tired of Back Pain? 5 Signs It’s Time to See a Neurosurgeon",
      excerpt: "When should chronic back or leg pain lead to a clinical specialist consultation? Learn about spine compression symptoms and minimally invasive treatments.",
      category: "Spine Care",
      date: "Feb 20, 2026",
      readTime: "5 min read"
    },
    {
      id: "neurology-sleep-link",
      title: "The Link Between Neurological Disorders and Sleep",
      excerpt: "Are you getting enough rest? Neurological diseases and sleep patterns are deeply connected. Understand how sleep hygiene supports cognitive and neurological function.",
      category: "Neurology",
      date: "Jan 08, 2026",
      readTime: "6 min read"
    },
    {
      id: "early-multiple-sclerosis-signs",
      title: "Don’t Ignore These 5 Early Warning Signs of Multiple Sclerosis",
      excerpt: "Early detection of MS can significantly alter your care journey. Know what key symptoms like numbness, fatigue, and balance issues reveal about your nervous system.",
      category: "Neurology",
      date: "Dec 14, 2025",
      readTime: "5 min read"
    }
  ]
};
