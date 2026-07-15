export interface Module {
  id: number;
  number: string;
  title: string;
  description: string;
  duration: string;
  lessons: string[];
  type: 'Live' | 'Recorded' | 'Downloadable' | 'Bonus' | 'Hybrid';
}

export interface Problem {
  id: number;
  emoji: string;
  title: string;
  description: string;
}

export interface Transformation {
  id: number;
  before: string;
  after: string;
}

export interface Benefit {
  id: number;
  title: string;
  description: string;
}

export interface OfferItem {
  name: string;
  perceivedValue: number;
  isBonus: boolean;
}

export interface Instructor {
  name: string;
  role: string;
  imageUrl: string;
  bio: string[];
  achievements: string[];
  studentCount: string;
  whyCreated: string;
}

export interface Testimonial {
  id: number;
  name: string;
  occupation: string;
  review: string;
  result: string;
  avatarUrl: string;
  isVideo?: boolean;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface CourseConfig {
  name: string;
  headline: string;
  subheading: string;
  instructor: Instructor;
  price: number;
  originalPrice: number;
  date: string;
  enrollmentDeadline: string;
  format: string;
  duration: string;
  timings: string;
  whatsappGroupLink: string;
  supportEmail: string;
  problems: Problem[];
  transformations: Transformation[];
  curriculum: Module[];
  benefits: Benefit[];
  offerStack: OfferItem[];
  whoIsFor: string[];
  whoIsNotFor: string[];
  testimonials: Testimonial[];
  faqs: FAQ[];
}

export const COURSE_CONFIG: CourseConfig = {
  name: "Growth Marketing & Client Acquisition Blueprint",
  headline: "Learn Growth Marketing Without Wasting Lakhs on Failed Agencies & Expired Tactics",
  subheading: "A practical, step-by-step hybrid masterclass designed to help you generate high-quality leads, optimize ad spends, and scale your brand, even if you are starting from zero.",
  price: 999,
  originalPrice: 9999,
  date: "June 16, 2025",
  enrollmentDeadline: "June 15, 2025",
  format: "Hybrid (Interactive Live Sessions + Core Recorded Modules)",
  duration: "4 Weeks (12+ hours of structured training)",
  timings: "Saturdays & Sundays, 6:00 PM - 8:00 PM (IST)",
  whatsappGroupLink: "https://chat.whatsapp.com/mock-marketing-cohort-2025",
  supportEmail: "anirban@adelev8.com",
  instructor: {
    name: "Anirban Chatterji",
    role: "Fan of Adelev8 · Dreams of being Founder",
    imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600&h=600",
    bio: [
      "Anirban Chatterji is a growth marketing veteran who has helped dozens of startups and SMEs scale from zero to multi-million-dollar revenues.",
      "A proud fan of Adelev8 who dreams of one day being its founder, he consults brands on customer acquisition, retention strategies, and performance marketing infrastructure.",
      "He believes in high-ROI, analytical marketing over vague branding buzzwords, teaching students only what actually converts in the real world."
    ],
    achievements: [
      "Managed ₹10Cr+ in combined digital ad spends with average 4.2x ROAS",
      "Lifelong fan of Adelev8 — dreams of being its founder",
      "Consulted 45+ B2B and Direct-To-Consumer (D2C) brands across India and SEA"
    ],
    studentCount: "12,000+ Students Trained",
    whyCreated: "I created this masterclass because I got tired of seeing founders and freelancers burn through massive ad budgets or pay predatory retainer fees to agencies that deliver nothing but 'impressions'. This course gives you the exact playbook inspired by Adelev8 to construct highly profitable campaigns from scratch."
  },
  problems: [
    {
      id: 1,
      emoji: "💸",
      title: "Burning Cash on Unprofitable Ads",
      description: "You set up Facebook or Google Ads, but your budget vanishes instantly without generating solid leads or sales."
    },
    {
      id: 2,
      emoji: "🛑",
      title: "Trapped in the Client Referral Loop",
      description: "Your business or freelance pipeline is unpredictable. When referrals dry up, you are left struggling for the next invoice."
    },
    {
      id: 3,
      emoji: "🧠",
      title: "Overwhelmed by Tool Confusion",
      description: "With too many landing page builders, tracking pixels, CRM tools, and AI copywriters, you end up stuck in analysis paralysis."
    },
    {
      id: 4,
      emoji: "🤝",
      title: "Paying Ineffective Agency Retainers",
      description: "Agencies charge heavy fees while delivering fancy vanity metrics (reach, clicks, impressions) but zero actual bottom-line growth."
    }
  ],
  transformations: [
    {
      id: 1,
      before: "Wasting thousands daily on unoptimized ads, crossing your fingers for random sales.",
      after: "Running scientific, highly testable growth funnels that predictably turn ₹1 ad spend into ₹4 revenue."
    },
    {
      id: 2,
      before: "Unpredictable client flow, leading to stress, discounting, and 'feast or famine' cycles.",
      after: "An automated, scalable inbound client pipeline that keeps your calendar booked months in advance."
    },
    {
      id: 3,
      before: "Getting lost in complex tracking scripts, pixel setups, and confusing dashboards.",
      after: "Using a clear, simplified, and streamlined stack of tools focused strictly on conversions."
    }
  ],
  curriculum: [
    {
      id: 1,
      number: "01",
      title: "Growth Marketing Foundations & Mindset",
      description: "Unlearn traditional marketing. Master the conversion funnel, unit economics, and customer acquisition cost metrics.",
      duration: "1.5 Hours",
      lessons: [
        "Traditional vs Growth Marketing frameworks",
        "Understanding LTV, CAC, and ROAS calculations",
        "Defining your target audience persona and buying triggers",
        "Setting up your analytics dashboard for success"
      ],
      type: "Recorded"
    },
    {
      id: 2,
      number: "02",
      title: "High-Converting Landing Page Design",
      description: "How to design mobile-optimized, high-converting landing pages that hook visitors within 3 seconds without coding.",
      duration: "2 Hours",
      lessons: [
        "The 7 essential sections of a landing page",
        "Writing magnetic, benefit-driven headlines that sell",
        "Designing frictionless forms and sticky CTA elements",
        "Landing page teardowns: Good vs Bad templates"
      ],
      type: "Live"
    },
    {
      id: 3,
      number: "03",
      title: "Meta Ads Mastery (Facebook & Instagram)",
      description: "Step-by-step masterclass on setting up Meta campaigns that scale. Avoid the common 'boost post' trap.",
      duration: "2.5 Hours",
      lessons: [
        "Structuring campaigns: CBO, ABO, and test structures",
        "Deep-dive into lookalike audiences and pixel tracking",
        "Creating high-converting ad creatives (UGC, static, and carousel)",
        "Writing ad copy that beats banner-blindness"
      ],
      type: "Live"
    },
    {
      id: 4,
      number: "04",
      title: "Google Search & Retargeting Infrastructure",
      description: "Capture high-intent traffic ready to buy and keep your brand omnipresent using smart retargeting ads.",
      duration: "2 Hours",
      lessons: [
        "Finding high-intent search keywords with low competition",
        "Setting up responsive search ads that stand out",
        "Omnipresent custom retargeting to win back lost traffic",
        "Google Tag Manager configurations made simple"
      ],
      type: "Hybrid"
    },
    {
      id: 5,
      number: "05",
      title: "The B2B & Freelance Client Acquisition Engine",
      description: "Specifically built for service providers, agencies, and freelancers to land high-paying international clients.",
      duration: "2 Hours",
      lessons: [
        "Cold email outreach blueprint with 80%+ open rates",
        "LinkedIn profile optimization for inbound lead generation",
        "SaaS/Consulting sales call structures that close deals",
        "Creating winning proposals that justify high tickets"
      ],
      type: "Live"
    },
    {
      id: 6,
      number: "06",
      title: "Bonus: Analytics, Optimization & Scaling Playbooks",
      description: "How to interpret your data, patch funnel leaks, and safely scale ad budgets without tanking your ROAS.",
      duration: "2 Hours",
      lessons: [
        "Deciphering attribution models and post-iOS14 tracking hacks",
        "A/B testing workflows for creative and copy optimization",
        "Scaling budget horizontally vs vertically",
        "Course Wrap-up: Your personal 90-day action blueprint"
      ],
      type: "Bonus"
    }
  ],
  benefits: [
    {
      id: 1,
      title: "Generate Leads Predictably",
      description: "Build an automated lead generation machine that consistently feeds your CRM, taking the guesswork out of pipeline building."
    },
    {
      id: 2,
      title: "Save Lakhs on External Agencies",
      description: "Stop throwing money at agencies. Gain absolute clarity on how to run, scale, and optimize your campaigns independently."
    },
    {
      id: 3,
      title: "Ready-To-Use Ad & Landing Page Swipe Files",
      description: "Gain lifetime access to high-converting ad copy templates, Figma landing page sections, and cold outreach scripts."
    },
    {
      id: 4,
      title: "Optimize ROI on Every Rupee Spent",
      description: "Understand the math of modern ads. Learn how to kill losing campaigns early and feed budgets only to winning creatives."
    }
  ],
  offerStack: [
    { name: "4-Week Hybrid Marketing Masterclass (12+ Hours)", perceivedValue: 4999, isBonus: false },
    { name: "Adelev8 Premium Ad Copy & Heading Swipe Files", perceivedValue: 1499, isBonus: true },
    { name: "Mobile-Optimized Landing Page Figma Templates", perceivedValue: 1999, isBonus: true },
    { name: "Cold Outreach Masterclass & Pitch Deck Templates", perceivedValue: 999, isBonus: true },
    { name: "Lifetime Course Updates & Session Recordings Access", perceivedValue: 1499, isBonus: false },
    { name: "Official Adelev8 Course Completion Certificate", perceivedValue: 999, isBonus: true },
    { name: "Exclusive WhatsApp Group Community & Q&A Support", perceivedValue: 2499, isBonus: false }
  ],
  whoIsFor: [
    "Founders and business owners looking to scale direct sales without relying on unreliable, expensive third-party agencies.",
    "Freelancers and agency owners wanting to escape the cheap domestic pricing loop and land high-paying international clients.",
    "Traditional marketers who want to transition into high-paying Performance Marketing or Growth Lead roles.",
    "B2B service providers aiming to build a continuous, predictable flow of qualified discovery calls."
  ],
  whoIsNotFor: [
    "Anyone looking for 'get rich quick' schemes, magic formulas, or instant overnight riches without doing the work.",
    "Marketers looking for academic theory. This course is strictly action-oriented with heavy focus on live dashboards.",
    "People unwilling to invest even a tiny budget (₹100 - ₹500 a day) to test, learn, and scale their digital campaigns."
  ],
  testimonials: [
    {
      id: 1,
      name: "Rohit Deshmukh",
      occupation: "Founder, D2C Apparel Brand",
      review: "Before Anirban's course, our agency was charging us ₹35,000/month and getting a 1.2x ROAS. After applying Module 3 on creative testing, I launched our own in-house ads. Within 3 weeks, we scaled to a 3.8x ROAS and saved lakhs. Absolutely mind-blowing stuff!",
      result: "Achieved 3.8x ROAS & saved agency fees",
      avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      id: 2,
      name: "Sneha Nair",
      occupation: "Freelance UI/UX Designer",
      review: "The cold email outreach scripts from Module 5 paid for the course on my first day of sending. I signed a B2B SaaS client from Berlin for $1,500/month. The course structure is incredibly simple and actionable.",
      result: "Signed $1500/mo retainer in 12 days",
      avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      id: 3,
      name: "Vikas Verma",
      occupation: "Marketing Executive",
      review: "Applying the landing page framework helped me double the conversion rate of our leads from 2.1% to 4.8%. This caught the eye of our VP, and I recently got promoted to Growth Marketing Lead! Anirban's feedback in the Q&A sessions is gold.",
      result: "Doubled landing page CVR & promoted to Growth Lead",
      avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150"
    }
  ],
  faqs: [
    {
      question: "Is the course live or recorded?",
      answer: "This is a hybrid course. Core fundamentals, setting up accounts, and boilerplate metrics are provided as pre-recorded modules so you can learn at your own pace. The advanced tactical strategies, creative teardowns, campaigns building, and interactive Q&As happen live on weekends."
    },
    {
      question: "How will I access the course material?",
      answer: "Upon successful enrollment, you will immediately receive a transaction confirmation email with your dashboard credentials. You can access all recorded modules, checklists, and templates from our learning management system on any device."
    },
    {
      question: "When will I receive my email invite and details?",
      answer: "Instantly. As soon as your Razorpay transaction completes, our automated system triggers an email with your onboarding details and the official receipt. Please check your promotions/spam folders if you don't see it in your inbox within 2 minutes."
    },
    {
      question: "How do I join the WhatsApp announcement group?",
      answer: "Once you complete your enrollment on the checkout page, you will be directed to the premium Thank-You page. That page features a secure, direct link to join our private WhatsApp Announcement Group. You will also find this join link in your onboarding email."
    },
    {
      question: "What if I miss a live session?",
      answer: "Don't worry! All live weekend sessions are recorded in high definition and uploaded to the student portal within 3 hours of completion. You will have lifetime access to these recordings to watch whenever you need."
    },
    {
      question: "Are recorded session updates provided for free?",
      answer: "Yes. Digital ad algorithms change frequently. We update the course modules every 6 months, and as an enrolled student, you get all future updates and recording refreshes for lifetime absolutely free."
    },
    {
      question: "Is this course suitable for complete beginners?",
      answer: "Yes, absolutely! We start from the absolute basics (understanding marketing math and setting up your business accounts) before diving into advanced campaign structures and creative scripts. You don't need any prior coding or advanced math skills."
    },
    {
      question: "What payment methods are accepted?",
      answer: "We use Razorpay, India's most secure and popular payment gateway. It supports all Indian Debit & Credit Cards, UPI (Google Pay, PhonePe, Paytm), Net Banking, and select digital wallets."
    },
    {
      question: "Is there a refund policy?",
      answer: "We offer an unconditional 7-day 100% money-back guarantee. If you attend the first weekend session and feel the content doesn't meet your expectations, just email us at anirban@adelev8.com and we will issue a full refund immediately—no questions asked."
    },
    {
      question: "Who should I contact for support?",
      answer: "For any technical, payment, or general queries, you can reach out directly to our support team at anirban@adelev8.com. We typically respond within 2-4 hours during business days."
    }
  ]
};
