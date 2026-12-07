/**
 * The Open Theory - Brand Data & Configuration
 * 
 * Instructions for editing:
 * 1. To change contact details, edit the BRAND_CONFIG object below.
 * 2. To connect the contact form to Formspree, paste your Formspree ID or URL in FORMSPREE_ENDPOINT.
 * 3. To update WhatsApp phone number, edit whatsappNumber in BRAND_CONFIG.
 * 4. To adjust membership pricing or features, modify the MEMBERSHIP_PLANS array.
 */

export const BRAND_CONFIG = {
  name: "The Open Theory",
  logo: "/assets/aistudio/Screenshot_2026-11-02_185428_729a93d2.png",
  tagline: "work. Create. Grow.",
  taglineSeparated: ["work.", "Create.", "Grow."],
  description: "A thoughtfully designed workspace for people who think differently, create boldly and grow together.",
  
  // Contact details
  email: "Theopentheory1@gmail.com",
  phone: "+91 7610850709",
  phoneDisplay: "7610850709",
  address: "5th floor, fortune80, university road, near navratan complex, Ayad, Pahada, Udaipur (Rajasthan)",
  city: "Udaipur, Rajasthan",
  instagram: "theopentheory.in",
  instagramUrl: "https://www.instagram.com/theopentheory.in/",
  hours: "Monday – Saturday: 8:00 AM – 9:00 PM | Weekend & 24/7 Access for Dedicated & Private Office Members",
  
  // WhatsApp Configuration (Digits with country code 91 for India)
  whatsappNumber: "917610850709",
  whatsappDefaultMessage: "Hello The Open Theory! I would like to know more about your co-working spaces and membership plans.",
  
  // Form Backend / Google Sheets Webhook
  // Google Apps Script Web App Endpoint
  formspreeEndpoint: "https://script.google.com/macros/s/AKfycbyunVZ1YW4itPqiF3exINmUmEK1jgoodrMN44U8touCbAR1szAZu65z_PGSWB5EH6BHuQ/exec",
  
  // Brand Color Palette tokens
  colors: {
    navy: "#172A45",
    oak: "#B28B61",
    black: "#171717",
    white: "#FFFFFF",
    oakLight: "#F7F3EE",
  }
};

export const IMAGES = {
  hero: "/src/assets/images/hero_coworking_space_1793873962972.jpg",
  privateOffice: "/src/assets/images/space_private_office_1793873963882.jpg",
  loungeCafe: "/src/assets/images/space_lounge_cafe_1793873965049.jpg",
  openDesk: "/src/assets/images/space_hot_desk_area_1793873966421.jpg",
  eventSpace: "/src/assets/images/space_event_creative_1793873965929.jpg",
};

export interface SpaceItem {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  image: string;
  capacity: string;
  idealFor: string;
  keyFeatures: string[];
  pricingPlaceholder: string;
  details: string;
}

