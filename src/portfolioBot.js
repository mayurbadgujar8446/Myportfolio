// Portfolio Q&A knowledge engine built strictly from Mayur's available portfolio and resume data.

const EXTRA_PROFILE = {
  location: "Dhule, Maharashtra, India",
  spokenLanguages: "English, Japanese (N5 Level college-sponsored program)",
  education: [
    {
      institution: "R.C. Patel Institute of Technology, Shirpur",
      degree: "Bachelor of Technology in Artificial Intelligence and Data Science",
      period: "2024 - 2028",
      score: "CGPA: 6.86/10.0",
      status: "Currently in 3rd year",
    },
    {
      institution: "Maharana Pratap High School, Dhule",
      degree: "Higher Secondary Certificate (HSC), Science Stream",
      period: "2023 - 2024",
      score: "Percentage: 62%",
    },
    {
      institution: "Netaji Day School, Dhule",
      degree: "Secondary School Certificate (SSC)",
      period: "2022 - 2023",
      score: "Percentage: 78%",
    },
  ],
  technicalStack: {
    languages: ["Python", "Java", "C", "JavaScript", "TypeScript", "SQL"],
    dataScienceAi: ["NumPy", "Pandas", "Data Analysis", "Machine Learning Fundamentals", "PyTorch", "TensorFlow", "VGG16", "Grad-CAM", "NLP", "Sentence Transformers"],
    web: ["HTML5", "CSS3", "Flask", "Node.js", "Express.js", "RESTful APIs", "Bootstrap", "React", "Next.js", "Tailwind CSS"],
    databases: ["MySQL", "SQLite", "PostgreSQL"],
    coreCs: ["Data Structures and Algorithms (DSA)", "Object-Oriented Programming (OOP)", "Operating Systems", "Computer Networks"],
    tools: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "AWS", "Vercel"],
  },
  certifications: [
    "CodeChef 3-Star (Div 2, Rating 1,736 / Peak 2,000 across 42 contests; DSA peak 2,097) with 1,732 problems solved and 14 LeetCode solves (1,746+ total)",
    "Diamond Problem Solver (1,000 solves), Gold Daily Streak (50 days), and Silver Contest Contender (25 contests) badges on CodeChef",
    "CodeChef skill tests: Python 90% and C 53%",
    "Completed The Ultimate Job Ready Data Science Course - CodeWithHarry",
    "Completed Complete 2026 Python Bootcamp - CodeWithHarry",
    "Participated in the college-sponsored Japanese Language Program (N5 Level)",
  ],
};

export const SUGGESTED_QUESTIONS = [
  "Who is Mayur?",
  "What are his skills?",
  "Tell me about his projects",
  "What is his education?",
  "How can I contact him?",
];

