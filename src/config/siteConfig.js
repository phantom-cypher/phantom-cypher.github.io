/**
 * Central Configuration for DEV CYPHER (Bright Bentum Eshun)
 * Single source of truth for canonical SEO URLs, branding, navigation, and metadata.
 */

export const siteConfig = {
  // Canonical URL configuration (GitHub Pages user site)
  siteUrl: "https://phantom-cypher.github.io",
  brandName: "DEV CYPHER",
  ownerName: "Bright Bentum Eshun",
  // Set to "/profile.jpg" once you place your photo in public/profile.jpg
  profileImage: null,
  tagline: "Exploring Technology. Building Digital Solutions.",
  headline: "Exploring Technology. Building Digital Solutions.",
  description: "Official portfolio of Bright Bentum Eshun (DEV CYPHER). ICT student at the University of Cape Coast, Ghana, focusing on Cybersecurity, Artificial Intelligence, Web Development, and Digital Solutions.",
  
  // Academic & Geographic Information
  education: {
    degree: "B.Ed Information Communication Technology (ICT)",
    institution: "University of Cape Coast",
    location: "Cape Coast, Central Region, Ghana",
    status: "Undergraduate Student",
    interests: [
      "Cybersecurity & Threat Awareness",
      "Artificial Intelligence & LLMs",
      "Full-Stack Web Development",
      "Educational Technology Solutions"
    ]
  },

  // Social & Professional Presence
  socials: {
    github: "https://github.com/phantom-cypher",
    linkedin: "https://linkedin.com/in/bright-bentum-eshun",
    email: "brightbentumeshun@gmail.com",
    contactPlaceholderNote: "Direct inquiries and GitHub collaboration are open via email and phantom-cypher."
  },

  // Navigation Links
  navLinks: [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Skills", path: "/skills" },
    { label: "Projects", path: "/projects" },
    { label: "Blog", path: "/blog" },
    { label: "Contact", path: "/contact" }
  ]
};

export default siteConfig;