export const SPACES_DATA: SpaceItem[] = [
  {
    id: "private-offices",
    name: "Private Offices",
    category: "Dedicated Suite",
    tagline: "Uninterrupted focus for teams and executives",
    description: "Fully furnished, acoustically isolated private suites featuring natural oak furniture, fluted glass privacy partitions, and executive ergonomic seating.",
    image: IMAGES.privateOffice,
    capacity: "1 to 20 persons",
    idealFor: "Growing startups, boutique agencies, executive teams & legal/consulting firms",
    keyFeatures: [
      "24/7 biometric keyless suite access",
      "Custom solid oak executive desks & Herman Miller chairs",
      "Enterprise private VLAN & dedicated fiber network",
      "Complimentary monthly meeting room credits (up to 20 hrs)",
      "Daily janitorial & mail handling services"
    ],
    pricingPlaceholder: "Contact for Pricing",
    details: "Configurable suites with custom wall layouts, internal phone booths, and private meeting nooks tailored to your brand's presence."
  },
  {
    id: "dedicated-desks",
    name: "Dedicated Desks",
    category: "Personal Workstation",
    tagline: "Your permanent personal base within a vibrant floor",
    description: "A reserved, ergonomic oak desk that remains strictly yours, surrounded by like-minded creators and thinkers in a light-drenched architectural space.",
    image: IMAGES.openDesk,
    capacity: "Individual member",
    idealFor: "Independent software engineers, creative directors, writers & remote specialists",
    keyFeatures: [
      "Permanent assigned oak workstation with lockable storage pedestal",
      "Ergonomic mesh task chair & dual-monitor power hub",
      "24/7 building and floor access",
      "Professional business address & package receiving",
      "8 hours monthly conference room credits"
    ],
    pricingPlaceholder: "Contact for Pricing",
    details: "Leave your second monitor, books, and keyboard right where you left them, knowing your space is secure and ready every morning."
  },
  {
    id: "hot-desks",
    name: "Hot Desks",
    category: "Flexible Access",
    tagline: "Fluid, high-energy seating wherever inspiration strikes",
    description: "Drop in, choose any available oak communal table, high bench, or quiet window nook, plug in, and get straight to focused creative output.",
    image: IMAGES.hero,
    capacity: "Individual flexible",
    idealFor: "Hybrid workers, digital nomads, freelancers & mobile professionals",
    keyFeatures: [
      "Access to all common shared oak desk zones & lounges",
      "High-speed 1 Gbps redundant fiber Wi-Fi",
      "Unlimited artisan barista espresso & specialty tea bar",
      "Walk-in acoustic phone booths for private calls",
      "Normal business hours access (7 AM – 9 PM)"
    ],
    pricingPlaceholder: "Contact for Pricing",
    details: "Designed with ample desktop power outlets, soft ambient natural lighting, and sound-absorbing acoustic ceiling baffles."
  },
  {
    id: "meeting-rooms",
    name: "Meeting Rooms",
    category: "Conference Suites",
    tagline: "Sleek boardrooms designed for high-stakes presentations",
    description: "State-of-the-art conference suites equipped with 4K interactive presentation screens, omni-directional microphones, and acoustic privacy panelling.",
    image: IMAGES.privateOffice,
    capacity: "4 to 16 seats",
    idealFor: "Client pitches, quarterly planning, investor presentations & team workshops",
    keyFeatures: [
      "4K Ultra-HD wireless presentation displays",
      "Acoustic felt baffling for crystal-clear Zoom & Meet calls",
      "In-room dry-erase frosted glass boards",
      "Beverage catering and specialty espresso service on demand",
      "Seamless digital tablet room booking display"
    ],
    pricingPlaceholder: "Contact for Pricing",
    details: "Impress clients from the moment they step off the elevator with our minimalist, hospitality-driven boardroom environments."
  },
  {
    id: "collaborative-lounges",
    name: "Collaborative Lounges",
    category: "Hospitality & Social",
    tagline: "Bespoke social zones where spontaneous ideas spark",
    description: "Soothing natural wood banquettes, velvet armchairs, warm indirect cove lighting, and an in-house barista counter engineered for casual brainstorming.",
    image: IMAGES.loungeCafe,
    capacity: "Open communal space",
    idealFor: "Casual 1-on-1s, afternoon reading, coffee chats & impromptu catch-ups",
    keyFeatures: [
      "Artisan pour-over & espresso bar with rotating single-origin roasts",
      "Acoustically tuned background playlist at conversational volume",
      "Extensive design, architecture, and philosophy library collection",
      "Plentiful concealed floor and sofa power outlets",
      "Filtered sparkling and still hydration stations"
    ],
    pricingPlaceholder: "Included for All Members",
    details: "The social heart of The Open Theory, bridging morning coffee rituals with productive afternoon collaborative sessions."
  },
  {
    id: "event-spaces",
    name: "Creative & Event Spaces",
    category: "Forum & Amphitheater",
    tagline: "An architectural forum for workshops, panels, and launches",
    description: "A tiered amphitheater and flexible open forum with tiered oak seating, professional audio/visual mixing, and theater-grade presentation screens.",
    image: IMAGES.eventSpace,
    capacity: "Up to 120 guests",
    idealFor: "Product launches, tech meetups, design salons, masterclasses & evening receptions",
    keyFeatures: [
      "Tiered solid oak amphitheater with integrated seating cushions",
      "Professional wireless lapel & handheld microphone system",
      "Ultra-wide 200\" presentation display wall",
      "Dedicated pre-function reception foyer & catering staging zone",
      "On-site AV technician and event host assistance"
    ],
    pricingPlaceholder: "Contact for Pricing",
    details: "Available on evenings and weekends with custom bar service, sound engineering, and dedicated event management."
  }
];

