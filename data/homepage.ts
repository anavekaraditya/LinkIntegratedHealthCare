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
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Reviews", href: "#reviews" },
  { label: "Blog", href: "#blog" }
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
      "Advanced neuroscience and primary care, delivered with a personal approach.",
    body:
      "At Link Integrated Healthcare, patients receive highly specialized diagnostics and treatment for a wide range of neurological, neurosurgical, pain, and primary care needs. Our team combines years of clinical experience with modern technology to help prevent, treat, and relieve symptoms while guiding each patient with thoughtful, individualized care."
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
      quote: "“Attentive and compassionate care. The doctor listened to all my neurological concerns and provided a very clear, professional path forward. An excellent team.”",
      name: "Elena R.",
      date: "14 Oct 2025",
      avatar: "/avatar-1.png"
    },
    {
      tone: "mid",
      quote: "“Excellent surgical experience. Dr. Oni-Orisan was reassuring, answered all questions before my spine surgery, and the follow-up care has been exceptional.”",
      name: "John L.",
      date: "03 Nov 2025",
      avatar: "/avatar-2.png"
    },
    {
      tone: "dark",
      quote: "“Very professional, clear and concise explanation of my condition, treatment, and what I could expect going forward. Highly recommended neuroscience practice.”",
      name: "David K.",
      date: "12 Dec 2025",
      avatar: "/avatar-3.png"
    },
    {
      tone: "light",
      quote: "“The primary care team coordinated my treatment with specialists seamlessly. It is so convenient having all of my doctors sharing information under one roof.”",
      name: "Sarah M.",
      date: "08 Jan 2026",
      avatar: "/avatar-4.png"
    },
    {
      tone: "mid",
      quote: "“Dr. Goyal removed a cranial tumor. The care was compassionate, detailed, and I felt confident through every step. I'm so grateful to have my life back.”",
      name: "Elena G.",
      date: "18 Feb 2026",
      avatar: "/avatar-5.png"
    },
    {
      tone: "dark",
      quote: "“Outstanding pain management support. They didn't just prescribe medication; they worked on physical therapy and nerve blocks to address the root issue.”",
      name: "Robert T.",
      date: "04 Mar 2026",
      avatar: "/avatar-6.png"
    },
    {
      tone: "light",
      quote: "“Courteous staff, clean offices, and very short wait times. Booking appointments is simple and their portal makes it easy to message providers directly.”",
      name: "Linda S.",
      date: "12 Apr 2026",
      avatar: "/avatar-1.png"
    },
    {
      tone: "mid",
      quote: "“Highly skilled team of specialists. They took the time to discuss all treatment options and helped me make an informed decision about my back care.”",
      name: "James P.",
      date: "29 Apr 2026",
      avatar: "/avatar-3.png"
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
          image:
            "https://www.figma.com/api/mcp/asset/3f9ac0d7-c377-4a63-b17b-1fb7e44cac88"
        },
        {
          name: "Akin Oni-Orisan, MD",
          specialty: "Neurosurgery & Neurointerventional Surgery",
          image:
            "https://www.figma.com/api/mcp/asset/5f607d10-4cff-4bfa-874f-2db9ea4696af"
        },
        {
          name: "Mani Nezhad, MD",
          specialty: "General Neurology & Vascular Neurology",
          image:
            "https://www.figma.com/api/mcp/asset/a7fbbd02-2eba-4256-9b72-ad99f155bb7d"
        },
        {
          name: "Steve Rogers, PhD",
          specialty: "Neuropsychology",
          image:
            "https://www.figma.com/api/mcp/asset/86686226-2fb7-4f6a-af2b-63b9b110734b"
        }
      ]
    },
    { id: "neurology", title: "Neurology", members: [] },
    {
      id: "neurointerventional-surgery",
      title: "Neurointerventional Surgery",
      members: []
    },
    { id: "neuropsychology", title: "Neuropsychology", members: [] },
    { id: "primary-care-team", title: "Primary Care", members: [] }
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
  ] satisfies LocationItem[]
};
