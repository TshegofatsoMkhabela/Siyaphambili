import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Standard South African opportunities database
const ALL_OPPORTUNITIES = [
  {
    id: "opp_shoprite_sales",
    title: "Retail Sales Assistant",
    org: "Shoprite Group",
    category: "jobs",
    location: "Soweto, Johannesburg",
    description: "Join the retail team as a Sales Assistant. Responsibilities include customer service, stock packing, and till operation. Training is provided on the job.",
    barriers: ["Matric Certificate required", "Must be willing to stand for long hours", "Clear criminal record"],
    fit: "high",
    deadline: "2026-08-15"
  },
  {
    id: "opp_capitec_agent",
    title: "Client Service Consultant",
    org: "Capitec Bank",
    category: "jobs",
    location: "Khayelitsha, Cape Town",
    description: "Help customers with digital banking, account queries, and card issues. Looking for friendly individuals who are eager to learn.",
    barriers: ["Fluent in English & 1 local language (e.g. isiXhosa)", "Matric with pure Math or Accounting preferred", "Basic computer literacy"],
    fit: "medium",
    deadline: "2026-07-30"
  },
  {
    id: "opp_nyda_micro",
    title: "Youth Micro-Enterprise Grant",
    org: "National Youth Development Agency (NYDA)",
    category: "grants",
    location: "Nationwide (All Provinces)",
    description: "A developmental grant for young entrepreneurs to establish or expand micro-enterprises. Covers equipment, materials, and business training.",
    barriers: ["Age 18-35 only", "100% South African owned business", "Requires completion of NYDA entrepreneurship training"],
    fit: "high",
    deadline: "Ongoing"
  },
  {
    id: "opp_agri_support",
    title: "Smallholder Farmers Grant",
    org: "Department of Agriculture, Land Reform & Rural Development",
    category: "grants",
    location: "Polokwane, Limpopo",
    description: "Capital grant support for small-scale farmers to purchase farming inputs, seeds, fertilizers, and simple water irrigation systems.",
    barriers: ["Proof of access to land (lease or title deed)", "Farming business registration certificate", "South African ID Required"],
    fit: "medium",
    deadline: "2026-09-01"
  },
  {
    id: "opp_tfg_learn",
    title: "Business Administration Learnership",
    org: "TFG (The Foschini Group)",
    category: "learnerships",
    location: "Umlazi, Durban",
    description: "An NQF Level 3 Learnership in Business Administration. Includes classroom-based training and practical store work. Stipend of R4,500/month.",
    barriers: ["Unemployed South African citizen", "Aged 18-30", "Grade 12/Matric with no previous learnerships completed"],
    fit: "high",
    deadline: "2026-07-25"
  },
  {
    id: "opp_altron_sys",
    title: "Systems Development NQF 5 Learnership",
    org: "Altron Group",
    category: "learnerships",
    location: "Midrand, Johannesburg",
    description: "Fast-track your tech career with a 12-month learnership in software development. Covers HTML/CSS, JavaScript, and database concepts. Stipend of R5,000/month.",
    barriers: ["Matric with pure Math (>50%) or IT", "Basic coding knowledge (self-taught is fine)", "Aged 18-34"],
    fit: "high",
    deadline: "2026-08-10"
  },
  {
    id: "opp_standard_bursary",
    title: "Standard Bank Group Bursary",
    org: "Standard Bank",
    category: "bursaries",
    location: "Nationwide (All Provinces)",
    description: "Full-coverage bursary for undergraduate students in Commerce, Science, Engineering, or Technology. Includes tuition, accommodation, and a book allowance.",
    barriers: ["Minimum 65% academic average", "South African citizen under 30", "Proven financial need"],
    fit: "medium",
    deadline: "2026-10-31"
  },
  {
    id: "opp_saica_bursary",
    title: "Thuthuka Bursary Fund",
    org: "SAICA (Chartered Accountants)",
    category: "bursaries",
    location: "Nationwide (All Provinces)",
    description: "Premier bursary for aspiring Chartered Accountants (CA). Covers tuition, accommodation, meals, and academic support workshops.",
    barriers: ["Must study BCom Accounting (CA-stream)", "Maths mark > 60% in Matric (standard/pure Math, not Lit)", "Provable financial need"],
    fit: "low",
    deadline: "2026-08-31"
  },
  {
    id: "opp_vodacom_tech",
    title: "Technology Internship Programme",
    org: "Vodacom South Africa",
    category: "jobs",
    location: "Pretoria, Gauteng",
    description: "A 12-month commercial and digital internship. Gain hands-on experience in telecommunications, product support, and digital marketing.",
    barriers: ["Diploma or Degree in Business, IT, or Engineering", "Aged 18-29", "No prior corporate experience"],
    fit: "medium",
    deadline: "2026-08-20"
  },
  {
    id: "opp_woolworths_bursary",
    title: "Retail Management Bursary",
    org: "Woolworths South Africa",
    category: "bursaries",
    location: "Cape Town, Western Cape",
    description: "Bursary support for students pursuing Retail Management or Supply Chain diplomas. Includes store vacation work.",
    barriers: ["Grade 12 with 60% average", "South African citizen", "Interested in retail retail career path"],
    fit: "medium",
    deadline: "2026-09-15"
  }
];