export interface MembershipPlan {
  id: string;
  name: string;
  tagline: string;
  idealFor: string;
  pricingPlaceholder: string;
  period: string;
  description: string;
  popular?: boolean;
  features: string[];
  access: string;
  meetingCredits: string;
  guestPolicy: string;
}

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: "hot-desk",
    name: "Hot Desk",
    tagline: "Flexible workspace access",
    idealFor: "Solopreneurs, hybrid professionals & mobile consultants",
    pricingPlaceholder: "Contact for Pricing",
    period: "Monthly flexible term",
    description: "Freedom to work across any open workstation, high-top bar, or collaborative lounge within our inspiring spaces.",
    features: [
      "Access to all common open workspaces & lounges",
      "High-speed 1 Gbps redundant fiber internet",
      "Unlimited specialty coffee, espresso & botanical teas",
      "Access to private acoustic phone booths",
      "Member-only rates for meeting room bookings",
      "Access to weekly community events & morning breakfasts",
      "Access during standard hours (Monday – Friday, 7 AM – 9 PM)"
    ],
    access: "Mon – Fri (7 AM – 9 PM)",
    meetingCredits: "Pay-as-you-go with 20% member discount",
    guestPolicy: "1 guest per day for up to 2 hours in lounges"
  },
  {
    id: "dedicated-desk",
    name: "Dedicated Desk",
    tagline: "Your own designated workspace",
    idealFor: "Established creators, engineers & dedicated remote workers",
    pricingPlaceholder: "Contact for Pricing",
    period: "Monthly or quarterly term",
    popular: true,
    description: "A permanent, custom solid oak desk assigned exclusively to you with secure storage and 24/7 keyless building access.",
    features: [
      "Permanent assigned oak workstation with lockable storage",
      "Ergonomic high-back task seating & dual power hubs",
      "24/7 unrestricted building & floor access",
      "Registered professional business address & mail receipt",
      "8 hours monthly conference room credits included",
      "200 black & white / 50 color enterprise prints per month",
      "Complimentary locker & monitor storage",
      "Full access to community networking, masterclasses & social hours"
    ],
    access: "24/7 Unrestricted Keyless Access",
    meetingCredits: "8 Hours / month included",
    guestPolicy: "Up to 2 guests simultaneously in meeting suites"
  },
  {
    id: "private-office",
    name: "Private Office",
    tagline: "A private professional workspace",
    idealFor: "Growing teams, venture studios, consultancies & agencies (1–20+)",
    pricingPlaceholder: "Contact for Pricing",
    period: "Flexible 3, 6, or 12 month terms",
    description: "Enclosed, acoustically treated office suites designed with fluted glass, custom oak furnishings, and private executive meeting nooks.",
    features: [
      "Fully lockable, private architectural office suite",
      "Solid oak executive desks, task chairs & soft seating nooks",
      "24/7 secure access with bespoke digital key cards",
      "Private secured VLAN, enterprise firewall & high-speed Wi-Fi",
      "20 hours monthly conference room credits included",
      "Prominent company logo display at floor directory",
      "Daily bespoke cleaning, trash removal & mail distribution",
      "Personalized reception concierge service for visiting guests"
    ],
    access: "24/7 Unrestricted Keyless Access",
    meetingCredits: "20 Hours / month included",
    guestPolicy: "Unlimited client visits with concierge check-in"
  }
];

