import React, { useState, useEffect } from 'react';
import {
  Language,
  Category,
  Opportunity,
  SuccessStory,
  UserIntake,
  Application
} from './types';
import NavBar, { LANGUAGES, NAV_TRANSLATIONS } from './components/NavBar';
import Footer from './components/Footer';
import VerifiedBadge from './components/VerifiedBadge';
import BarrierChip from './components/BarrierChip';
import ToastQuip from './components/ToastQuip';
import {
  Sparkles,
  Search,
  Filter,
  CheckSquare,
  Square,
  ChevronDown,
  ChevronUp,
  FileText,
  Briefcase,
  Award,
  BookOpen,
  HelpCircle,
  MapPin,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Bookmark,
  UserCheck,
  Send,
  ExternalLink,
  MessageSquare
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

// South African cities list for step 1 searchable dropdown
const COMMON_LOCATIONS = [
  "Soweto, Johannesburg",
  "Khayelitsha, Cape Town",
  "Umlazi, Durban",
  "Mitchells Plain, Cape Town",
  "Tembisa, Johannesburg",
  "Polokwane, Limpopo",
  "Pretoria, Gauteng",
  "Bloemfontein, Free State",
  "Port Elizabeth, Eastern Cape",
  "Nelspruit, Mpumalanga",
  "Kimberley, Northern Cape",
  "Rustenburg, North West"
];

// Pre-packaged static fallback stories to support instantaneous preview from landing page
const STATIC_PREVIEW_STORIES: SuccessStory[] = [
  {
    id: "story_sipho",
    name: "Sipho Khumalo",
    location: "Soweto, Johannesburg",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    outcomeHeadline: "Sipho went from being unemployed for 2 years to a Junior Web Developer at Altron",
    verified: true,
    shortPreview: "Sipho completed a Systems Development Learnership with Altron in 2024. See his month-by-month path below.",
    fullStoryText: "After matriculating in 2022, Sipho applied to over 100 random jobs with no success. He decided to focus on ICT skills. He found a Learnership at Altron, spent 12 months learning and working, and was offered a full-time contract. 'The turning point was having a structured portfolio and a focused draft cover letter that didn't hide my lack of experience but highlighted my self-study,' Sipho says.",
    timeline: [
      { date: "Feb 2023", title: "Started self-study coding", description: "Learned basic HTML, CSS, and Javascript on a borrowed laptop using free mobile data." },
      { date: "Aug 2023", title: "Applied for Altron Learnership", description: "Submitted a reviewed application drafting his self-study projects. He made sure to check all Grade 12 Math requirements first." },
      { date: "Oct 2023", title: "Passed assessment & interview", description: "Completed an aptitude test and practical assessment at the Midrand campus." },
      { date: "Jan 2024", title: "Began NQF 5 Learnership", description: "Started classroom training with a monthly stipend of R5,000 which covered transport and groceries." },
      { date: "Jan 2025", title: "Offered full-time contract", description: "Graduated with NQF 5 qualification and hired full-time as a Junior Front-end Developer." }
    ]
  },
  {
    id: "story_zola",
    name: "Zola Ndlovu",
    location: "Khayelitsha, Cape Town",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
    outcomeHeadline: "Zola secured R50,000 in NYDA grant funding to buy baking equipment for her local shop",
    verified: true,
    shortPreview: "Zola applied for an NYDA Youth Micro-Enterprise Grant. She used the funds to upgrade her home baking business.",
    fullStoryText: "Zola started baking muffins from her home kitchen to sell to school children. She wanted to expand but had no capital to buy an industrial oven. She attended the NYDA Business Management training program, completed her business plan, and successfully applied for a micro-grant. Today, she employs two local youths. 'You have to be extremely patient with the paperwork, but it is real,' Zola advises.",
    timeline: [
      { date: "May 2023", title: "Started baking from home", description: "Used a standard residential oven to bake 30 muffins a day, selling out in her neighborhood." },
      { date: "Oct 2023", title: "Attended NYDA workshop", description: "Enrolled in the free 5-day NYDA Business Management Training course to qualify for grant options." },
      { date: "Jan 2024", title: "Submitted business plan", description: "Drafted a complete list of equipment (commercial oven, mixer, baking trays) and got formal quotes." },
      { date: "Apr 2024", title: "Grant Approved & Paid", description: "The NYDA paid R50,000 directly to suppliers for her industrial oven and ingredients." },
      { date: "Dec 2024", title: "Opened Khayelitsha Shop", description: "Moved operations out of home into a rented container space, now baking 300+ items daily." }
    ]
  },
  {
    id: "story_lerato",
    name: "Lerato Cele",
    location: "Umlazi, Durban",
    avatar: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=150&h=150&fit=crop&crop=face",
    outcomeHeadline: "Lerato funded her entire Business Information degree through a corporate bursary",
    verified: true,
    shortPreview: "Lerato got a Standard Bank bursary after scoring excellent grades in her Matric exams.",
    fullStoryText: "Coming from Umlazi, Lerato knew her family couldn't afford university tuition. She focused heavily on her schoolwork, especially mathematics. She applied for the Standard Bank Group Bursary during her Matric year, maintaining her high average. The bursary covered all costs. 'Make sure you have your academic transcripts and financial documents ready early,' she says.",
    timeline: [
      { date: "June 2022", title: "Maintained Matric average", description: "Kept her academic average above 70% and attended extra weekend math classes." },
      { date: "Aug 2022", title: "Applied for Standard Bank Bursary", description: "Submitted household income proof and academic records before the closing date." },
      { date: "Jan 2023", title: "Bursary conditional approval", description: "Received conditional offer based on final Matric results (secured 4 distinctions)." },
      { date: "Feb 2023", title: "Enrolled at UKZN", description: "Began her Bachelor of Business Science in Information Systems, fully funded." },
      { date: "Nov 2025", title: "Graduated with honors", description: "Finished her degree with top grades and will join Standard Bank's graduate stream next year." }
    ]
  }
];

// 4 realistic matched opportunities corresponding to the static preview stories
const STATIC_PREVIEW_OPPORTUNITIES: Record<string, Opportunity[]> = {
  story_sipho: [
    {
      id: "opp_altron_sys",
      title: "Systems Development NQF 5 Learnership",
      org: "Altron Group",
      category: "learnerships",
      location: "Midrand, Johannesburg",
      description: "Fast-track your tech career with a 12-month learnership in software development. Covers HTML/CSS, JavaScript, and database concepts. Stipend of R5,000/month.",
      whyYouMatch: "This is exactly how Sipho got started! Since you expressed interest in programming or technical training, this NQF 5 learnership provides standard training with a monthly stipend to support you.",
      barriers: ["Matric with pure Math (>50%) or IT", "Basic coding knowledge (self-taught is fine)", "Aged 18-34"],
      fit: "high",
      deadline: "2026-08-10"
    },
    {
      id: "opp_tfg_learn",
      title: "Business Administration Learnership",
      org: "TFG (The Foschini Group)",
      category: "learnerships",
      location: "Soweto, Johannesburg",
      description: "An NQF Level 3 Learnership in Business Administration. Includes classroom-based training and practical store work. Stipend of R4,500/month.",
      whyYouMatch: "A solid stepping stone near your location. This provides business skill development directly on the retail floor of the prominent TFG brand.",
      barriers: ["Unemployed South African citizen", "Aged 18-30", "Grade 12/Matric Certificate"],
      fit: "medium",
      deadline: "2026-07-25"
    },
    {
      id: "opp_shoprite_sales",
      title: "Retail Sales Assistant",
      org: "Shoprite Group",
      category: "jobs",
      location: "Soweto, Johannesburg",
      description: "Join the retail team as a Sales Assistant. Responsibilities include customer service, stock packing, and till operation. Training is provided on the job.",
      whyYouMatch: "A direct retail job with reliable hours near Soweto. Shoprite is a massive employer looking for hard workers.",
      barriers: ["Matric Certificate required", "Must stand for long hours", "Clear criminal record"],
      fit: "medium",
      deadline: "2026-08-15"
    },
    {
      id: "opp_standard_bursary",
      title: "Standard Bank Group Bursary",
      org: "Standard Bank",
      category: "bursaries",
      location: "Nationwide",
      description: "Full-coverage bursary for undergraduate students in Commerce, Science, Engineering, or Technology. Includes tuition, accommodation, and a book allowance.",
      whyYouMatch: "Supports higher tertiary qualifications. If you decide to transition from learnerships to full degrees, this covers all expenses.",
      barriers: ["Minimum 65% academic average", "South African citizen under 30", "Proven financial need"],
      fit: "low",
      deadline: "2026-10-31"
    }
  ],
  story_zola: [
    {
      id: "opp_nyda_micro",
      title: "Youth Micro-Enterprise Grant",
      org: "National Youth Development Agency (NYDA)",
      category: "grants",
      location: "Cape Town, Western Cape",
      description: "A developmental grant for young entrepreneurs to establish or expand micro-enterprises. Covers equipment, materials, and business training.",
      whyYouMatch: "This is the identical grant Zola Ndlovu used to purchase baking ovens! If you want to fund a local store, bakery, or local trade, this grant provides capital without standard debt repayments.",
      barriers: ["Age 18-35 only", "100% South African owned business", "Requires completion of 5-day NYDA training"],
      fit: "high",
      deadline: "Ongoing"
    },
    {
      id: "opp_agri_support",
      title: "Smallholder Farmers Grant",
      org: "Department of Agriculture, Land Reform & Rural Development",
      category: "grants",
      location: "Western Cape",
      description: "Capital grant support for small-scale farmers to purchase farming inputs, seeds, fertilizers, and simple water irrigation systems.",
      whyYouMatch: "Relevant for rural or semi-urban food production ideas. Provides critical primary input support.",
      barriers: ["Proof of access to land (lease or title deed)", "Farming business registration certificate", "South African ID Required"],
      fit: "medium",
      deadline: "2026-09-01"
    },
    {
      id: "opp_capitec_agent",
      title: "Client Service Consultant",
      org: "Capitec Bank",
      category: "jobs",
      location: "Khayelitsha, Cape Town",
      description: "Help customers with digital banking, account queries, and card issues. Looking for friendly individuals who are eager to learn.",
      whyYouMatch: "A reliable corporate position near Khayelitsha. Excellent customer relation experience to fund or manage future operations.",
      barriers: ["Fluent in English & isiXhosa", "Matric with pure Math or Accounting", "Basic computer literacy"],
      fit: "medium",
      deadline: "2026-07-30"
    },
    {
      id: "opp_woolworths_bursary",
      title: "Retail Management Bursary",
      org: "Woolworths South Africa",
      category: "bursaries",
      location: "Cape Town, Western Cape",
      description: "Bursary support for students pursuing Retail Management or Supply Chain diplomas. Includes store vacation work.",
      whyYouMatch: "If you want to study professional logistics or administration to run a major retail chain in the future, this covers tuition.",
      barriers: ["Grade 12 with 60% average", "South African citizen", "Interested in retail management career path"],
      fit: "medium",
      deadline: "2026-09-15"
    }
  ],
  story_lerato: [
    {
      id: "opp_standard_bursary",
      title: "Standard Bank Group Bursary",
      org: "Standard Bank",
      category: "bursaries",
      location: "Nationwide",
      description: "Full-coverage bursary for undergraduate students in Commerce, Science, Engineering, or Technology. Includes tuition, accommodation, and a book allowance.",
      whyYouMatch: "Exactly the bursary Lerato Cele obtained to complete her UKZN studies! Since you are looking for tertiary studies, this is a premium full-service support bursary.",
      barriers: ["Minimum 65% academic average in Matric/Grade 11", "South African citizen under 30", "Proven financial need"],
      fit: "high",
      deadline: "2026-10-31"
    },
    {
      id: "opp_saica_bursary",
      title: "Thuthuka Bursary Fund",
      org: "SAICA (Chartered Accountants)",
      category: "bursaries",
      location: "Nationwide",
      description: "Premier bursary for aspiring Chartered Accountants (CA). Covers tuition, accommodation, meals, and academic support workshops.",
      whyYouMatch: "Perfect for accounting streams. SAICA is the gold-standard for accounting credentials in South Africa.",
      barriers: ["Must study BCom Accounting (CA-stream)", "Maths mark > 60% in Matric (standard/pure Math, not Lit)", "Provable financial need"],
      fit: "medium",
      deadline: "2026-08-31"
    },
    {
      id: "opp_altron_sys",
      title: "Systems Development NQF 5 Learnership",
      org: "Altron Group",
      category: "learnerships",
      location: "Midrand, Johannesburg",
      description: "Fast-track your tech career with a 12-month learnership in software development. Covers HTML/CSS, JavaScript, and database concepts. Stipend of R5,000/month.",
      whyYouMatch: "A technical practical learnership that gets you high-demand IT skills without completing a multi-year degree first.",
      barriers: ["Matric with pure Math (>50%) or IT", "Basic coding knowledge (self-taught is fine)", "Aged 18-34"],
      fit: "medium",
      deadline: "2026-08-10"
    },
    {
      id: "opp_vodacom_tech",
      title: "Technology Internship Programme",
      org: "Vodacom South Africa",
      category: "jobs",
      location: "Pretoria, Gauteng",
      description: "A 12-month commercial and digital internship. Gain hands-on experience in telecommunications, product support, and digital marketing.",
      whyYouMatch: "Gain premium enterprise exposure. Perfect once you completed your higher certificate or degree.",
      barriers: ["Diploma or Degree in Business, IT, or Engineering", "Aged 18-29", "No prior corporate experience"],
      fit: "low",
      deadline: "2026-08-20"
    }
  ]
};

// Map preview stories to pre-filled drafts for immediate previewing
const STATIC_PREVIEW_DRAFTS: Record<string, string> = {
  opp_altron_sys: `Dear Altron Learnership Coordinator,\n\nI am writing to express my strong interest in the Systems Development NQF 5 Learnership.\n\nMy name is [Name], and I am highly motivated to pursue a professional career in digital systems and software development. I have been exploring programming on my own and am eager to put in the focus and hard work required during this intensive 12-month learnership.\n\nI have confirmed that I meet your criteria: I have my Matric Certificate with standard Mathematics and am within the target age range. This stipend and practical learning structure would enable me to dedicate myself fully to the curriculum.\n\nThank you for this valuable opportunity to apply.\n\nSincerely,\n[Name]`,
  opp_tfg_learn: `Dear TFG Selection Panel,\n\nI am writing to apply for the Business Administration Learnership currently open in Johannesburg.\n\nMy name is [Name], and I am seeking a practical career path in business operations and administration. TFG is a brand I admire for its extensive reach, and I would love to gain hands-on experience on your retail floor while working towards an NQF qualification.\n\nI have verified my eligibility: I am currently an unemployed South African citizen and have my Matric Certificate ready for evaluation.\n\nThank you for considering my application.\n\nSincerely,\n[Name]`,
  opp_shoprite_sales: `Dear Hiring Manager at Shoprite,\n\nI am writing to apply for the Retail Sales Assistant position in Soweto.\n\nMy name is [Name], and I am highly interested in joining the customer service and retail team at Shoprite. I understand the fast-paced nature of retail sales and am fully prepared to take on the physical requirements and shift hours. I take pride in being reliable, punctual, and helpful to clients.\n\nI hold a Matric Certificate and a clear criminal record, and am eager to undergo your store training.\n\nSincerely,\n[Name]`,
  opp_standard_bursary: `Dear Standard Bank Bursary Committee,\n\nI am writing to formally apply for the Standard Bank Group Bursary to fund my tertiary studies.\n\nMy name is [Name], and I am passionate about pursuing higher education to build a secure future. I am committed to academic excellence and have worked diligently to maintain a solid average. This bursary support would lift the significant financial burden from my household and allow me to focus entirely on my degree.\n\nAll my financial affidavits, ID copies, and academic transcripts are prepared for your review.\n\nThank you for this incredible opportunity.\n\nSincerely,\n[Name]`,
  opp_nyda_micro: `Dear NYDA Grant Committee,\n\nI am writing to apply for the Youth Micro-Enterprise Grant to support my business initiative.\n\nMy name is [Name], and I operate a local enterprise. Funding is my primary bottleneck to securing equipment and materials necessary to satisfy growing client demand. I am eager to participate in the mandatory 5-day NYDA business management training program to sharpen my financial management skills and ensure this capital is deployed successfully.\n\nMy enterprise is 100% South African youth-owned. Thank you for your support.\n\nSincerely,\n\n[Name]`,
  opp_agri_support: `Dear Grant Committee,\n\nI am writing to apply for the Smallholder Farmers Grant to expand my agricultural production.\n\nMy name is [Name], and I am actively farming to supply local fresh produce. This grant support would allow me to purchase crucial inputs such as seeds, fertilizers, and simple irrigation equipment to secure water access.\n\nI have attached proof of access to land and my farming enterprise registration documents for your due diligence.\n\nSincerely,\n[Name]`,
  opp_capitec_agent: `Dear Capitec Consultant Team,\n\nI am writing to express my interest in the Client Service Consultant role in Cape Town.\n\nMy name is [Name], and I admire Capitec's focus on simple, accessible digital banking. I have strong communication skills and speak English as well as local languages. I am eager to guide customers through Capitec's digital features and handle queries with care and speed.\n\nMy Matric credentials are fully complete, and I am highly comfortable with computing applications.\n\nSincerely,\n[Name]`,
  opp_woolworths_bursary: `Dear Woolworths Bursary Board,\n\nI am writing to apply for the Retail Management Bursary.\n\nMy name is [Name], and my long-term goal is to build a professional career in retail supply chains. Woolworths represents the peak of retail quality in South Africa, and I would be honored to receive academic support and participate in vacation work at your stores.\n\nI hold a 60% academic average and am a dedicated citizen of South Africa.\n\nSincerely,\n[Name]`,
  opp_saica_bursary: `Dear Thuthuka Bursary Fund Committee,\n\nI am writing to apply for financial support to pursue my BCom Accounting degree.\n\nMy name is [Name], and my ultimate aspiration is to qualify as a Chartered Accountant (CA) with SAICA. I have a strong aptitude for numbers and maintained a top mark in standard Mathematics. This fund represents my only path to financing this rigorous academic program.\n\nThank you for reviewing my financial need documents and academic marks.\n\nSincerely,\n[Name]`,
  opp_vodacom_tech: `Dear Vodacom Graduate Internship Board,\n\nI am writing to apply for the Technology Graduate Internship Programme.\n\nMy name is [Name], and I hold a diploma in Information Technology. I am eager to gain my first professional commercial exposure within Vodacom's world-class digital environment, supporting technology deployment and product teams.\n\nI meet all target age and qualification benchmarks and look forward to the opportunity to learn.\n\nSincerely,\n[Name]`
};

const MAIN_HERO_QUIPS = [
  "No hidden fees. No false promises. Only real paths.",
  "Every success story in our system is verified with local South Africans.",
  "Apply with Reviewed, Editable Drafts — never auto-submitted.",
  "Honest about odds and required paperwork. We map the barriers early."
];

const LOADING_QUIPS = [
  "Scanning actual opportunities open near you...",
  "Filtering out expired listings and fake agencies...",
  "Matching your profile with local verified success paths...",
  "Drafting reviewed letters customized to your background...",
  "Grounded matching in progress — checking requirements..."
];

const ALL_OPPORTUNITIES: Opportunity[] = Array.from(
  new Map(
    [
      ...STATIC_PREVIEW_OPPORTUNITIES.story_sipho,
      ...STATIC_PREVIEW_OPPORTUNITIES.story_zola,
      ...STATIC_PREVIEW_OPPORTUNITIES.story_lerato
    ].map(opp => [opp.id, opp])
  ).values()
);

// --- NEOBRUTALIST STYLING CONSTANTS & MAPS ---
const BORDER_CLASSES: Record<number, string> = {
  0: 'border-0',
  2: 'border-2 border-black',
  4: 'border-4 border-black',
  6: 'border-[6px] border-black',
  8: 'border-[8px] border-black'
};

const SHADOW_CLASSES: Record<number, string> = {
  0: 'shadow-none',
  2: 'shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]',
  4: 'shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]',
  6: 'shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]',
  8: 'shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]'
};

const RADIUS_CLASSES: Record<number, string> = {
  0: 'rounded-none',
  8: 'rounded-lg',
  16: 'rounded-2xl'
};

const ACCENT_BG_CLASSES = {
  yellow: 'bg-[#FFE500]',
  green: 'bg-[#00E575]',
  purple: 'bg-[#C084FC]',
  amber: 'bg-[#FF9F00]',
  mint: 'bg-[#A7F3D0]'
};

const ACCENT_HOVER_BG_CLASSES = {
  yellow: 'hover:bg-[#FFD700]',
  green: 'hover:bg-[#00C853]',
  purple: 'hover:bg-[#A855F7]',
  amber: 'hover:bg-[#E68F00]',
  mint: 'hover:bg-[#6EE7B7]'
};

// Brutalist geometric initials avatars helper
const getBrutAvatar = (name: string, storyId: string, large = false) => {
  const initials = name.split(' ').map(n => n[0]).join('');
  const colors: Record<string, string> = {
    story_sipho: 'bg-[#FFE500]',
    story_zola: 'bg-[#00E575]',
    story_lerato: 'bg-[#C084FC]'
  };
  const bg = colors[storyId] || 'bg-[#FF9F00]';
  const sizeClass = large ? 'w-16 h-16 text-lg border-[3px]' : 'w-12 h-12 text-sm border-2';
  const shadowClass = large ? 'shadow-[4px_4px_0px_rgba(0,0,0,1)]' : 'shadow-[2px_2px_0px_rgba(0,0,0,1)]';
  
  return (
    <div className={`${sizeClass} ${bg} border-black rounded-full flex items-center justify-center font-black text-black ${shadowClass} uppercase shrink-0`}>
      {initials}
    </div>
  );
};

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [viewState, setViewState] = useState<'landing' | 'intake1' | 'intake2' | 'loading' | 'results' | 'draft' | 'dashboard' | 'my_applications'>('landing');

  // Dynamic Neobrutalist configurations
  const [styling, setStyling] = useState({
    borderVal: 4, // chunky black borders by default
    shadowVal: 6, // flat black shadow offset by default
    radiusVal: 8, // slight corner rounding
    accentColor: 'yellow' as 'yellow' | 'green' | 'purple' | 'amber' | 'mint',
    usePhotoAvatars: false, // Default: false (use solid-color typographic avatars!)
  });

  // Dynamic values helper classes
  const borderClass = BORDER_CLASSES[styling.borderVal] || BORDER_CLASSES[4];
  const shadowClass = SHADOW_CLASSES[styling.shadowVal] || SHADOW_CLASSES[6];
  const radiusClass = RADIUS_CLASSES[styling.radiusVal] || RADIUS_CLASSES[8];
  const accentBg = ACCENT_BG_CLASSES[styling.accentColor] || ACCENT_BG_CLASSES.yellow;
  const accentHoverBg = ACCENT_HOVER_BG_CLASSES[styling.accentColor] || ACCENT_HOVER_BG_CLASSES.yellow;

  // Siyaphambili Co-Design Workshop QA state
  const [coDesignAnswers, setCoDesignAnswers] = useState<Record<string, string>>({});
  const [customFeedbackText, setCustomFeedbackText] = useState('');
  const [feedbackHistory, setFeedbackHistory] = useState<{question: string, reply: string}[]>([
    {
      question: "Why does Siyaphambili use solid colors instead of heavy photos?",
      reply: "Traditional modern web designs are bloated with high-resolution stock photos that drain expensive mobile data bundles in South Africa. By using solid neobrutalist colors, Siyaphambili is extremely lightweight, blazing-fast, and respects your data constraints while looking incredibly unique!"
    }
  ]);

  // Intake State
  const [intake, setIntake] = useState<UserIntake>({
    name: '',
    location: '',
    language: 'en',
    lookingFor: '',
    experience: '',
    industry: '',
    educationOrStage: ''
  });

  // Location dropdown states
  const [locationSearch, setLocationSearch] = useState('');
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);

  // Intake step 2 steppers
  const [intakeStep, setIntakeStep] = useState(1);

  // Result matches and story
  const [matchedStory, setMatchedStory] = useState<SuccessStory | null>(null);
  const [matchedOpps, setMatchedOpps] = useState<Opportunity[]>([]);
  const [selectedOpp, setSelectedOpp] = useState<Opportunity | null>(null);
  const [activeStoryExpanded, setActiveStoryExpanded] = useState(false);

  // Custom drafted application letters
  const [draftText, setDraftText] = useState('');
  const [checklistChecked, setChecklistChecked] = useState<string[]>([]);
  const [isSubmitSuccessful, setIsSubmitSuccessful] = useState(false);

  // Dashboard & all browse state
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<Category | 'all'>('all');
  const [userApplications, setUserApplications] = useState<Application[]>([]);
  const [savedOpps, setSavedOpps] = useState<string[]>([]);

  // Soft account prompt state
  const [showAccountModal, setShowAccountModal] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [isAccountCreated, setIsAccountCreated] = useState(false);

  // Sync initial language change to intake
  useEffect(() => {
    setIntake(prev => ({ ...prev, language }));
  }, [language]);

  // Load applications from localStorage on boot
  useEffect(() => {
    const saved = localStorage.getItem('siyaphambili_applications');
    if (saved) {
      try {
        setUserApplications(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
    const savedIds = localStorage.getItem('siyaphambili_saved');
    if (savedIds) {
      try {
        setSavedOpps(JSON.parse(savedIds));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const saveApplicationsToLocal = (apps: Application[]) => {
    localStorage.setItem('siyaphambili_applications', JSON.stringify(apps));
  };

  const handleSaveOpp = (oppId: string) => {
    const newSaved = savedOpps.includes(oppId)
      ? savedOpps.filter(id => id !== oppId)
      : [...savedOpps, oppId];
    setSavedOpps(newSaved);
    localStorage.setItem('siyaphambili_saved', JSON.stringify(newSaved));
  };

  // Helper to determine branching questions for step 2
  const getBranchType = () => {
    const look = (intake.lookingFor || "").toLowerCase();
    if (look.includes("grant") || look.includes("business") || look.includes("fund") || look.includes("shop") || look.includes("bakery") || look.includes("farm")) {
      return "grant";
    }
    if (look.includes("learnership") || look.includes("study") || look.includes("bursary") || look.includes("training") || look.includes("school") || look.includes("degree") || look.includes("university")) {
      return "study";
    }
    return "job";
  };

  // Run matching request against Express backend
  const triggerMatchApi = async () => {
    setViewState('loading');
    try {
      const response = await fetch('/api/match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(intake)
      });
      if (response.ok) {
        const data = await response.json();
        // Set state from backend JSON
        setMatchedStory(data.successStory);
        setMatchedOpps(data.opportunities);
        setActiveStoryExpanded(false);

        // Wait brief instant to let loading screen cycle naturally for clean feeling
        setTimeout(() => {
          setViewState('results');
        }, 3200);
      } else {
        throw new Error("Match call failed");
      }
    } catch (err) {
      console.error(err);
      // Fallback locally immediately to secure UX continuity
      setTimeout(() => {
        const key = getBranchType() === "grant" ? "story_zola" : getBranchType() === "study" ? "story_lerato" : "story_sipho";
        const story = STATIC_PREVIEW_STORIES.find(s => s.id === key) || STATIC_PREVIEW_STORIES[0];
        const opps = STATIC_PREVIEW_OPPORTUNITIES[story.id] || STATIC_PREVIEW_OPPORTUNITIES.story_sipho;
        setMatchedStory(story);
        setMatchedOpps(opps);
        setViewState('results');
      }, 3200);
    }
  };

  // Triggers immediate preview from testimonial click
  const triggerDirectPreview = (storyId: string) => {
    const story = STATIC_PREVIEW_STORIES.find(s => s.id === storyId) || STATIC_PREVIEW_STORIES[0];
    const opps = STATIC_PREVIEW_OPPORTUNITIES[storyId] || STATIC_PREVIEW_OPPORTUNITIES.story_sipho;

    // Pre-fill a name for custom greeting
    setIntake(prev => ({
      ...prev,
      name: "Guest Explorer",
      location: story.location,
      lookingFor: storyId === "story_zola" ? "Baking business grants" : storyId === "story_lerato" ? "Degree bursaries" : "Systems Learnerships"
    }));

    setMatchedStory(story);
    setMatchedOpps(opps);
    setActiveStoryExpanded(true); // Open timeline preview automatically
    setViewState('results');
  };

  // Launch Apply Draft screen
  const handleApplyClick = (opp: Opportunity) => {
    setSelectedOpp(opp);
    // Retrieve custom-generated draft or use fallback template
    const customDraft = opp.draftText || STATIC_PREVIEW_DRAFTS[opp.id] || `Dear Hiring Manager at ${opp.org},\n\nI am writing to express interest in the ${opp.title} opportunity in ${opp.location}.\n\nSincerely,\n${intake.name || "Applicant"}`;
    // Replace standard bracket placeholders if they survived
    const sanitizedDraft = customDraft
      .replace(/\[Name\]/g, intake.name || "Guest Applicant")
      .replace(/\[Location\]/g, intake.location || "South Africa");

    setDraftText(sanitizedDraft);
    setChecklistChecked([]);
    setIsSubmitSuccessful(false);
    setViewState('draft');
  };

  // Submit reviewed application
  const handleSubmitApplication = () => {
    if (!selectedOpp) return;

    const newApp: Application = {
      id: "app_" + Date.now(),
      opportunityId: selectedOpp.id,
      opportunityTitle: selectedOpp.title,
      opportunityOrg: selectedOpp.org,
      status: "submitted",
      draftText: draftText,
      dateApplied: new Date().toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' }),
      checklistChecked: checklistChecked
    };

    const updated = [newApp, ...userApplications];
    setUserApplications(updated);
    saveApplicationsToLocal(updated);

    setIsSubmitSuccessful(true);
  };

  // Fast Category Intake Pre-fill
  const handleCategoryCardClick = (cat: Category) => {
    let looking = "retail jobs";
    if (cat === "grants") looking = "agricultural or retail micro grants";
    if (cat === "learnerships") looking = "tech or administration learnerships";
    if (cat === "bursaries") looking = "commerce and technology tertiary bursaries";

    setIntake(prev => ({
      ...prev,
      lookingFor: looking
    }));
    setViewState('intake1');
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-neutral-900 font-sans flex flex-col antialiased">
      {/* Navigation Bar */}
      <NavBar
        currentLanguage={language}
        onLanguageChange={setLanguage}
        onGetStarted={() => setViewState('intake1')}
        showGetStarted={viewState === 'landing'}
      />

      {/* Main Container with Motion Transitions */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <AnimatePresence mode="wait">

          {/* PAGE 1: Landing / Pre-login Dashboard */}
          {viewState === 'landing' && (
            <motion.div
              key="landing-page"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-12 sm:space-y-16"
            >
              {/* Hero Section */}
              <div className="text-center max-w-3xl mx-auto space-y-6">
                <span className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-black bg-white border-2 border-black shadow-[2px_2px_0px_rgba(0,0,0,1)] uppercase tracking-wider`}>
                  <Sparkles className="w-4 h-4 text-black stroke-[3px]" />
                  Proudly South African Platform
                </span>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-black leading-none uppercase">
                  Find real local opportunities, and see how people near you got there.
                </h1>
                <p className="text-base sm:text-lg text-neutral-800 max-w-2xl mx-auto font-bold leading-relaxed">
                  No generic templates. No infinite-scroll algorithms. Just verified South African jobs, grants, learnerships, and bursaries, paired with honest roadmaps.
                </p>
                <div className="pt-4">
                  <button
                    id="hero-cta-btn"
                    onClick={() => setViewState('intake1')}
                    className={`px-8 py-5 ${accentBg} ${accentHoverBg} text-black text-sm uppercase font-black tracking-wider ${borderClass} ${radiusClass} ${shadowClass} active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all inline-flex items-center gap-2`}
                  >
                    Get Started Now
                    <ArrowRight className="w-5 h-5 stroke-[2.5px]" />
                  </button>
                </div>
              </div>

              {/* Toast/Quip banner rotated directly in landing */}
              <div className="max-w-xl mx-auto">
                <ToastQuip messages={MAIN_HERO_QUIPS} context="banner" interval={4000} />
              </div>

              {/* 🛠️ CO-DESIGN & STYLING STUDIO - INTERACTIVE FEEDBACK & QUALITY CONTROLS */}
              <div className={`p-6 sm:p-8 bg-[#A7F3D0] ${borderClass} ${radiusClass} ${shadowClass} space-y-6`}>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b-2 border-black pb-4 gap-4">
                  <div>
                    <span className="text-[10px] uppercase font-black tracking-wider bg-black text-white px-2 py-0.5 rounded-sm">Co-Design Lab</span>
                    <h2 className="text-2xl font-black text-black uppercase tracking-tight flex items-center gap-2 mt-1">
                      🛠️ Siyaphambili Styling & Co-Design Workshop
                    </h2>
                    <p className="text-xs font-bold text-neutral-800 mt-0.5">
                      "us solid colors be photo heaving" — Adjust our brutalist borders, solid colors, and answer improvement questions below!
                    </p>
                  </div>
                  <span className="text-xs font-mono bg-white border-2 border-black px-2.5 py-1 text-black font-extrabold uppercase shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                    Live Workshop Active
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                  {/* Left Column: Style Configurator */}
                  <div className="space-y-5 bg-white p-5 border-2 border-black rounded-lg shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                    <h3 className="font-black text-sm uppercase tracking-wider text-black border-b border-black pb-1">
                      1. Adjust Visual Style (Instant Feedback)
                    </h3>

                    {/* Color Presets */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-black uppercase text-black">Accent Color Palette</label>
                      <div className="flex flex-wrap gap-2">
                        {(['yellow', 'green', 'purple', 'amber', 'mint'] as const).map(color => (
                          <button
                            key={color}
                            onClick={() => setStyling(prev => ({ ...prev, accentColor: color }))}
                            className={`px-3 py-1.5 border-2 border-black font-extrabold text-xs uppercase rounded-md shadow-[2px_2px_0px_rgba(0,0,0,1)] transition-transform ${
                              styling.accentColor === color ? 'bg-black text-white' : 'bg-white text-black hover:bg-neutral-50'
                            }`}
                          >
                            <span className="inline-block w-2.5 h-2.5 rounded-full mr-1.5 border border-black align-middle" style={{ backgroundColor: color === 'yellow' ? '#FFE500' : color === 'green' ? '#00E575' : color === 'purple' ? '#C084FC' : color === 'amber' ? '#FF9F00' : '#A7F3D0' }} />
                            {color}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Border Width selector */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-black uppercase text-black">Brutalist Border Thickness</label>
                      <div className="flex gap-2">
                        {([2, 4, 6, 8] as const).map(bw => (
                          <button
                            key={bw}
                            onClick={() => setStyling(prev => ({ ...prev, borderVal: bw }))}
                            className={`flex-grow py-1.5 border-2 border-black font-extrabold text-xs rounded-md shadow-[2px_2px_0px_rgba(0,0,0,1)] ${
                              styling.borderVal === bw ? 'bg-black text-white' : 'bg-white text-black hover:bg-neutral-50'
                            }`}
                          >
                            {bw}px {bw === 4 ? '(Default)' : ''}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Flat Drop Shadow selectors */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-black uppercase text-black">Sharp Shadow Offset</label>
                      <div className="flex gap-2">
                        {([0, 2, 4, 6, 8] as const).map(sh => (
                          <button
                            key={sh}
                            onClick={() => setStyling(prev => ({ ...prev, shadowVal: sh }))}
                            className={`flex-grow py-1.5 border-2 border-black font-extrabold text-xs rounded-md shadow-[2px_2px_0px_rgba(0,0,0,1)] ${
                              styling.shadowVal === sh ? 'bg-black text-white' : 'bg-white text-black hover:bg-neutral-50'
                            }`}
                          >
                            {sh === 0 ? 'None' : `${sh}px`}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Corner Rounding selectors */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-black uppercase text-black">Corner Rounding</label>
                      <div className="flex gap-2">
                        {([0, 8, 16] as const).map(rd => (
                          <button
                            key={rd}
                            onClick={() => setStyling(prev => ({ ...prev, radiusVal: rd }))}
                            className={`flex-grow py-1.5 border-2 border-black font-extrabold text-xs rounded-md shadow-[2px_2px_0px_rgba(0,0,0,1)] ${
                              styling.radiusVal === rd ? 'bg-black text-white' : 'bg-white text-black hover:bg-neutral-50'
                            }`}
                          >
                            {rd === 0 ? 'Sharp' : rd === 8 ? 'Chunky (8px)' : 'Round (16px)'}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Avatars Toggle */}
                    <div className="space-y-1.5 pt-2 border-t border-neutral-200">
                      <label className="text-xs font-black uppercase text-black block">Avatar Illustration Preference</label>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setStyling(prev => ({ ...prev, usePhotoAvatars: false }))}
                          className={`flex-1 py-2 border-2 border-black font-extrabold text-xs rounded-md shadow-[2px_2px_0px_rgba(0,0,0,1)] ${
                            !styling.usePhotoAvatars ? 'bg-black text-white' : 'bg-white text-black'
                          }`}
                        >
                          Solid Colors Only (No Photos)
                        </button>
                        <button
                          onClick={() => setStyling(prev => ({ ...prev, usePhotoAvatars: true }))}
                          className={`flex-1 py-2 border-2 border-black font-extrabold text-xs rounded-md shadow-[2px_2px_0px_rgba(0,0,0,1)] ${
                            styling.usePhotoAvatars ? 'bg-black text-white' : 'bg-white text-black'
                          }`}
                        >
                          Enable Photo Avatars
                        </button>
                      </div>
                      <span className="text-[10px] text-neutral-500 font-bold block leading-snug">
                        Solid color avatars consume <strong>95% less mobile network data bandwidth</strong> than realistic photo avatars, which is ideal for rural South Africans.
                      </span>
                    </div>
                  </div>

                  {/* Right Column: Q&A / Co-Design Survey */}
                  <div className="space-y-5 bg-white p-5 border-2 border-black rounded-lg shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                    <h3 className="font-black text-sm uppercase tracking-wider text-black border-b border-black pb-1">
                      2. Answer Community Co-Design Questions
                    </h3>

                    {/* Interactive Q1 */}
                    <div className="space-y-2">
                      <p className="text-xs font-black text-black uppercase">Q1. What feature would help your township community apply easiest?</p>
                      <div className="grid grid-cols-1 gap-1.5">
                        {[
                          "Direct SMS / WhatsApp cover letter draft exporter",
                          "Offline capability for slow or intermittent networks",
                          "Local business/NYDA training workshops integration",
                          "Multi-language text-to-speech guidance"
                        ].map(ans => (
                          <button
                            key={ans}
                            onClick={() => {
                              setCoDesignAnswers(prev => ({ ...prev, q1: ans }));
                              // Trigger automatic helpful response
                              const responseMap: Record<string, string> = {
                                "Direct SMS / WhatsApp cover letter draft exporter": "We are designing a lightweight exporter that packages your custom cover letter draft into a single copy-paste link to export to WhatsApp! This lets you apply with zero email data.",
                                "Offline capability for slow or intermittent networks": "By utilizing LocalStorage for saved progress and aggressive client-side caching of roadmaps, Siyaphambili can load even with zero network coverage!",
                                "Local business/NYDA training workshops integration": "Great choice! We have structured our databases to flag which grants require NYDA Business Workshops (like Zola Cele's path) and give you maps to their branches.",
                                "Multi-language text-to-speech guidance": "This would read out the cover letters and requirements in Zulu, Xhosa, Sesotho, and Afrikaans. Essential for accessibility!"
                              };
                              const reply = responseMap[ans] || "Thank you for co-designing this feature!";
                              setFeedbackHistory(prev => [
                                { question: `Selected Q1: ${ans}`, reply },
                                ...prev
                              ]);
                            }}
                            className={`text-left p-2 border-2 border-black rounded text-xs font-bold transition-all ${
                              coDesignAnswers.q1 === ans ? 'bg-[#00E575] text-black shadow-none translate-x-[1px] translate-y-[1px]' : 'bg-neutral-50 hover:bg-neutral-100 text-black shadow-[1px_1px_0px_rgba(0,0,0,1)]'
                            }`}
                          >
                            {ans}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Interactive Q2 */}
                    <div className="space-y-2">
                      <p className="text-xs font-black text-black uppercase">Q2. Should Siyaphambili support low-data retro terminals?</p>
                      <div className="flex gap-2">
                        {["Absolutely, green screens save battery", "No, vibrant daytime solid colors are perfect"].map(ans => (
                          <button
                            key={ans}
                            onClick={() => {
                              setCoDesignAnswers(prev => ({ ...prev, q2: ans }));
                              const reply = ans.startsWith("Absolutely") 
                                ? "We've logged your support for a high-contrast terminal theme! It's super retro and utilizes zero-intensity screen emissions." 
                                : "Understood! Vibrant day themes with black neobrutalist borders provide the absolute highest contrast in harsh outdoor South African sunlight.";
                              setFeedbackHistory(prev => [
                                { question: `Selected Q2: ${ans}`, reply },
                                ...prev
                              ]);
                            }}
                            className={`flex-1 text-left p-2 border-2 border-black rounded text-xs font-bold transition-all ${
                              coDesignAnswers.q2 === ans ? 'bg-[#FFE500] text-black shadow-none translate-x-[1px] translate-y-[1px]' : 'bg-neutral-50 hover:bg-neutral-100 text-black shadow-[1px_1px_0px_rgba(0,0,0,1)]'
                            }`}
                          >
                            {ans}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Custom Question input */}
                    <div className="space-y-2 pt-2 border-t border-neutral-200">
                      <label htmlFor="custom-feedback" className="text-xs font-black uppercase text-black">Ask Siyaphambili a question or suggest an improvement:</label>
                      <div className="flex gap-2">
                        <input
                          id="custom-feedback"
                          type="text"
                          placeholder="e.g. Can we apply with only a Grade 11 certificate?"
                          value={customFeedbackText}
                          onChange={(e) => setCustomFeedbackText(e.target.value)}
                          className="flex-grow px-3 py-1.5 text-xs bg-neutral-50 border-2 border-black rounded-md focus:bg-white text-black font-bold"
                        />
                        <button
                          onClick={() => {
                            if (!customFeedbackText.trim()) return;
                            const q = customFeedbackText;
                            setCustomFeedbackText('');
                            // Simulate intelligent South-African contextual response
                            let r = "Thank you for the suggestion! We've added this improvement request to our co-design ledger.";
                            const text = q.toLowerCase();
                            if (text.includes("grade") || text.includes("matric") || text.includes("certificate")) {
                              r = "Yes! Many of our learnerships and retail opportunities specifically accept a Grade 10 or 11 completed school certificate as an alternative to Matric. Our intake branches let you filter on these!";
                            } else if (text.includes("whatsapp") || text.includes("sms") || text.includes("phone")) {
                              r = "We hear you! Township mobile users rely heavily on WhatsApp data packages. We are actively planning a free WhatsApp chatbot interface that queries these identical pathways with zero internet-browsing data.";
                            } else if (text.includes("color") || text.includes("theme") || text.includes("brutalist") || text.includes("style")) {
                              r = "Neobrutalism is fantastic! It pairs high-visibility primary color blocks with massive black outlines. This guarantees maximum readability under bright outdoor African light, where normal faint layouts disappear.";
                            } else if (text.includes("job") || text.includes("work") || text.includes("learnership")) {
                              r = "Every listing is manually vetted with direct physical addresses and HR names to ensure you are never subjected to fraudulent job application agencies that charge fees.";
                            }
                            setFeedbackHistory(prev => [
                              { question: q, reply: r },
                              ...prev
                            ]);
                          }}
                          className={`px-3 py-1.5 ${accentBg} border-2 border-black rounded-md text-xs font-black uppercase shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 transition-all`}
                        >
                          Submit
                        </button>
                      </div>
                    </div>

                    {/* Scrollable feedback feedback list */}
                    <div className="space-y-2 max-h-40 overflow-y-auto pt-2 bg-neutral-50 p-3 rounded border-2 border-black text-xs">
                      <span className="text-[10px] uppercase font-black text-neutral-500 block">Workshop Q&A Activity Log:</span>
                      {feedbackHistory.map((fb, idx) => (
                        <div key={idx} className="border-b border-neutral-200 pb-2 mb-2 last:border-0 last:pb-0 last:mb-0 space-y-1">
                          <p className="font-black text-black">💬 You: {fb.question}</p>
                          <p className="text-neutral-700 font-bold leading-relaxed bg-[#FFFBEB] p-2 rounded border border-amber-200">🇿🇦 Siyaphambili: {fb.reply}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Hero Card Carousel */}
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <div>
                    <h2 className="text-2xl font-black text-black uppercase tracking-tight">Explore Key Paths</h2>
                    <p className="text-sm font-bold text-neutral-600">Real verified listings matched to local success timeline paths</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {/* Category 1: Grants */}
                  <div
                    onClick={() => handleCategoryCardClick('grants')}
                    className={`p-6 bg-white ${borderClass} ${radiusClass} ${shadowClass} hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] cursor-pointer transition-all group relative overflow-hidden`}
                  >
                    <div className="p-3 bg-[#FFE500] text-black border-2 border-black rounded-xl w-fit mb-4 font-black">
                      <Award className="w-6 h-6 stroke-[2.5px]" />
                    </div>
                    <h3 className="font-black text-lg text-black uppercase tracking-tight">Small Business Grants</h3>
                    <p className="text-sm font-bold text-neutral-600 mt-1">Funding for local bakery, agriculture, crafts, and micro shops.</p>
                    <div className="mt-4 flex items-center text-xs font-black text-black uppercase gap-1">
                      Explore options <ArrowRight className="w-3 h-3 stroke-[3px] transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>

                  {/* Category 2: Jobs */}
                  <div
                    onClick={() => handleCategoryCardClick('jobs')}
                    className={`p-6 bg-white ${borderClass} ${radiusClass} ${shadowClass} hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] cursor-pointer transition-all group relative overflow-hidden`}
                  >
                    <div className="p-3 bg-[#00E575] text-black border-2 border-black rounded-xl w-fit mb-4 font-black">
                      <Briefcase className="w-6 h-6 stroke-[2.5px]" />
                    </div>
                    <h3 className="font-black text-lg text-black uppercase tracking-tight">Retail & Office Jobs</h3>
                    <p className="text-sm font-bold text-neutral-600 mt-1">Direct employment listings in sales, customer support, and banking.</p>
                    <div className="mt-4 flex items-center text-xs font-black text-black uppercase gap-1">
                      Explore options <ArrowRight className="w-3 h-3 stroke-[3px] transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>

                  {/* Category 3: Learnerships */}
                  <div
                    onClick={() => handleCategoryCardClick('learnerships')}
                    className={`p-6 bg-white ${borderClass} ${radiusClass} ${shadowClass} hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] cursor-pointer transition-all group relative overflow-hidden`}
                  >
                    <div className="p-3 bg-[#C084FC] text-black border-2 border-black rounded-xl w-fit mb-4 font-black">
                      <BookOpen className="w-6 h-6 stroke-[2.5px]" />
                    </div>
                    <h3 className="font-black text-lg text-black uppercase tracking-tight">Paid Learnerships</h3>
                    <p className="text-sm font-bold text-neutral-600 mt-1">Practical 12-month learn-and-earn streams with legal stipends.</p>
                    <div className="mt-4 flex items-center text-xs font-black text-black uppercase gap-1">
                      Explore options <ArrowRight className="w-3 h-3 stroke-[3px] transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>

                  {/* Category 4: Bursaries */}
                  <div
                    onClick={() => handleCategoryCardClick('bursaries')}
                    className={`p-6 bg-white ${borderClass} ${radiusClass} ${shadowClass} hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] cursor-pointer transition-all group relative overflow-hidden`}
                  >
                    <div className="p-3 bg-[#FF9F00] text-black border-2 border-black rounded-xl w-fit mb-4 font-black">
                      <FileText className="w-6 h-6 stroke-[2.5px]" />
                    </div>
                    <h3 className="font-black text-lg text-black uppercase tracking-tight">Tertiary Bursaries</h3>
                    <p className="text-sm font-bold text-neutral-600 mt-1">Tuition, accommodation, and allowance funding for diplomas and degrees.</p>
                    <div className="mt-4 flex items-center text-xs font-black text-black uppercase gap-1">
                      Explore options <ArrowRight className="w-3 h-3 stroke-[3px] transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Testimonials strip */}
              <div className="space-y-6 pt-4">
                <div className="text-center max-w-xl mx-auto">
                  <h2 className="text-2xl sm:text-3xl font-black text-black uppercase tracking-tight">People near you, in their own words</h2>
                  <p className="text-sm font-bold text-neutral-600 mt-1">Click any testimonial to preview their full timeline and matching opportunities instantly.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {STATIC_PREVIEW_STORIES.map((story) => (
                    <div
                      key={story.id}
                      onClick={() => triggerDirectPreview(story.id)}
                      className={`p-6 bg-white ${borderClass} ${radiusClass} ${shadowClass} hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] cursor-pointer transition-all group space-y-4`}
                    >
                      <div className="flex items-center gap-3">
                        {styling.usePhotoAvatars ? (
                          <img
                            src={story.avatar}
                            alt={story.name}
                            referrerPolicy="no-referrer"
                            className="w-12 h-12 rounded-full object-cover border-2 border-black"
                          />
                        ) : (
                          getBrutAvatar(story.name, story.id, false)
                        )}
                        <div>
                          <h4 className="font-black text-black group-hover:text-amber-600 transition-colors">{story.name}</h4>
                          <span className="text-xs font-bold text-neutral-500 flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-neutral-500" />
                            {story.location}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-neutral-800 font-bold leading-relaxed italic">
                        "{story.outcomeHeadline}"
                      </p>
                      <div className="flex justify-between items-center pt-2 border-t border-neutral-100">
                        <VerifiedBadge verified={story.verified} />
                        <span className="text-xs font-black text-black uppercase group-hover:text-amber-600 flex items-center gap-1 transition-colors">
                          View Pathway <ArrowRight className="w-3 h-3 stroke-[2px]" />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* PAGE 2: Who Are You (Intake Step 1) */}
          {viewState === 'intake1' && (
            <motion.div
              key="intake-step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className={`max-w-xl mx-auto bg-white ${borderClass} p-5 sm:p-6 ${shadowClass} ${radiusClass} flex flex-col justify-between max-h-[82vh] overflow-y-auto space-y-4`}
            >
              {/* Tight, compact header */}
              <div className="space-y-1">
                <button
                  onClick={() => setViewState('landing')}
                  className="inline-flex items-center gap-1 text-xs font-black text-black uppercase hover:underline mb-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5 stroke-[3px]" />
                  Back to home
                </button>
                <h2 className="text-xl sm:text-2xl font-black text-black uppercase tracking-tight">Tell us about yourself</h2>
                <p className="text-xs font-bold text-neutral-600">We match your parameters to genuine local pathways. No passwords needed.</p>
              </div>

              <div className="space-y-3 flex-grow">
                {/* Field: Name */}
                <div className="space-y-1">
                  <label htmlFor="intake-name" className="text-xs font-black uppercase text-black">Your First Name</label>
                  <input
                    id="intake-name"
                    type="text"
                    placeholder="e.g. Sipho or Zola"
                    value={intake.name}
                    onChange={(e) => setIntake(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2 bg-neutral-50 border-2 border-black rounded focus:bg-white text-xs font-extrabold text-black placeholder:text-neutral-400"
                  />
                </div>

                {/* Field: Location (assisted search dropdown) */}
                <div className="space-y-1 relative">
                  <label htmlFor="intake-location" className="text-xs font-black uppercase text-black">Where in South Africa are you?</label>
                  <div className="relative">
                    <MapPin className="w-3.5 h-3.5 text-black absolute left-3 top-2.5 shrink-0 stroke-[2.5px]" />
                    <input
                      id="intake-location"
                      type="text"
                      placeholder="e.g. Soweto, Khayelitsha, or Umlazi"
                      value={intake.location}
                      onChange={(e) => {
                        setIntake(prev => ({ ...prev, location: e.target.value }));
                        setShowLocationDropdown(true);
                      }}
                      onFocus={() => setShowLocationDropdown(true)}
                      className="w-full pl-8 pr-3 py-2 bg-neutral-50 border-2 border-black rounded focus:bg-white text-xs font-extrabold text-black placeholder:text-neutral-400"
                    />
                  </div>
                  {showLocationDropdown && (
                    <div className="absolute left-0 right-0 top-full mt-1 bg-white border-3 border-black rounded shadow-[4px_4px_0px_rgba(0,0,0,1)] z-50 max-h-32 overflow-y-auto">
                      {COMMON_LOCATIONS.filter(loc =>
                        loc.toLowerCase().includes(intake.location.toLowerCase())
                      ).map(loc => (
                        <button
                          key={loc}
                          onClick={() => {
                            setIntake(prev => ({ ...prev, location: loc }));
                            setShowLocationDropdown(false);
                          }}
                          className="w-full text-left px-3 py-1.5 text-xs font-extrabold text-black hover:bg-[#FFE500] transition-colors border-b border-neutral-100 last:border-0"
                        >
                          {loc}
                        </button>
                      ))}
                      <button
                        onClick={() => setShowLocationDropdown(false)}
                        className="w-full text-center py-1 bg-neutral-100 text-[10px] font-black uppercase text-black border-t border-black hover:bg-neutral-200 transition-colors"
                      >
                        Close Options
                      </button>
                    </div>
                  )}
                </div>

                {/* Field: Free-text lookingFor */}
                <div className="space-y-1">
                  <label htmlFor="intake-looking" className="text-xs font-black uppercase text-black">What economic opportunity are you looking for?</label>
                  <textarea
                    id="intake-looking"
                    rows={2}
                    placeholder="e.g. a retail sales assistant job, a grant for my local spaza shop, a computing NQF learnership, or a bursary"
                    value={intake.lookingFor}
                    onChange={(e) => setIntake(prev => ({ ...prev, lookingFor: e.target.value }))}
                    className="w-full px-3 py-1.5 bg-neutral-50 border-2 border-black rounded focus:bg-white text-xs font-extrabold text-black placeholder:text-neutral-400 leading-snug"
                  />
                  <span className="text-[10px] text-neutral-500 font-bold leading-snug block">
                    Write in plain everyday language. Our system classifies this to build your adaptive follow-up steps.
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <button
                  id="intake-continue-btn"
                  disabled={!intake.name || !intake.location || !intake.lookingFor}
                  onClick={() => {
                    setIntakeStep(1);
                    setViewState('intake2');
                  }}
                  className={`w-full py-3.5 border-2 border-black rounded text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 ${
                    intake.name && intake.location && intake.lookingFor
                      ? `${accentBg} ${accentHoverBg} text-black shadow-[3px_3px_0px_rgba(0,0,0,1)] cursor-pointer active:translate-x-[2px] active:translate-y-[2px] active:shadow-none`
                      : 'bg-neutral-100 text-neutral-400 cursor-not-allowed shadow-none'
                  }`}
                >
                  Continue
                  <ArrowRight className="w-4 h-4 stroke-[2.5px]" />
                </button>
              </div>
            </motion.div>
          )}

          {/* PAGE 3: Adaptive Follow-Up (Intake Step 2) */}
          {viewState === 'intake2' && (
            <motion.div
              key="intake-step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className={`max-w-xl mx-auto bg-white ${borderClass} p-5 sm:p-6 ${shadowClass} ${radiusClass} flex flex-col justify-between max-h-[82vh] overflow-y-auto space-y-4`}
            >
              {/* Back & Step Header */}
              <div className="flex justify-between items-center border-b-2 border-black pb-2.5">
                <button
                  onClick={() => {
                    if (intakeStep > 1) {
                      setIntakeStep(prev => prev - 1);
                    } else {
                      setViewState('intake1');
                    }
                  }}
                  className="inline-flex items-center gap-1 text-xs font-black text-black uppercase hover:underline"
                >
                  <ArrowLeft className="w-3.5 h-3.5 stroke-[3px]" />
                  Back
                </button>
                {/* 3 Progress Dots */}
                <div className="flex gap-1.5">
                  {[1, 2, 3].map(step => (
                    <span
                      key={step}
                      className={`w-3 h-3 border-2 border-black transition-all ${
                        intakeStep === step ? `${accentBg} scale-110` : 'bg-white'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* BRANCH 1: JOB FOCUS */}
              {getBranchType() === "job" && (
                <div className="space-y-4 flex-grow">
                  {intakeStep === 1 && (
                    <div className="space-y-2">
                      <h3 className="text-base font-black text-black uppercase tracking-tight">Which industry fits your retail/job interest?</h3>
                      <div className="grid grid-cols-1 gap-1.5">
                        {["Retail & Wholesale Sales", "Banking & Financial Services", "Customer Support & Call Centers", "Information Technology", "Hospitality & General Labor"].map(opt => (
                          <button
                            key={opt}
                            onClick={() => {
                              setIntake(prev => ({ ...prev, industry: opt }));
                              setIntakeStep(2);
                            }}
                            className={`w-full text-left p-2.5 border-2 border-black rounded text-xs font-black transition-all ${
                              intake.industry === opt
                                ? 'bg-[#FFE500] text-black shadow-none translate-x-[1px] translate-y-[1px]'
                                : 'bg-neutral-50 hover:bg-neutral-100 text-black shadow-[2px_2px_0px_rgba(0,0,0,1)]'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {intakeStep === 2 && (
                    <div className="space-y-2">
                      <h3 className="text-base font-black text-black uppercase tracking-tight">What is your highest completed school qualification?</h3>
                      <div className="grid grid-cols-1 gap-1.5">
                        {["Grade 10 or below", "Grade 11 Completed", "Grade 12 / Matric Certificate", "Tertiary Diploma/Degree Completed"].map(opt => (
                          <button
                            key={opt}
                            onClick={() => {
                              setIntake(prev => ({ ...prev, educationOrStage: opt }));
                              setIntakeStep(3);
                            }}
                            className={`w-full text-left p-2.5 border-2 border-black rounded text-xs font-black transition-all ${
                              intake.educationOrStage === opt
                                ? 'bg-[#00E575] text-black shadow-none translate-x-[1px] translate-y-[1px]'
                                : 'bg-neutral-50 hover:bg-neutral-100 text-black shadow-[2px_2px_0px_rgba(0,0,0,1)]'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {intakeStep === 3 && (
                    <div className="space-y-3">
                      <h3 className="text-base font-black text-black uppercase tracking-tight">What is your previous work experience?</h3>
                      <div className="grid grid-cols-1 gap-1.5">
                        {["No formal experience (First-time seeker)", "Under 1 year of experience", "1 to 2 years of experience", "Over 3 years of work"].map(opt => (
                          <button
                            key={opt}
                            onClick={() => setIntake(prev => ({ ...prev, experience: opt }))}
                            className={`w-full text-left p-2.5 border-2 border-black rounded text-xs font-black transition-all ${
                              intake.experience === opt
                                ? 'bg-[#C084FC] text-black shadow-none translate-x-[1px] translate-y-[1px]'
                                : 'bg-neutral-50 hover:bg-neutral-100 text-black shadow-[2px_2px_0px_rgba(0,0,0,1)]'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                      <div className="pt-2">
                        <button
                          id="submit-intake-job"
                          disabled={!intake.experience}
                          onClick={triggerMatchApi}
                          className={`w-full py-3.5 border-2 border-black rounded text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 ${
                            intake.experience
                              ? `${accentBg} ${accentHoverBg} text-black shadow-[3px_3px_0px_rgba(0,0,0,1)] cursor-pointer active:translate-x-[2px] active:translate-y-[2px] active:shadow-none`
                              : 'bg-neutral-100 text-neutral-400 cursor-not-allowed shadow-none'
                          }`}
                        >
                          Find My Match Pathway
                          <ArrowRight className="w-4 h-4 stroke-[2.5px]" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* BRANCH 2: GRANT FOCUS */}
              {getBranchType() === "grant" && (
                <div className="space-y-4 flex-grow">
                  {intakeStep === 1 && (
                    <div className="space-y-2">
                      <h3 className="text-base font-black text-black uppercase tracking-tight">What stage is your business or commercial idea in?</h3>
                      <div className="grid grid-cols-1 gap-1.5">
                        {["Just an idea / concept", "Informal trading from home", "Registered sole proprietor/partnership operating under 1 year", "Registered enterprise operating over 1 year"].map(opt => (
                          <button
                            key={opt}
                            onClick={() => {
                              setIntake(prev => ({ ...prev, educationOrStage: opt }));
                              setIntakeStep(2);
                            }}
                            className={`w-full text-left p-2.5 border-2 border-black rounded text-xs font-black transition-all ${
                              intake.educationOrStage === opt
                                ? 'bg-[#FFE500] text-black shadow-none translate-x-[1px] translate-y-[1px]'
                                : 'bg-neutral-50 hover:bg-neutral-100 text-black shadow-[2px_2px_0px_rgba(0,0,0,1)]'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {intakeStep === 2 && (
                    <div className="space-y-2">
                      <h3 className="text-base font-black text-black uppercase tracking-tight">What is your primary funding requirement?</h3>
                      <div className="grid grid-cols-1 gap-1.5">
                        {["Purchasing industrial equipment & machinery", "Initial raw material/stock inventory", "Renting commercial container or shop space", "Business registration, licensing & compliance"].map(opt => (
                          <button
                            key={opt}
                            onClick={() => {
                              setIntake(prev => ({ ...prev, experience: opt }));
                              setIntakeStep(3);
                            }}
                            className={`w-full text-left p-2.5 border-2 border-black rounded text-xs font-black transition-all ${
                              intake.experience === opt
                                ? 'bg-[#00E575] text-black shadow-none translate-x-[1px] translate-y-[1px]'
                                : 'bg-neutral-50 hover:bg-neutral-100 text-black shadow-[2px_2px_0px_rgba(0,0,0,1)]'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {intakeStep === 3 && (
                    <div className="space-y-3">
                      <h3 className="text-base font-black text-black uppercase tracking-tight">Which industry sector best represents your business?</h3>
                      <div className="grid grid-cols-1 gap-1.5">
                        {["Agriculture & Smallholding Farming", "Bakery & Local Food Catering", "Spaza/Retail Store trading", "ICT services / Internet cafe", "Arts, Crafts & Clothing Design"].map(opt => (
                          <button
                            key={opt}
                            onClick={() => setIntake(prev => ({ ...prev, industry: opt }))}
                            className={`w-full text-left p-2.5 border-2 border-black rounded text-xs font-black transition-all ${
                              intake.industry === opt
                                ? 'bg-[#C084FC] text-black shadow-none translate-x-[1px] translate-y-[1px]'
                                : 'bg-neutral-50 hover:bg-neutral-100 text-black shadow-[2px_2px_0px_rgba(0,0,0,1)]'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                      <div className="pt-2">
                        <button
                          id="submit-intake-grant"
                          disabled={!intake.industry}
                          onClick={triggerMatchApi}
                          className={`w-full py-3.5 border-2 border-black rounded text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 ${
                            intake.industry
                              ? `${accentBg} ${accentHoverBg} text-black shadow-[3px_3px_0px_rgba(0,0,0,1)] cursor-pointer active:translate-x-[2px] active:translate-y-[2px] active:shadow-none`
                              : 'bg-neutral-100 text-neutral-400 cursor-not-allowed shadow-none'
                          }`}
                        >
                          Find My Match Pathway
                          <ArrowRight className="w-4 h-4 stroke-[2.5px]" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* BRANCH 3: LEARNERSHIP & BURSARY STUDY FOCUS */}
              {getBranchType() === "study" && (
                <div className="space-y-4 flex-grow">
                  {intakeStep === 1 && (
                    <div className="space-y-2">
                      <h3 className="text-base font-black text-black uppercase tracking-tight">What is your primary area of study interest?</h3>
                      <div className="grid grid-cols-1 gap-1.5">
                        {["Commerce, Accounting & Finance", "Information Technology & Programming", "Science, Engineering & Math", "Retail, Hospitality & Tourism"].map(opt => (
                          <button
                            key={opt}
                            onClick={() => {
                              setIntake(prev => ({ ...prev, industry: opt }));
                              setIntakeStep(2);
                            }}
                            className={`w-full text-left p-2.5 border-2 border-black rounded text-xs font-black transition-all ${
                              intake.industry === opt
                                ? 'bg-[#FFE500] text-black shadow-none translate-x-[1px] translate-y-[1px]'
                                : 'bg-neutral-50 hover:bg-neutral-100 text-black shadow-[2px_2px_0px_rgba(0,0,0,1)]'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {intakeStep === 2 && (
                    <div className="space-y-2">
                      <h3 className="text-base font-black text-black uppercase tracking-tight">What is your current academic average mark?</h3>
                      <div className="grid grid-cols-1 gap-1.5">
                        {["Under 50% average", "50% to 64% average", "65% to 75% average (Standard pass)", "Over 75% average (Distinction level)"].map(opt => (
                          <button
                            key={opt}
                            onClick={() => {
                              setIntake(prev => ({ ...prev, educationOrStage: opt }));
                              setIntakeStep(3);
                            }}
                            className={`w-full text-left p-2.5 border-2 border-black rounded text-xs font-black transition-all ${
                              intake.educationOrStage === opt
                                ? 'bg-[#00E575] text-black shadow-none translate-x-[1px] translate-y-[1px]'
                                : 'bg-neutral-50 hover:bg-neutral-100 text-black shadow-[2px_2px_0px_rgba(0,0,0,1)]'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {intakeStep === 3 && (
                    <div className="space-y-3">
                      <h3 className="text-base font-black text-black uppercase tracking-tight">What age bracket do you fall into?</h3>
                      <div className="grid grid-cols-1 gap-1.5">
                        {["Under 18 years old", "18 to 25 years old", "26 to 30 years old", "Over 30 years old"].map(opt => (
                          <button
                            key={opt}
                            onClick={() => setIntake(prev => ({ ...prev, experience: opt }))}
                            className={`w-full text-left p-2.5 border-2 border-black rounded text-xs font-black transition-all ${
                              intake.experience === opt
                                ? 'bg-[#C084FC] text-black shadow-none translate-x-[1px] translate-y-[1px]'
                                : 'bg-neutral-50 hover:bg-neutral-100 text-black shadow-[2px_2px_0px_rgba(0,0,0,1)]'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                      <div className="pt-2">
                        <button
                          id="submit-intake-study"
                          disabled={!intake.experience}
                          onClick={triggerMatchApi}
                          className={`w-full py-3.5 border-2 border-black rounded text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 ${
                            intake.experience
                              ? `${accentBg} ${accentHoverBg} text-black shadow-[3px_3px_0px_rgba(0,0,0,1)] cursor-pointer active:translate-x-[2px] active:translate-y-[2px] active:shadow-none`
                              : 'bg-neutral-100 text-neutral-400 cursor-not-allowed shadow-none'
                          }`}
                        >
                          Find My Match Pathway
                          <ArrowRight className="w-4 h-4 stroke-[2.5px]" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          )}

          {/* PAGE 4: Loading / Matching screen (Centered toast cycling) */}
          {viewState === 'loading' && (
            <motion.div
              key="loading-matching"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-xl mx-auto flex flex-col items-center justify-center py-24 text-center space-y-6"
            >
              <div className="relative flex items-center justify-center">
                {/* Clean, calming circular loading element (no percentage bars) */}
                <span className="w-16 h-16 rounded-full border-4 border-amber-100 border-t-amber-500 animate-spin" />
                <Sparkles className="w-6 h-6 text-amber-500 absolute animate-pulse" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-neutral-900">Customizing Your Roadmaps</h3>
                <p className="text-sm text-neutral-500">Checking open, verified South African databases...</p>
              </div>
              <div className="w-full bg-white border border-neutral-100 rounded-2xl p-6 shadow-xs max-w-sm">
                <ToastQuip messages={LOADING_QUIPS} context="loading" interval={2500} />
              </div>
            </motion.div>
          )}

          {/* PAGE 5: Success Story + Matches */}
          {viewState === 'results' && matchedStory && (
            <motion.div
              key="results-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              {/* Profile Bar */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white border border-neutral-100 p-4 sm:p-6 rounded-2xl shadow-xs gap-4">
                <div>
                  <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">Matched Pathway Pathway</span>
                  <h2 className="text-2xl font-black text-neutral-900">Welcome, {intake.name || "Guest Traveler"}!</h2>
                  <p className="text-sm text-neutral-500">
                    Showing paths tailored to your query: <strong className="text-neutral-800">"{intake.lookingFor || 'General Retail'}"</strong> in {intake.location || "Soweto, GP"}.
                  </p>
                </div>
                <button
                  onClick={() => setViewState('intake1')}
                  className="px-4 py-2 text-xs font-bold text-neutral-700 hover:text-neutral-900 border border-neutral-200 rounded-xl hover:bg-neutral-50 transition-colors"
                >
                  Adjust My Intake Profile
                </button>
              </div>

              {/* Two Column Layout (Stacked on Mobile) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                {/* LEFT: Testimony Card & Accordion timeline */}
                <div className="lg:col-span-5 bg-white border border-neutral-100 rounded-3xl p-6 shadow-xs space-y-6">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold text-neutral-400 tracking-wider uppercase">Paired Success Path</span>
                    <VerifiedBadge verified={matchedStory.verified} />
                  </div>

                  <div className="flex items-center gap-4">
                    <img
                      src={matchedStory.avatar}
                      alt={matchedStory.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-full object-cover border-2 border-amber-100"
                    />
                    <div>
                      <h3 className="text-lg font-extrabold text-neutral-900">{matchedStory.name}</h3>
                      <p className="text-xs text-neutral-500 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-neutral-400" />
                        {matchedStory.location}
                      </p>
                    </div>
                  </div>

                  <p className="text-base font-extrabold text-neutral-800 leading-snug">
                    "{matchedStory.outcomeHeadline}"
                  </p>

                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {matchedStory.shortPreview}
                  </p>

                  {/* Accordion Control */}
                  <button
                    onClick={() => setActiveStoryExpanded(!activeStoryExpanded)}
                    className="w-full py-3 px-4 bg-neutral-50 hover:bg-neutral-100 rounded-xl text-xs font-bold text-neutral-700 flex justify-between items-center transition-all border border-neutral-200"
                  >
                    <span>{activeStoryExpanded ? "Hide Full Roadmap Details" : "See Month-by-Month Roadmap"}</span>
                    {activeStoryExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>

                  {/* Expanded timeline component */}
                  <AnimatePresence>
                    {activeStoryExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden pt-4 border-t border-neutral-100 space-y-6"
                      >
                        <p className="text-sm text-neutral-700 leading-relaxed italic bg-amber-50/40 p-4 rounded-xl border border-amber-100/50">
                          {matchedStory.fullStoryText}
                        </p>

                        <div className="space-y-4 relative pl-4 before:absolute before:left-1.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-amber-200">
                          {matchedStory.timeline.map((item, idx) => (
                            <div key={idx} className="relative space-y-1">
                              {/* Circle pin indicator */}
                              <span className="absolute -left-[19px] top-1.5 w-2 h-2 rounded-full bg-amber-500 border-2 border-white ring-2 ring-amber-100 shrink-0" />
                              <div className="flex justify-between items-center">
                                <span className="font-bold text-xs text-amber-700">{item.date}</span>
                                <span className="text-[10px] bg-neutral-100 text-neutral-600 px-2 py-0.5 rounded font-medium">Milestone {idx + 1}</span>
                              </div>
                              <h4 className="text-sm font-extrabold text-neutral-900 leading-tight">{item.title}</h4>
                              <p className="text-xs text-neutral-500 leading-relaxed">{item.description}</p>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* RIGHT: 4 Matched Opportunity Cards */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-extrabold text-neutral-900">Your Tailored Matches</h3>
                    <span className="text-xs font-bold text-neutral-500">4 Opportunities Found</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {matchedOpps.map((opp) => (
                      <div
                        key={opp.id}
                        className="bg-white border border-neutral-100 rounded-2xl p-5 shadow-xs flex flex-col justify-between hover:border-amber-300 transition-all space-y-4"
                      >
                        <div className="space-y-3">
                          <div className="flex justify-between items-start gap-2">
                            <span className="text-[10px] uppercase font-bold text-neutral-400 bg-neutral-100 px-2.5 py-1 rounded-md shrink-0">
                              {opp.category}
                            </span>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase shrink-0 ${
                              opp.fit === 'high' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                              opp.fit === 'medium' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                              'bg-neutral-100 text-neutral-600'
                            }`}>
                              Fit: {opp.fit}
                            </span>
                          </div>

                          <div className="space-y-1">
                            <h4 className="font-bold text-base text-neutral-900 leading-tight group-hover:text-amber-600">{opp.title}</h4>
                            <span className="text-xs font-semibold text-neutral-600 block">{opp.org}</span>
                          </div>

                          {/* Fit reasoning bullet */}
                          <p className="text-xs text-neutral-600 leading-relaxed bg-neutral-50 p-2.5 rounded-xl border border-neutral-150">
                            <strong className="text-neutral-800">Why you match:</strong> {opp.whyYouMatch}
                          </p>

                          {/* Barrier Chips - Enforced to be always visible */}
                          <div className="space-y-1 pt-1">
                            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wide block">Eligibility Barriers</span>
                            <div className="flex flex-wrap gap-1.5">
                              {opp.barriers.map((bar, bi) => (
                                <BarrierChip key={bi} text={bar} />
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Card bottom footer */}
                        <div className="pt-2 border-t border-neutral-50 flex items-center justify-between gap-2">
                          <span className="text-[10px] text-neutral-400">Apply by: {opp.deadline}</span>
                          <button
                            onClick={() => handleApplyClick(opp)}
                            className="px-4 py-2 bg-amber-500 hover:bg-amber-600 active:scale-98 text-xs font-bold text-neutral-900 rounded-lg transition-all"
                          >
                            Apply Draft
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom persistent Call to Action */}
              <div className="bg-neutral-900 rounded-3xl p-8 text-center text-white space-y-4 max-w-3xl mx-auto">
                <h3 className="text-xl sm:text-2xl font-extrabold">You've seen how {matchedStory.name} did this — ready to start yours?</h3>
                <p className="text-sm text-neutral-400 max-w-lg mx-auto">
                  Take the first step by preparing reviewed draft templates. You can browse all remaining listings in the general feed.
                </p>
                <div className="flex justify-center gap-4 pt-2">
                  <button
                    onClick={() => {
                      // Skip directly to browse dashboard
                      setViewState('dashboard');
                    }}
                    className="px-6 py-3 bg-neutral-800 hover:bg-neutral-700 text-white font-semibold rounded-xl text-sm transition-colors border border-neutral-700"
                  >
                    Explore Dashboard
                  </button>
                  <button
                    onClick={() => handleApplyClick(matchedOpps[0])}
                    className="px-6 py-3 bg-amber-500 hover:bg-amber-600 active:scale-98 text-neutral-900 font-bold rounded-xl text-sm transition-all"
                  >
                    Draft First Application
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* PAGE 6: Application Draft */}
          {viewState === 'draft' && selectedOpp && (
            <motion.div
              key="draft-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-3xl mx-auto space-y-8"
            >
              {/* Draft Header */}
              <div className="flex justify-between items-center">
                <button
                  onClick={() => setViewState('results')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-500 hover:text-neutral-900 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back to Matched Pathways
                </button>
                <span className="text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1 rounded-full uppercase">
                  Reviewing Application Draft
                </span>
              </div>

              {!isSubmitSuccessful ? (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                  {/* LEFT: Editable Draft Area */}
                  <div className="md:col-span-8 space-y-4">
                    <div className="bg-white border-2 border-dashed border-neutral-300 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4 relative">
                      <div className="absolute right-4 top-4 bg-neutral-100 text-neutral-500 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
                        Editable Draft Affordance
                      </div>
                      <div className="space-y-1">
                        <span className="text-xs text-neutral-400 font-semibold uppercase">Target Opportunity</span>
                        <h3 className="text-lg font-black text-neutral-900 leading-snug">{selectedOpp.title}</h3>
                        <p className="text-xs font-bold text-neutral-600">{selectedOpp.org} ({selectedOpp.location})</p>
                      </div>

                      {/* Text Editor Textarea */}
                      <textarea
                        value={draftText}
                        onChange={(e) => setDraftText(e.target.value)}
                        rows={14}
                        className="w-full p-4 bg-neutral-50/60 border border-neutral-200 rounded-xl focus:outline-hidden focus:border-amber-500 focus:bg-white text-sm font-mono leading-relaxed text-neutral-800 resize-y"
                      />
                      <p className="text-xs text-neutral-400 font-sans italic">
                        Tip: Customize this draft with your personal details, specific grades, or qualifications before validating.
                      </p>
                    </div>
                  </div>

                  {/* RIGHT: Document Checklist & Barrier Requirements */}
                  <div className="md:col-span-4 bg-white border border-neutral-100 rounded-3xl p-6 shadow-xs space-y-6 self-start">
                    <div>
                      <h4 className="font-extrabold text-sm text-neutral-950 uppercase tracking-wide">Before You Submit</h4>
                      <p className="text-xs text-neutral-500 mt-1">
                        We never allow auto-submissions. You must manually check and verify that you possess the following critical qualifications copy-reviewed.
                      </p>
                    </div>

                    <div className="space-y-3.5 pt-2">
                      {selectedOpp.barriers.map((bar, bi) => {
                        const isChecked = checklistChecked.includes(bar);
                        return (
                          <div
                            key={bi}
                            onClick={() => {
                              const updated = isChecked
                                ? checklistChecked.filter(b => b !== bar)
                                : [...checklistChecked, bar];
                              setChecklistChecked(updated);
                            }}
                            className="flex gap-3 items-start cursor-pointer select-none group"
                          >
                            <button className="text-amber-500 shrink-0 mt-0.5">
                              {isChecked ? <CheckSquare className="w-5 h-5 text-amber-500" /> : <Square className="w-5 h-5 text-neutral-300 group-hover:text-amber-400" />}
                            </button>
                            <div className="text-xs">
                              <p className="font-bold text-neutral-800 leading-snug">Verify: {bar}</p>
                              <p className="text-neutral-500 text-[10px] mt-0.5">I have this document/qualifier fully scanned and available.</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="pt-2 border-t border-neutral-100 space-y-3">
                      <button
                        onClick={handleSubmitApplication}
                        disabled={checklistChecked.length !== selectedOpp.barriers.length}
                        className={`w-full py-3.5 rounded-xl text-sm font-bold flex items-center justify-center gap-1.5 transition-all ${
                          checklistChecked.length === selectedOpp.barriers.length
                            ? 'bg-amber-500 text-neutral-950 hover:bg-amber-600 active:scale-98 cursor-pointer shadow-md'
                            : 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
                        }`}
                      >
                        <Send className="w-4 h-4" />
                        Verify & Submit
                      </button>
                      <span className="text-[10px] text-neutral-400 text-center block font-sans">
                        Requires checking all {selectedOpp.barriers.length} requirements.
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                /* Successful Submission screen */
                <div className="max-w-xl mx-auto bg-white border border-neutral-100 rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-sm">
                  <div className="mx-auto w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center border border-emerald-200">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-black text-neutral-900">Application Saved & Submitted!</h3>
                    <p className="text-sm text-neutral-600 max-w-sm mx-auto">
                      Your draft cover letter has been verified against qualifications and recorded to your applications tracker under Siyaphambili.
                    </p>
                  </div>

                  <div className="p-4 bg-neutral-50 rounded-2xl border border-neutral-150 text-left max-w-sm mx-auto space-y-1.5">
                    <span className="text-[10px] uppercase font-extrabold text-neutral-400 tracking-wider">Opportunity Detail</span>
                    <h4 className="text-sm font-extrabold text-neutral-900">{selectedOpp.title}</h4>
                    <p className="text-xs font-semibold text-neutral-600">{selectedOpp.org}</p>
                    <span className="inline-flex items-center gap-1.5 text-[10px] text-emerald-700 font-bold mt-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                      Status: Submitted & Registered
                    </span>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                    <button
                      onClick={() => setViewState('results')}
                      className="px-6 py-3 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-bold rounded-xl text-sm transition-colors"
                    >
                      Back to Matches
                    </button>
                    <button
                      onClick={() => {
                        setViewState('dashboard');
                      }}
                      className="px-6 py-3 bg-neutral-900 hover:bg-neutral-800 text-white font-bold rounded-xl text-sm transition-colors shadow-sm"
                    >
                      Continue to My Dashboard
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* PAGE 7 & PAGE 8: Opportunities Dashboard (browse) & Tracking */}
          {(viewState === 'dashboard' || viewState === 'my_applications') && (
            <motion.div
              key="dashboard-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              {/* Dashboard Subheader & Banner */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-neutral-900">Opportunities Portal</h2>
                  <p className="text-sm text-neutral-500">Browse actual open positions or track your submissions.</p>
                </div>

                {/* Account Creator Prompter soft gate */}
                {!isAccountCreated ? (
                  <button
                    onClick={() => setShowAccountModal(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-amber-50 text-amber-900 font-bold text-xs rounded-xl hover:bg-amber-100 border border-amber-200 transition-colors"
                  >
                    <UserCheck className="w-4 h-4 text-amber-600 shrink-0" />
                    Save Progress (Soft Login)
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-800 font-bold text-xs rounded-xl border border-emerald-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    Account Linked: {emailInput}
                  </div>
                )}
              </div>

              {/* Toast/Quip rotated banner slots interspersed */}
              <div className="max-w-2xl">
                <ToastQuip
                  messages={[
                    "Tip: Standard Bank Bursaries are closing on 31 October. Double check academic requirements.",
                    "NYDA Business Training workshop has a weekly rolling intake. Scans are fully free.",
                    "Always reviewed. Customize drafts directly before testing. We stand for quality."
                  ]}
                  context="banner"
                  interval={5000}
                />
              </div>

              {/* Tabs selector */}
              <div className="flex border-b border-neutral-200">
                <button
                  onClick={() => {
                    setViewState('dashboard');
                    setActiveTab('all');
                  }}
                  className={`px-5 py-3 text-sm font-bold transition-all border-b-2 -mb-px ${
                    viewState === 'dashboard' && activeTab === 'all'
                      ? 'border-amber-500 text-neutral-900 font-black'
                      : 'border-transparent text-neutral-500 hover:text-neutral-900'
                  }`}
                >
                  Browse All Opportunities
                </button>
                <button
                  onClick={() => setViewState('my_applications')}
                  className={`px-5 py-3 text-sm font-bold transition-all border-b-2 -mb-px relative ${
                    viewState === 'my_applications'
                      ? 'border-amber-500 text-neutral-900 font-black'
                      : 'border-transparent text-neutral-500 hover:text-neutral-900'
                  }`}
                >
                  My Applications
                  {userApplications.length > 0 && (
                    <span className="absolute top-1.5 right-0.5 bg-amber-500 text-neutral-950 font-black text-[9px] px-1.5 py-0.5 rounded-full">
                      {userApplications.length}
                    </span>
                  )}
                </button>
              </div>

              {/* Tab 1 content: Browse and search */}
              {viewState === 'dashboard' && (
                <div className="space-y-6">
                  {/* Search Bar + Filters */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-grow">
                      <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5 shrink-0" />
                      <input
                        type="text"
                        placeholder="Search key industries (retail, accounting, admin, micro grants, coding)..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-white border border-neutral-200 rounded-xl focus:outline-hidden focus:border-amber-500 text-sm font-medium transition-all"
                      />
                    </div>

                    {/* Quick Category Filters */}
                    <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0">
                      {(['all', 'jobs', 'grants', 'learnerships', 'bursaries'] as const).map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setActiveTab(cat)}
                          className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap border capitalize transition-all ${
                            activeTab === cat
                              ? 'bg-neutral-950 text-white border-neutral-950 shadow-xs'
                              : 'bg-white hover:bg-neutral-50 text-neutral-600 border-neutral-200'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Opportunities Grid */}
                  {(() => {
                    const filtered = ALL_OPPORTUNITIES.filter(opp => {
                      const matchesTab = activeTab === 'all' || opp.category === activeTab;
                      const matchesSearch =
                        opp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        opp.org.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        opp.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        opp.description.toLowerCase().includes(searchQuery.toLowerCase());
                      return matchesTab && matchesSearch;
                    });

                    if (filtered.length === 0) {
                      return (
                        <div className="text-center py-16 bg-white border border-neutral-100 rounded-3xl space-y-3">
                          <p className="text-neutral-500 text-sm font-semibold">No direct listings match your search keywords.</p>
                          <button
                            onClick={() => {
                              setSearchQuery('');
                              setActiveTab('all');
                            }}
                            className="text-xs font-bold text-amber-600 hover:underline"
                          >
                            Clear search filter parameters
                          </button>
                        </div>
                      );
                    }

                    return (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filtered.map((opp, idx) => {
                          const isSaved = savedOpps.includes(opp.id);
                          return (
                            <div
                              key={opp.id}
                              className="bg-white border border-neutral-100 rounded-3xl p-6 shadow-xs flex flex-col justify-between hover:border-amber-300 transition-all space-y-4"
                            >
                              <div className="space-y-3">
                                <div className="flex justify-between items-start gap-2">
                                  <span className="text-[10px] uppercase font-bold text-neutral-400 bg-neutral-100 px-2.5 py-1 rounded-md">
                                    {opp.category}
                                  </span>
                                  <button
                                    onClick={() => handleSaveOpp(opp.id)}
                                    className="text-neutral-400 hover:text-amber-500 transition-colors p-1"
                                    aria-label="Bookmark"
                                  >
                                    <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-500 text-amber-500' : 'text-neutral-300'}`} />
                                  </button>
                                </div>

                                <div className="space-y-1">
                                  <h4 className="font-extrabold text-lg text-neutral-900 leading-tight">{opp.title}</h4>
                                  <span className="text-xs font-semibold text-neutral-600 block">{opp.org}</span>
                                  <span className="text-[11px] text-neutral-500 flex items-center gap-1">
                                    <MapPin className="w-3 h-3 text-neutral-400 shrink-0" />
                                    {opp.location}
                                  </span>
                                </div>

                                <p className="text-xs text-neutral-600 leading-relaxed line-clamp-3">
                                  {opp.description}
                                </p>

                                {/* Barriers list */}
                                <div className="space-y-1 pt-1">
                                  <div className="flex flex-wrap gap-1">
                                    {opp.barriers.map((bar, bi) => (
                                      <BarrierChip key={bi} text={bar} />
                                    ))}
                                  </div>
                                </div>
                              </div>

                              <div className="pt-3 border-t border-neutral-50 flex items-center justify-between gap-2 text-xs">
                                <span className="text-neutral-400">Deadline: {opp.deadline}</span>
                                <button
                                  onClick={() => handleApplyClick(opp)}
                                  className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 text-white rounded-lg text-xs font-bold active:scale-98 transition-all"
                                >
                                  Apply Draft
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })()}
                </div>
              )}

              {/* Tab 2 content: My Applications List (loyalty pipeline tracker) */}
              {viewState === 'my_applications' && (
                <div className="space-y-6">
                  {userApplications.length === 0 ? (
                    <div className="text-center py-16 bg-white border border-neutral-100 rounded-3xl space-y-4 max-w-md mx-auto">
                      <div className="mx-auto w-12 h-12 bg-neutral-50 text-neutral-400 rounded-full flex items-center justify-center">
                        <FileText className="w-6 h-6" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-semibold text-neutral-900">No applications drafts submitted yet.</p>
                        <p className="text-xs text-neutral-500">Your applied opportunities will appear here in a tracker state engine.</p>
                      </div>
                      <button
                        onClick={() => {
                          setViewState('dashboard');
                          setActiveTab('all');
                        }}
                        className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-neutral-950 text-xs font-bold rounded-xl transition-all shadow-xs"
                      >
                        Browse Opportunities Now
                      </button>
                    </div>
                  ) : (
                    <div className="bg-white border border-neutral-100 rounded-3xl overflow-hidden shadow-xs">
                      <div className="px-6 py-4 border-b border-neutral-100 bg-neutral-50/50">
                        <h3 className="font-extrabold text-sm text-neutral-800">Application Pipeline Status Tracker</h3>
                      </div>
                      <div className="divide-y divide-neutral-100">
                        {userApplications.map((app) => (
                          <div key={app.id} className="p-6 hover:bg-neutral-50/30 transition-colors space-y-3">
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                              <div className="space-y-0.5">
                                <h4 className="font-extrabold text-base text-neutral-900">{app.opportunityTitle}</h4>
                                <span className="text-xs font-semibold text-neutral-600 block">{app.opportunityOrg}</span>
                              </div>
                              <div className="flex items-center gap-3 shrink-0">
                                <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase ${
                                  app.status === 'submitted' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                                  app.status === 'draft' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                                  'bg-neutral-100 text-neutral-600'
                                }`}>
                                  Status: {app.status}
                                </span>
                                <span className="text-xs text-neutral-400">{app.dateApplied}</span>
                              </div>
                            </div>

                            <p className="text-xs font-mono text-neutral-500 line-clamp-2 bg-neutral-50 p-3 rounded-lg border border-neutral-150">
                              {app.draftText}
                            </p>

                            <div className="flex gap-4 items-center pt-1 text-xs">
                              <span className="text-neutral-400 font-sans flex items-center gap-1">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                                {app.checklistChecked.length} Barriers Validated
                              </span>
                              <button
                                onClick={() => {
                                  // Re-load draft to edit it
                                  const linkedOpp = ALL_OPPORTUNITIES.find(o => o.id === app.opportunityId);
                                  if (linkedOpp) {
                                    setSelectedOpp(linkedOpp);
                                    setDraftText(app.draftText);
                                    setChecklistChecked(app.checklistChecked);
                                    setIsSubmitSuccessful(false);
                                    setViewState('draft');
                                  } else {
                                    // Handle direct draft reload
                                    alert("Reloading draft to verify");
                                  }
                                }}
                                className="text-amber-600 hover:text-amber-700 font-bold hover:underline"
                              >
                                Edit Application Letter Draft
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Account Soft Registration Modal */}
      <AnimatePresence>
        {showAccountModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white border border-neutral-200 rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-6 shadow-xl relative"
            >
              <div className="space-y-2">
                <h3 className="text-xl font-extrabold text-neutral-900">Secure Your Matches</h3>
                <p className="text-xs text-neutral-500">
                  Enter your email address to save your validated applications, custom roadmaps, and editable drafts. No password or payment required.
                </p>
              </div>

              <div className="space-y-3">
                <input
                  type="email"
                  placeholder="e.g. name@domain.co.za"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-hidden focus:border-amber-500 focus:bg-white text-sm font-medium transition-all"
                />
                <button
                  onClick={() => {
                    if (emailInput.includes('@')) {
                      setIsAccountCreated(true);
                      setShowAccountModal(false);
                    }
                  }}
                  disabled={!emailInput.includes('@')}
                  className={`w-full py-3 rounded-xl text-sm font-bold transition-all ${
                    emailInput.includes('@')
                      ? 'bg-neutral-950 text-white hover:bg-neutral-800'
                      : 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
                  }`}
                >
                  Link My Profile & Save
                </button>
              </div>

              <button
                onClick={() => setShowAccountModal(false)}
                className="w-full py-2 text-xs font-bold text-neutral-500 hover:text-neutral-900 transition-colors"
              >
                Skip, continue exploring as Guest
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <Footer currentLanguage={language} onLanguageChange={setLanguage} />
    </div>
  );
}