const SUCCESS_STORIES = [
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

// Fallback procedural matcher when Gemini is unavailable
function getProceduralMatch(intake: any) {
  const look = (intake.lookingFor || "").toLowerCase();
  let category: "jobs" | "grants" | "learnerships" | "bursaries" = "jobs";
  let chosenStory = SUCCESS_STORIES[0]; // default Sipho

  if (look.includes("grant") || look.includes("business") || look.includes("fund") || look.includes("shop")) {
    category = "grants";
    chosenStory = SUCCESS_STORIES[1]; // Zola
  } else if (look.includes("learn") || look.includes("training") || look.includes("skill") || look.includes("practical")) {
    category = "learnerships";
    chosenStory = SUCCESS_STORIES[0]; // Sipho
  } else if (look.includes("bursary") || look.includes("study") || look.includes("school") || look.includes("degree") || look.includes("university")) {
    category = "bursaries";
    chosenStory = SUCCESS_STORIES[2]; // Lerato
  } else {
    category = "jobs";
    // standard job, let's pair with Sipho but show jobs
  }

  // Filter 4 opportunities: prioritize the matched category, then others to fill up to 4
  let categoryOpps = ALL_OPPORTUNITIES.filter(o => o.category === category);
  let otherOpps = ALL_OPPORTUNITIES.filter(o => o.category !== category);
  let matchedOpps = [...categoryOpps, ...otherOpps].slice(0, 4);

  // Customize the matched opportunities to user name/location/whyYouMatch
  const customizedOpps = matchedOpps.map((opp, idx) => {
    let whyYouMatch = `Matches your preference for "${intake.lookingFor}" near ${intake.location || "your location"}.`;
    if (opp.category === category) {
      whyYouMatch = `Perfect fit! Your interest in "${intake.lookingFor}" aligns directly with this ${opp.category} opportunity from ${opp.org}.`;
    }

    // Generate standard draft cover letter
    let draftText = "";
    if (opp.category === "jobs") {
      draftText = `Dear Hiring Manager at ${opp.org},\n\nI am writing to express my strong interest in the ${opp.title} position in ${opp.location}.\n\nMy name is ${intake.name}, and I am currently looking for opportunities to grow and contribute. I am enthusiastic about the retail sector and eager to put in the hard work required to succeed. Thank you for considering my application.\n\nSincerely,\n${intake.name}`;
    } else if (opp.category === "grants") {
      draftText = `Dear Grant Committee at ${opp.org},\n\nI am writing to formally apply for the ${opp.title} to support my business initiative.\n\nMy name is ${intake.name}, and I operate an enterprise focused on delivering value in our community. This grant would help me secure vital equipment and resources to grow my operations. Thank you for your support.\n\nSincerely,\n${intake.name}`;
    } else if (opp.category === "learnerships") {
      draftText = `Dear Learnership Coordinator at ${opp.org},\n\nI am writing to apply for the ${opp.title} in ${opp.location}.\n\nMy name is ${intake.name}, and I am a motivated individual seeking a practical learning pathway. This learnership aligns perfectly with my goal to develop marketable skills. Thank you for your time and consideration.\n\nSincerely,\n${intake.name}`;
    } else {
      draftText = `Dear Bursary Selection Committee at ${opp.org},\n\nI am writing to apply for financial support through the ${opp.title} for the upcoming academic year.\n\nMy name is ${intake.name}, and I am dedicated to pursuing my studies despite financial barriers. Achieving this support will allow me to focus entirely on my academic excellence. Thank you for your consideration.\n\nSincerely,\n${intake.name}`;
    }

    return {
      ...opp,
      whyYouMatch,
      draftText
    };
  });

  return {
    successStory: chosenStory,
    opportunities: customizedOpps
  };
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // API Route: Intake and Matching
  app.post("/api/match", async (req, res) => {
    const intake = req.body;
    console.log("Matching request received for user:", intake.name, intake.lookingFor);

    // If Gemini key is available, use real Gemini matching!
    if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY") {
      try {
        console.log("Using Gemini API for smart matchmaking...");
        const ai = new GoogleGenAI({
          apiKey: process.env.GEMINI_API_KEY,
          httpOptions: {
            headers: {
              'User-Agent': 'aistudio-build',
            }
          }
        });

        const prompt = `
You are an expert South African economic advisor and professional career matchmaker.
Your goal is to match a South African citizen to:
1. One highly inspiring local success story from the database (or a slightly adapted customized story based on standard templates) that shows a real path.
2. A list of 4 highly relevant real/plausible economic opportunities (selected from standard categories: Jobs, Grants, Learnerships, Bursaries) that fit their search criteria.
3. Custom draft letters or applications for each of the 4 opportunities, written specifically for this user.

User Profile:
- Name: ${intake.name}
- Location: ${intake.location}
- Preferred Language: ${intake.language}
- Looking for: ${intake.lookingFor}
- Experience Level: ${intake.experience || "Entry level"}
- Target Industry: ${intake.industry || "General"}
- Education or Stage of Business: ${intake.educationOrStage || "Matric"}

Please respond with a highly personalized match. Adapt the tone to be warm, plain-spoken, completely honest about barriers (using the barrier chips concept), and optimistic but grounded (absolutely no hyped promises).

You MUST output your response in the exact JSON schema defined. Use realistic South African opportunities (like Capitec Client Service, NYDA Micro-Enterprise, TFG Business Admin Learnership, Standard Bank Bursary, Vodacom Internship, or shop retail jobs).
Provide:
- An adapted success story (Sipho Khumalo, Zola Ndlovu, or Lerato Cele) customized to align with their interest.
- 4 opportunities. For each opportunity, provide:
  - id: a unique string ID
  - title: title of the opportunity
  - org: company or institution name
  - category: one of "jobs", "grants", "learnerships", "bursaries"
  - location: location (e.g. Soweto, Umlazi, Cape Town, Polokwane)
  - description: 2-3 sentence overview
  - whyYouMatch: a custom explanation from Gemini explaining why this matches the user's specific answers
  - barriers: array of 2-3 strict requirements or challenges (e.g. "Matric Certificate required", "Age 18-35 only", "Requires business registration")
  - fit: "high", "medium", or "low" (do NOT use percentages)
  - deadline: a date string (e.g. "2026-08-15") or "Ongoing"
  - draftText: a highly personalized, editable draft letter for applying to this specific opportunity, addressing the user's name, the opportunity title, the org, and how they meet (or hope to meet) the requirements. Keep it professional, warm, and authentic.
`;

        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                successStory: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    name: { type: Type.STRING },
                    location: { type: Type.STRING },
                    avatar: { type: Type.STRING },
                    outcomeHeadline: { type: Type.STRING },
                    verified: { type: Type.BOOLEAN },
                    shortPreview: { type: Type.STRING },
                    fullStoryText: { type: Type.STRING },
                    timeline: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          date: { type: Type.STRING },
                          title: { type: Type.STRING },
                          description: { type: Type.STRING }
                        },
                        required: ["date", "title", "description"]
                      }
                    }
                  },
                  required: ["id", "name", "location", "avatar", "outcomeHeadline", "verified", "shortPreview", "fullStoryText", "timeline"]
                },
                opportunities: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      title: { type: Type.STRING },
                      org: { type: Type.STRING },
                      category: { type: Type.STRING },
                      location: { type: Type.STRING },
                      description: { type: Type.STRING },
                      whyYouMatch: { type: Type.STRING },
                      barriers: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING }
                      },
                      fit: { type: Type.STRING },
                      deadline: { type: Type.STRING },
                      draftText: { type: Type.STRING }
                    },
                    required: ["id", "title", "org", "category", "location", "description", "whyYouMatch", "barriers", "fit", "deadline", "draftText"]
                  }
                }
              },
              required: ["successStory", "opportunities"]
            }
          }
        });

        if (response && response.text) {
          const parsedData = JSON.parse(response.text.trim());
          return res.json(parsedData);
        }
      } catch (err) {
        console.error("Gemini API matching error:", err);
        // Fall back gracefully below
      }
    }

    // Return high quality procedural fallback matches
    console.log("No Gemini API key or error occurred. Returning robust South African procedural match.");
    const fallbackResults = getProceduralMatch(intake);
    res.json(fallbackResults);
  });

  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