export const AMENITIES_LIST = [
  {
    title: "High-Speed Wi-Fi",
    description: "Enterprise-grade symmetrical 1 Gbps redundant fiber with private secure VLANs and uninterrupted roaming.",
    icon: "Wifi"
  },
  {
    title: "Ergonomic Seating",
    description: "Herman Miller & custom upholstered executive seating calibrated for all-day spine support and comfort.",
    icon: "Armchair"
  },
  {
    title: "Meeting Facilities",
    description: "Acoustically insulated conference suites with 4K wireless displays and smart videoconferencing bars.",
    icon: "Video"
  },
  {
    title: "100% Power Backup",
    description: "Uninterrupted dual-circuit power grids with auxiliary generator backup ensuring zero downtime.",
    icon: "Zap"
  },
  {
    title: "Enterprise Printing",
    description: "Secure badge-release cloud printing, scanning, and shredding stations on every floor.",
    icon: "Printer"
  },
  {
    title: "Artisan Refreshments",
    description: "Locally roasted single-origin espresso, cold brew on tap, organic herbal teas, and filtered fruit infusions.",
    icon: "Coffee"
  },
  {
    title: "Climate Control",
    description: "Medical-grade HEPA air filtration and multi-zone climate regulation maintaining an optimal 70°F.",
    icon: "Wind"
  },
  {
    title: "Soundproof Phone Booths",
    description: "Dedicated acoustic cedar and felt single-person pods for confidential client and investor calls.",
    icon: "PhoneCall"
  }
];

export const FAQS = [
  {
    question: "What are the operating hours at The Open Theory?",
    answer: "Our hospitality team and concierge are on-site Monday through Friday from 7:00 AM to 9:00 PM. Dedicated Desk and Private Office members enjoy 24/7 keyless access 365 days a year via our secure digital access card."
  },
  {
    question: "Can I try out the space before committing to a membership?",
    answer: "Yes, absolutely! We encourage you to book a private tour where one of our community managers will walk you through the space, introduce you to the team, and offer you a complimentary day pass to experience our work culture firsthand."
  },
  {
    question: "What is your guest policy for visiting clients and collaborators?",
    answer: "All members are welcome to invite guests for meetings. Hot desk members can host guests in the collaborative lounges for up to 2 hours. For conference rooms, your guests are welcome for the full duration of your booked reservation. Our front desk concierge greets your guests upon arrival."
  },
  {
    question: "How does internet security and networking work?",
    answer: "We provide high-speed enterprise symmetrical 1 Gbps fiber. Private Office members receive dedicated private VLANs, isolated subnets, and custom SSID configurations to meet enterprise security and compliance standards."
  },
  {
    question: "What are the lease and contract commitments?",
    answer: "We believe in flexibility. Hot Desk memberships are available on month-to-month terms with no long-term lock-in. Dedicated Desks offer monthly or quarterly flexibility, while Private Offices typically feature 3, 6, or 12-month agreements with flexible expansion options as your team grows."
  },
  {
    question: "Are meeting room credits included with memberships?",
    answer: "Yes. Dedicated Desk members receive 8 hours of conference room credits per month, and Private Office members receive 20 hours per month. Additional hours can easily be booked on-demand at discounted member rates."
  },
  {
    question: "Is mail and package handling provided?",
    answer: "Yes, Dedicated Desk and Private Office memberships include a prestigious commercial business address at Fortune 80, University Road, Udaipur, daily mail receiving, and secure package notification."
  }
];

export const TESTIMONIALS = [
  {
    quote: "The Open Theory completely transformed how our design studio operates. The oak surfaces, natural daylight, and intentional quiet zones give us the space to focus that traditional corporate offices simply couldn't.",
    author: "Elena Rostova",
    role: "Founding Partner",
    company: "Studio Form & Space",
    space: "Private Office Member"
  },
  {
    quote: "As an independent software architect, finding a space that balances aesthetic tranquility with zero-lag gigabit connectivity was rare until I joined here. The coffee is world-class, too.",
    author: "Julian Chen",
    role: "Lead Systems Architect",
    company: "Distributed Labs",
    space: "Dedicated Desk Member"
  },
  {
    quote: "The community here is genuinely thoughtful. It's not the noisy, forced networking of typical co-working chains, but authentic conversations with founders and creators over morning espresso.",
    author: "Marcus Vance",
    role: "Managing Director",
    company: "Oasis Capital",
    space: "Private Suite Member"
  }
];
