export const siteContent = {
  businessName: "MonstarHub",
  tagline: "Where Professional Excellence Meets Community",
  location: "Bangkok, Thailand",
  email: "info@monstarhub.com",
  
  hero: {
    title: "Your Professional Workspace in the Heart of Bangkok",
    subtitle: "A premium co-working space designed for startups and freelancers who demand excellence. Work smarter, connect deeper, and fuel your success at MonstarHub.",
    primaryCTA: "Book a Tour",
    secondaryCTA: "View Spaces",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=800&fit=crop&q=80",
  },

  services: {
    heading: "Everything You Need to Thrive",
    subheading: "Premium amenities and services tailored for modern professionals",
    items: [
      {
        title: "Dedicated Desks",
        description: "Your own workspace with premium ergonomic furniture, high-speed internet, and 24/7 access to fuel your productivity.",
        icon: "desk",
      },
      {
        title: "Private Offices",
        description: "Fully furnished private offices for teams of all sizes. Lockable, customizable, and designed for focused work.",
        icon: "office",
      },
      {
        title: "Meeting Rooms",
        description: "Professional meeting spaces equipped with AV technology, whiteboards, and video conferencing capabilities.",
        icon: "meeting",
      },
      {
        title: "High-Speed Internet",
        description: "Enterprise-grade fiber internet with backup connectivity ensures you're always online and productive.",
        icon: "wifi",
      },
      {
        title: "Fresh Canteen",
        description: "On-site canteen serving delicious meals, snacks, and beverages. Fuel your body while you fuel your business.",
        icon: "food",
      },
      {
        title: "Community Events",
        description: "Regular networking events, workshops, and skill-sharing sessions to grow your professional network.",
        icon: "community",
      },
    ],
  },

  about: {
    heading: "Built for Bangkok's Ambitious Professionals",
    subheading: "More than just a workspace",
    description: "MonstarHub is Bangkok's premier co-working destination for startups and freelancers who refuse to settle for ordinary. Since opening our doors, we've cultivated a thriving community of innovators, creators, and entrepreneurs who are shaping the future of work in Southeast Asia.",
    stats: [
      {
        value: "500+",
        label: "Active Members",
      },
      {
        value: "24/7",
        label: "Access Available",
      },
      {
        value: "15+",
        label: "Meeting Rooms",
      },
      {
        value: "100%",
        label: "Member Satisfaction",
      },
    ],
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&h=600&fit=crop&q=80",
  },

  process: {
    heading: "Your Journey to Success Starts Here",
    subheading: "Simple steps to join Bangkok's most dynamic professional community",
    steps: [
      {
        number: "01",
        title: "Book a Tour",
        description: "Schedule a personalized tour of our Bangkok facility. Explore our spaces, meet our community team, and discover the MonstarHub difference.",
      },
      {
        number: "02",
        title: "Choose Your Plan",
        description: "Select the membership that fits your needs—from hot desks to private offices. Our team will help you find the perfect solution for your workflow.",
      },
      {
        number: "03",
        title: "Get Started",
        description: "Move in immediately and start working. Enjoy instant access to all amenities, community events, and our professional support network.",
      },
      {
        number: "04",
        title: "Grow & Thrive",
        description: "Scale your workspace as you grow. Connect with fellow members, attend exclusive events, and build the business you've always envisioned.",
      },
    ],
  },

  testimonials: {
    heading: "Trusted by Bangkok's Best",
    subheading: "Hear from the professionals who call MonstarHub home",
    items: [
      {
        quote: "MonstarHub transformed how I work. The community is incredible, the space is beautiful, and having the canteen on-site saves me so much time. I've tripled my productivity since joining.",
        author: "Sarah Chen",
        role: "Founder, DesignLab Asia",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&q=80",
      },
      {
        quote: "As a startup founder, I needed more than just a desk—I needed a community. MonstarHub delivered on every level. The networking opportunities alone have been worth the membership.",
        author: "James Patel",
        role: "CEO, TechVenture Thailand",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&q=80",
      },
      {
        quote: "The private offices are perfect for our growing team. Professional, flexible, and the support from MonstarHub staff is outstanding. Best decision we made this year.",
        author: "Maria Rodriguez",
        role: "Creative Director, Pixel Studios",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&q=80",
      },
    ],
  },

  cta: {
    heading: "Ready to Elevate Your Workspace?",
    subheading: "Join hundreds of professionals who've made MonstarHub their business home",
    primaryButton: "Schedule Your Tour",
    secondaryButton: "Contact Us",
  },

  contact: {
    heading: "Get in Touch",
    subheading: "Have questions? We're here to help you find the perfect workspace solution",
    form: {
      namePlaceholder: "Your Name",
      emailPlaceholder: "Your Email",
      phonePlaceholder: "Phone Number",
      messagePlaceholder: "Tell us about your workspace needs...",
      submitButton: "Send Message",
    },
    info: {
      address: "Bangkok, Thailand",
      email: "info@monstarhub.com",
      hours: "Mon - Fri: 8:00 AM - 8:00 PM",
    },
  },

  footer: {
    description: "Bangkok's premier co-working space for startups and freelancers. Where professional excellence meets community.",
    quickLinks: [
      { label: "Services", href: "#services" },
      { label: "About Us", href: "#about" },
      { label: "Pricing", href: "#pricing" },
      { label: "Contact", href: "#contact" },
    ],
    social: [
      { platform: "LinkedIn", href: "#" },
      { platform: "Twitter", href: "#" },
      { platform: "Facebook", href: "#" },
      { platform: "Instagram", href: "#" },
    ],
    copyright: `© ${new Date().getFullYear()} MonstarHub. All rights reserved.`,
  },
} as const;

export type SiteContent = typeof siteContent;
