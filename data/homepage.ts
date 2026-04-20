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
  logo: "https://www.figma.com/api/mcp/asset/5e6f3608-1264-470e-b3da-ee4a260989fb",
  footerLogo:
    "https://www.figma.com/api/mcp/asset/064cc8ce-eb27-4d68-8bca-e2e2fbc1ce39",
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
    [
      "https://www.figma.com/api/mcp/asset/f7fe2e2d-ec31-4707-926d-02db544cbd20",
      "https://www.figma.com/api/mcp/asset/068835dd-0742-4dd8-9a39-bccaa038a348",
      "https://www.figma.com/api/mcp/asset/7e4d0467-bf0b-4ba3-9bbc-35e18fd15f9d",
      "https://www.figma.com/api/mcp/asset/c06f6d2c-0a59-4f4c-b32d-6361da48b6eb",
      "https://www.figma.com/api/mcp/asset/8c0f0512-3fcf-4ccd-86ad-47b07ce7629c",
      "https://www.figma.com/api/mcp/asset/eb3f8ad5-28b3-4fe9-be8d-015bf745f817",
      "https://www.figma.com/api/mcp/asset/50237c00-feda-4b07-8e21-fd75e1dc3255"
    ],
    [
      "https://www.figma.com/api/mcp/asset/477f4714-47e0-4c1a-8126-b51ee34fd1df",
      "https://www.figma.com/api/mcp/asset/cdb89980-95ba-4833-a995-8b257e5034bb",
      "https://www.figma.com/api/mcp/asset/249b049e-6703-4898-831d-0bf8a31146d0",
      "https://www.figma.com/api/mcp/asset/c79cfb6c-a73d-461a-8d06-664fd5b18676",
      "https://www.figma.com/api/mcp/asset/5b14741f-0d38-4743-942a-99adfaaeeb1b",
      "https://www.figma.com/api/mcp/asset/cae4fa36-62d0-4d6a-8f4a-88834a45aff9",
      "https://www.figma.com/api/mcp/asset/0c5749ef-fc1e-4659-8384-e33c925a3ada"
    ],
    [
      "https://www.figma.com/api/mcp/asset/7af78a39-9e27-4848-ab73-d6e1ab78b3d1",
      "https://www.figma.com/api/mcp/asset/f1047337-ab06-4695-9618-eee29c870300",
      "https://www.figma.com/api/mcp/asset/a6e6255a-8d72-4320-8e4b-b6eb01648f2b",
      "https://www.figma.com/api/mcp/asset/04cae93a-784c-47fa-b28c-a8c401e20420"
    ]
  ],
  testimonials: [
    {
      tone: "light",
      quote:
        "“listens to any concerns makes comments that are relevant and correct, always courteous professional and very sympathetic. An excellent neurologist”",
      name: "Mike D",
      date: "26 Nov 2025"
    },
    {
      tone: "mid",
      quote:
        "Excellent surgeon. Removed a tumor in my brain. I was very happy that he left most of my hair and I am able to cover most of the bald spots!",
      name: "Mike D",
      date: "26 Nov 2025"
    },
    {
      tone: "dark",
      quote:
        "Very professional, attentive, clear and concise explanation of my condition, treatment, and what i could expect going forward.",
      name: "Mike D",
      date: "26 Nov 2025"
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
