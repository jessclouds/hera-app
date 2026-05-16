export type RoutePath = "/" | "/product" | "/team";

export type ButtonVariant = "primary" | "secondary" | "ghost";

export type DemoFlowId = "mood" | "screening" | "community" | "mentor" | "nearby";

export const siteContent = {
  seo: {
    title: "Hera — Postpartum Support Platform",
    description:
      "Hera helps mothers navigate postpartum wellbeing through emotional check-ins, peer support, mentor matching, and real-world care pathways.",
  },
  brand: {
    name: "Hera",
    logo: "/brand/hera-logo-transparent.png",
    preferredLogo: "/brand/hera-logo-transparent.png",
    icon: "/brand/hera-icon.png",
    email: "heraformothers@gmail.com",
  },
  nav: [
    { label: "Home", path: "/" },
    { label: "Product", path: "/product" },
    { label: "Team", path: "/team" },
  ] satisfies Array<{ label: string; path: RoutePath }>,
  home: {
    hero: {
      eyebrow: "Hera for mothers",
      headline: "Your postpartum companion, right in your pocket.",
      headlineParts: ["Your postpartum companion,", "right in your pocket."],
      subheadline:
        "Hera supports mothers through gentle emotional check-ins, safe community support, mentor matching, and real-world care pathways.",
      primaryCta: { label: "View App Demo", path: "/product" as RoutePath },
      secondaryCta: { label: "Partner With Us", href: "#partner" },
    },
    nusBox: {
      text: "Brought to you by an interdisciplinary team from NUS Medicine and NUS Computing.",
      logos: [
        { label: "NUS Medicine", src: "/logos/nus-medicine.png" },
        { label: "NUS Computing", src: "/logos/nus-computing.png" },
      ],
    },
    readMore: {
      title: "Read up more about Hera",
      subtitle: "Explore Hera’s recognition and early journey.",
      articles: [
        {
          label: "NUS Medicine",
          title: "NUS Medicine feature",
          href: "https://medicine.nus.edu.sg/news/team-of-nus-medicine-and-computer-science-students-emerged-as-1st-place-winner-at-codechella-tour-singapore/",
        },
        {
          label: "NUS Computing",
          title: "NUS Computing feature",
          href: "https://www.comp.nus.edu.sg/news/nus-students-shine-at-codechella-singapore-2025/",
        },
        {
          label: "National University of Singapore",
          title: "NUS official LinkedIn feature",
          href: "https://www.linkedin.com/posts/national-university-of-singapore_nusexcellence-teamnus-activity-7409043442011582465-OKrr/",
        },
      ],
    },
    demoPreview: {
      title: "See Hera in action",
      cards: [
        {
          id: "mood",
          title: "Care check-ins",
          text: "Private reflections help mothers notice how they are feeling.",
        },
        {
          id: "community",
          title: "Soft Room community",
          text: "Anonymous support spaces make honest sharing feel gentler.",
        },
        {
          id: "mentor",
          title: "Mentor matching",
          text: "Mothers can discover experienced supporters for the season they are in.",
        },
        {
          id: "nearby",
          title: "Nearby support",
          text: "Local circles and activities bring support into real life.",
        },
      ] satisfies Array<{ id: DemoFlowId; title: string; text: string }>,
    },
    partnership: {
      title: "Partner with Hera",
      text:
        "We are exploring pilots with clinics, hospitals, maternal wellbeing organisations, and community partners who want to support mothers through the transition into motherhood.",
      primaryCta: { label: "Start a pilot conversation", href: "mailto:heraformothers@gmail.com" },
      secondaryCta: { label: "View product demo", path: "/product" as RoutePath },
    },
  },
  product: {
    eyebrow: "Product",
    title: "See how Hera supports mothers day to day.",
    intro:
      "From private check-ins to community and real-world support, Hera is designed to feel gentle, usable, and emotionally safe.",
    prototype: {
      title: "Live Hera app demo",
      src: "/prototype/index.html",
    },
  },
  demo: {
    title: "Product flows",
    intro: "A quick look at the core support moments inside Hera.",
    flows: [
      {
        id: "mood",
        title: "Mood check-in",
        shortTitle: "Check-in",
        value: "Log how you feel and receive gentle next-step support.",
        videoSrc: "/demo/mood-checkin.mp4",
      },
      {
        id: "screening",
        title: "EPDS-style wellbeing screening",
        shortTitle: "Screening",
        value:
          "EPDS is a short postnatal depression screening questionnaire. Hera uses an EPDS-style flow for private reflection and supportive, non-diagnostic next steps.",
        videoSrc: "/demo/epds-screening.mp4",
      },
      {
        id: "community",
        title: "Soft Room community",
        shortTitle: "Soft Room",
        value: "Share anonymously and receive support from mothers who understand.",
        videoSrc: "/demo/community-support.mp4",
      },
      {
        id: "mentor",
        title: "Mentor matching",
        shortTitle: "Mentors",
        value: "Connect with experienced mothers for empathy and companionship.",
        videoSrc: "/demo/mentor-matching.mp4",
      },
      {
        id: "nearby",
        title: "Nearby support",
        shortTitle: "Nearby",
        value: "Discover walks, circles, and baby-friendly activities nearby.",
        videoSrc: "/demo/nearby-support.mp4",
      },
    ] satisfies Array<{
      id: DemoFlowId;
      title: string;
      shortTitle: string;
      value: string;
      videoSrc: string;
    }>,
  },
  team: {
    eyebrow: "Team",
    name: "Meet Our Team",
    description:
      "An interdisciplinary team from NUS Computing and NUS Medicine building Hera with care, safety, and real-world maternal wellbeing needs in mind.",
    members: [
      {
        name: "Jessica Chen",
        affiliation: "NUS Computing",
        faculty: "Computing",
        role: "Product development, software coordination, partner outreach",
        photo: "/team/jessica-chen.jpg",
      },
      {
        name: "Zhang Jingze",
        affiliation: "NUS Computing",
        faculty: "Computing",
        role: "Software development, technical implementation, partner outreach",
        photo: "/team/zhang-jingze.jpg",
      },
      {
        name: "Andrew Tay",
        affiliation: "NUS Medicine",
        faculty: "Medicine",
        role: "Medical validation, pilot design, healthcare engagement",
        photo: "/team/andrew-tay.jpg",
      },
      {
        name: "Joshua Siew",
        affiliation: "NUS Medicine",
        faculty: "Medicine",
        role: "Medical validation, pilot design, healthcare engagement",
        photo: "/team/joshua-siew.jpg",
      },
      {
        name: "Pranav Rao",
        affiliation: "NUS Medicine",
        faculty: "Medicine",
        role: "Medical validation, pilot design, healthcare engagement",
        photo: "/team/pranav-rao.jpg",
      },
    ],
  },
  footer: {
    tagline: "Warm support for the perinatal and postpartum journey.",
    links: [
      { label: "Home", path: "/" },
      { label: "Product", path: "/product" },
      { label: "Team", path: "/team" },
    ] satisfies Array<{ label: string; path: RoutePath }>,
  },
};
