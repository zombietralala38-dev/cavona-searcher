// ========================================
// CAVONA SEARCHER - RESOURCE DATABASE
// ========================================

const resourcesDatabase = [
    // ===== EDUCATIONAL RESOURCES =====
    {
        id: 1,
        name: "Khan Academy",
        category: "educational",
        url: "https://www.khanacademy.org",
        description: "Free online learning platform with courses in math, science, history, and more.",
        safety: "verified",
        details: {
            founded: "2008",
            coverage: "K-12, College Prep, Test Prep",
            quality: "High"
        }
    },
    {
        id: 2,
        name: "Coursera",
        category: "educational",
        url: "https://www.coursera.org",
        description: "Online courses from universities and companies with certificates available.",
        safety: "verified",
        details: {
            founded: "2012",
            coverage: "University-level courses",
            quality: "High"
        }
    },
    {
        id: 3,
        name: "Wikipedia",
        category: "educational",
        url: "https://www.wikipedia.org",
        description: "Free online encyclopedia with articles on diverse topics. Check citations.",
        safety: "caution",
        details: {
            founded: "2001",
            coverage: "General knowledge",
            quality: "Medium - User-edited"
        }
    },
    {
        id: 4,
        name: "PBS Learning Media",
        category: "educational",
        url: "https://www.pbslearningmedia.org",
        description: "Educational videos and resources aligned with school curriculum standards.",
        safety: "verified",
        details: {
            founded: "2010",
            coverage: "K-12 Education",
            quality: "High"
        }
    },
    {
        id: 5,
        name: "National Geographic Kids",
        category: "educational",
        url: "https://www.kids.nationalgeographic.com",
        description: "Engaging educational content about science, nature, and world cultures for students.",
        safety: "verified",
        details: {
            founded: "1988",
            coverage: "Science, History, Geography",
            quality: "High"
        }
    },

    // ===== NEWS SOURCES =====
    {
        id: 6,
        name: "BBC News",
        category: "news",
        url: "https://www.bbc.com/news",
        description: "Established news organization with fact-checking and editorial standards.",
        safety: "verified",
        details: {
            founded: "1922",
            coverage: "International news",
            reliability: "High"
        }
    },
    {
        id: 7,
        name: "Reuters",
        category: "news",
        url: "https://www.reuters.com",
        description: "Global news agency trusted for factual reporting and international coverage.",
        safety: "verified",
        details: {
            founded: "1851",
            coverage: "World news",
            reliability: "High"
        }
    },
    {
        id: 8,
        name: "Associated Press",
        category: "news",
        url: "https://apnews.com",
        description: "The oldest news cooperative in the US with rigorous fact-checking.",
        safety: "verified",
        details: {
            founded: "1846",
            coverage: "National and international",
            reliability: "High"
        }
    },
    {
        id: 9,
        name: "NPR",
        category: "news",
        url: "https://www.npr.org",
        description: "Public radio news with in-depth reporting and educational content.",
        safety: "verified",
        details: {
            founded: "1970",
            coverage: "News and features",
            reliability: "High"
        }
    },
    {
        id: 10,
        name: "The Conversation",
        category: "news",
        url: "https://theconversation.com",
        description: "Academic experts explain current events and research - great for school projects.",
        safety: "verified",
        details: {
            founded: "2011",
            coverage: "Analysis by experts",
            reliability: "High"
        }
    },

    // ===== RESEARCH & ACADEMIC =====
    {
        id: 11,
        name: "Google Scholar",
        category: "research",
        url: "https://scholar.google.com",
        description: "Search engine for academic papers, citations, and peer-reviewed research.",
        safety: "verified",
        details: {
            founded: "2004",
            coverage: "Academic papers and citations",
            quality: "High"
        }
    },
    {
        id: 12,
        name: "PubMed Central",
        category: "research",
        url: "https://www.ncbi.nlm.nih.gov/pmc/",
        description: "Free full-text archive of biomedical and life sciences research.",
        safety: "verified",
        details: {
            founded: "2000",
            coverage: "Medical and biological research",
            quality: "High"
        }
    },
    {
        id: 13,
        name: "JSTOR Daily",
        category: "research",
        url: "https://daily.jstor.org",
        description: "Open access articles from scholarly research across many disciplines.",
        safety: "verified",
        details: {
            founded: "1995",
            coverage: "Academic research",
            quality: "High"
        }
    },
    {
        id: 14,
        name: "MIT OpenCourseWare",
        category: "research",
        url: "https://ocw.mit.edu",
        description: "Free MIT course materials including lectures, assignments, and exams.",
        safety: "verified",
        details: {
            founded: "2001",
            coverage: "University-level courses",
            quality: "High"
        }
    },
    {
        id: 15,
        name: "Stanford Artificial Intelligence Index",
        category: "research",
        url: "https://aiindex.stanford.edu",
        description: "Comprehensive research reports on AI trends and developments.",
        safety: "verified",
        details: {
            founded: "2017",
            coverage: "AI research and trends",
            quality: "High"
        }
    }
];