const normalizeText = (text) =>
  text
    .toLowerCase()
    .replace(/[^\w\s+#.-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const hasAnyPhrase = (normalized, phrases) =>
  phrases.some((phrase) => {
    const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(^|\\s)${escaped}(\\s|$)`, "i");
    return regex.test(normalized);
  });

const buildFallbackReply = (data, question, reason) => ({
  text:
    reason ||
    `I couldn't find an answer to "${question}" in Mayur's available portfolio data. Please reach out to Mayur directly by email using the options below.`,
  showEmailOptions: true,
  queryForEmail: question,
  links: [{ label: data.links.email, href: `mailto:${data.links.email}` }],
});

const formatProjectReply = (project) => {
  const hasVideo = Boolean(project.video && project.video.trim());
  const videoInfo = hasVideo
    ? `Video Demo: ${project.video}`
    : "Video Demo: Coming soon (source code available on GitHub)";
  const links = [{ label: "GitHub Repo", href: project.github }];
  if (hasVideo) {
    links.push({ label: "Watch Video", href: project.video });
  }
  return {
    text: `${project.title}\n\n${project.description}\n\nTech stack: ${project.tags.join(", ")}\n${videoInfo}`,
    links,
  };
};

// Detects specific "does he know X?" queries where X is not in available skills
const CHECK_TECH_STOPWORDS = new Set([
  "mayur", "he", "you", "his", "the", "a", "an", "any", "this", "that", "how",
  "to", "with", "in", "on", "for", "about", "what", "which", "work", "use", "used",
  "have", "has", "had", "got", "do", "make", "build", "know", "support",
  "video", "videos", "demo", "demos", "projects", "resume", "degree", "internship",
  "programming", "language", "languages", "tech", "stack", "technology", "technologies",
  "framework", "frameworks", "skill", "skills", "coding", "code", "software", "web",
  "development", "developer", "data", "science", "ai", "full", "back", "front", "end",
]);

const KNOWN_SKILL_TOKENS = new Set([
  "python", "java", "c", "javascript", "js", "typescript", "ts", "sql", "mysql", "sqlite", "dbms",
  "postgresql", "postgres", "numpy", "pandas", "pytorch", "nlp", "flask", "node",
  "nodejs", "node.js", "express", "expressjs", "express.js", "html", "html5", "css",
  "css3", "bootstrap", "tailwind", "tailwindcss", "react", "next", "nextjs", "next.js",
  "better", "auth", "leaflet", "rest", "api", "apis", "restful", "dsa", "algorithm",
  "algorithms", "oop", "os", "operating", "network", "networks", "git", "github",
  "vscode", "jupyter", "aws", "vercel", "ml", "machine", "learning", "sentence",
  "transformers", "tensorflow", "vgg16", "gradcam", "grad-cam", "h5py", "reportlab",
  "japanese", "n5", "english",
]);

const checkSpecificTechQuestion = (normalized, data, originalQuestion) => {
  const match = normalized.match(/\b(?:does (?:mayur|he)|do you|can (?:mayur|he)|know|knows|proficient in|experienced in|experience with)\s+([a-z0-9+#.-]+)/i);
  if (!match) return null;
  const candidate = match[1].toLowerCase().replace(/[.?]+$/, "");
  if (!candidate || CHECK_TECH_STOPWORDS.has(candidate)) return null;
  if (KNOWN_SKILL_TOKENS.has(candidate)) return null;

  return buildFallbackReply(
    data,
    originalQuestion,
    `"${match[1]}" is not listed in Mayur's available portfolio or resume data. You can ask him directly by email using the options below.`
  );
};

export function answerPortfolioQuestion(rawQuestion, data) {
  const question = (rawQuestion || "").trim();
  if (!question) {
    return {
      text: "Please type a question about Mayur's skills, projects, education, experience, or contact details.",
    };
  }

  const norm = normalizeText(question);

  // Pure greetings
  if (
    hasAnyPhrase(norm, ["hi", "hello", "hey", "namaste", "good morning", "good afternoon", "good evening", "hii", "helo"]) &&
    norm.split(" ").length <= 4
  ) {
    return {
      text: `Hi! I'm Mayur's portfolio assistant. Ask me anything about ${data.name}'s skills, projects, education, coding achievements, or how to get in touch.`,
    };
  }

  // Pure thanks / closing
  if (
    hasAnyPhrase(norm, ["thanks", "thank you", "thx", "ty", "ok", "okay", "cool", "great", "bye"]) &&
    norm.split(" ").length <= 4
  ) {
    return {
      text: "You're welcome! Let me know if you have any other questions about Mayur's work, or feel free to email him anytime.",
    };
  }

  // Assistant identity / help
  if (hasAnyPhrase(norm, ["who are you", "what are you", "what can you do", "help", "how do you work"])) {
    return {
      text: `I'm an automated Q&A assistant powered by ${data.name}'s portfolio and resume data. You can ask me about his bio, skills, projects, education, experience, certifications, or links. If something isn't covered here, I'll give you options to email him directly.`,
    };
  }

  // Specific unknown technology check (e.g., "Does Mayur know Rust?")
  const unknownTechReply = checkSpecificTechQuestion(norm, data, question);
  if (unknownTechReply) return unknownTechReply;

  // Guard against unlisted personal, commercial, or availability questions
  if (
    hasAnyPhrase(norm, [
      "age", "old", "birthday", "dob", "born",
      "salary", "ctc", "stipend", "pay", "hourly", "rate", "pricing", "fee", "cost",
      "notice period", "availability", "relocate", "marital",
      "hobby", "hobbies", "favorite", "favourite", "movie", "music", "food", "pet", "family",
      "phone", "mobile", "number", "whatsapp",
    ])
  ) {
    return buildFallbackReply(data, question);
  }

  // Match individual projects first if clearly referenced
  const projectRules = [
    { index: 0, keywords: ["brain", "tumor", "tumour", "neuroscan", "mri", "gradcam", "grad-cam", "vgg16", "glioma", "meningioma"] },
    { index: 1, keywords: ["blox", "fruit", "blox fruit", "trade", "wfl", "mirage"] },
    { index: 2, keywords: ["clear air", "clear air window", "cricket", "air quality", "aqi", "pm2.5", "pm25", "openaq", "fog", "visibility"] },
    { index: 3, keywords: ["canteen", "smart canteen", "otp", "wallet", "bill"] },
    { index: 4, keywords: ["multilingual", "bot assistant", "chatbot", "semantic search", "sentence transformers", "pytorch", "nlp"] },
    { index: 5, keywords: ["task management", "task-magament", "sqlite", "bootstrap"] },
    { index: 6, keywords: ["scheduler", "task scheduler", "greedy", "dynamic programming"] },
  ];

  for (const rule of projectRules) {
    if (hasAnyPhrase(norm, rule.keywords) && data.projects[rule.index]) {
      return formatProjectReply(data.projects[rule.index]);
    }
  }

  // Video demo / deployment status query
  if (hasAnyPhrase(norm, ["video", "videos", "walkthrough", "live", "deployed", "deployment", "demo", "hosted", "railway", "vercel"])) {
    const withVideo = data.projects.filter((p) => p.video && p.video.trim());
    if (withVideo.length > 0) {
      return {
        text: `Video demos are available for ${withVideo.length} project${withVideo.length === 1 ? "" : "s"}:\n\n${withVideo
          .map((p) => `• ${p.title}: ${p.video}`)
          .join("\n")}\n\nAll ${data.projects.length} projects have full source code on GitHub.`,
        links: withVideo.map((p) => ({ label: `${p.title} Video`, href: p.video })),
      };
    }
    return {
      text: `Video demos for Mayur's ${data.projects.length} projects are coming soon. You can check the Projects section for the video option or explore all source repositories on GitHub.`,
      links: [{ label: "GitHub Profile", href: data.links.github }],
    };
  }

  // Weighted topic scoring
  const topics = [
    {
      id: "contact",
      keywords: ["contact", "email", "mail", "gmail", "reach", "message", "hire", "connect", "collaborate", "touch", "form"],
      handler: () => ({
        text: `You can reach ${data.name} directly at ${data.links.email} or via the Contact form on this page.\n\nHe is open to discussing opportunities, projects, and collaborations in AI, Data Science, and Web Development.`,
        showEmailOptions: true,
        queryForEmail: "Connecting regarding an opportunity",
      }),
    },
    {
      id: "projects",
      keywords: ["project", "projects", "built", "made", "created", "portfolio work", "applications", "apps", "what has he built"],
      handler: () => ({
        text: `Mayur has built ${data.projects.length} featured projects:\n\n${data.projects
          .map((p, i) => `${i + 1}. ${p.title} (${p.tags.slice(0, 4).join(", ")}) — ${p.description}`)
          .join("\n\n")}\n\nAsk about any specific project name to see its GitHub or video link!`,
        links: [{ label: "GitHub Profile", href: data.links.github }],
      }),
    },
    {
      id: "skills",
      keywords: [
        "skill", "skills", "tech", "stack", "technology", "technologies", "tools", "framework", "frameworks",
        "language", "languages", "python", "c", "mysql", "dbms", "sql", "postgresql", "postgres", "javascript", "typescript", "ts",
        "java", "node", "nodejs", "node.js", "express", "flask", "numpy", "pandas", "html", "css", "tailwind",
        "react", "next", "nextjs", "next.js", "dsa", "algorithms", "oop", "operating system", "operating systems",
        "computer network", "computer networks", "machine learning", "data science", "web development",
        "git", "jupyter", "aws", "vercel", "tensorflow", "vgg16", "gradcam", "grad-cam", "h5py", "reportlab",
      ],
      handler: () => {
        const coreSkills = data.skills.map((s) => s.name).join(", ");
        const stack = EXTRA_PROFILE.technicalStack;
        return {
          text: `Portfolio skill highlights: ${coreSkills}.\n\nFull technical stack:\n• Languages: ${stack.languages.join(", ")}\n• AI & Data Science: ${stack.dataScienceAi.join(", ")}\n• Web & APIs: ${stack.web.join(", ")}\n• Databases: ${stack.databases.join(", ")}\n• Core CS & Tools: ${stack.coreCs.join(", ")}; ${stack.tools.join(", ")}`,
        };
      },
    },
    {
      id: "education",
      keywords: [
        "education", "study", "studying", "college", "university", "institute", "school", "degree",
        "btech", "b.tech", "bachelor", "cgpa", "gpa", "grades", "marks", "percentage", "hsc", "ssc",
        "10th", "12th", "rcpit", "patel", "shirpur", "graduation", "graduate", "year",
      ],
      handler: () => ({
        text: `Education details for ${data.name}:\n\n${EXTRA_PROFILE.education
          .map((e) => `• ${e.degree}\n  ${e.institution} (${e.period}) — ${e.score}${e.status ? ` (${e.status})` : ""}`)
          .join("\n\n")}`,
      }),
    },
    {
      id: "experience",
      keywords: [
        "experience", "work", "internship", "internships", "intern", "career", "background",
        "codechef", "leetcode", "competitive", "rating", "stars", "badge", "badges", "problem", "problems", "1500", "1732", "solved",
      ],
      handler: () => {
        const mentionsInternship = hasAnyPhrase(norm, ["internship", "internships", "intern", "job"]);
        const expList = data.experience
          .map((e) => `• ${e.role} (${e.company}, ${e.period}): ${e.desc}`)
          .join("\n");
        if (mentionsInternship) {
          return {
            text: `No formal company internship is listed in Mayur's current portfolio data. Here is his listed experience & competitive programming background:\n\n${expList}\n\nIf you'd like to discuss internship or job opportunities, please contact him by email below.`,
            showEmailOptions: true,
            queryForEmail: "Internship / Job Opportunity",
          };
        }
        return {
          text: `Experience & Milestones:\n\n${expList}`,
          links: [{ label: "CodeChef Profile", href: data.links.codechef }],
        };
      },
    },
    {
      id: "achievements",
      keywords: [
        "achievement", "achievements", "award", "certificate", "certificates", "certification",
        "certifications", "course", "courses", "japanese", "n5", "bootcamp", "codewithharry", "spoken",
      ],
      handler: () => ({
        text: `Achievements & Certifications:\n\n${EXTRA_PROFILE.certifications
          .map((c) => `• ${c}`)
          .join("\n")}\n\nLanguages spoken: ${EXTRA_PROFILE.spokenLanguages}.`,
      }),
    },
    {
      id: "links",
      keywords: ["resume", "cv", "pdf", "download", "github", "linkedin", "link", "links", "social", "profile"],
      handler: () => ({
        text: `Here are Mayur's official profiles and resume:`,
        links: [
          { label: "Resume (PDF)", href: data.links.resume },
          { label: "GitHub", href: data.links.github },
          { label: "LinkedIn", href: data.links.linkedin },
          { label: "CodeChef", href: data.links.codechef },
        ],
      }),
    },
    {
      id: "location",
      keywords: ["location", "where", "city", "state", "from", "live", "lives", "based", "dhule", "maharashtra", "india", "address"],
      handler: () => ({
        text: `Mayur is from ${EXTRA_PROFILE.location} and is currently pursuing his B.Tech in Artificial Intelligence and Data Science at R.C. Patel Institute of Technology, Shirpur.`,
      }),
    },
    {
      id: "about",
      keywords: ["who is mayur", "who is he", "about", "about mayur", "about him", "introduce", "introduction", "bio", "summary", "overview", "stats"],
      handler: () => ({
        text: `${data.name} is a 3rd-year B.Tech Artificial Intelligence & Data Science student at R.C. Patel Institute of Technology, Shirpur (${EXTRA_PROFILE.location}).\n\nHe specializes in Python, Data Science (NumPy, Pandas), Web Development (Flask, Node.js, Express.js, MySQL, React, Next.js), and Data Structures & Algorithms with 1,500+ coding problems solved on CodeChef and LeetCode and 7+ built projects.`,
        links: [
          { label: "Resume (PDF)", href: data.links.resume },
          { label: "GitHub", href: data.links.github },
        ],
      }),
    },
  ];

  let bestTopic = null;
  let bestScore = 0;

  for (const topic of topics) {
    let score = 0;
    for (const kw of topic.keywords) {
      if (hasAnyPhrase(norm, [kw])) {
        // Multi-word phrases carry slightly higher specificity
        score += kw.includes(" ") ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestTopic = topic;
    }
  }

  if (bestTopic && bestScore > 0) {
    return bestTopic.handler();
  }

  // Fallback: bot cannot answer -> tell visitor to contact Mayur by email using the given option
  return buildFallbackReply(data, question);
}
