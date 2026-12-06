export const profile = {
  "name": "M Vishal",
  "title": "AI Engineer & Software Developer",
  "email": "vishalmahender8@gmail.com",
  "phone": "+91 9840683102",
  "github": "https://github.com/Vishal8500",
  "linkedin": "https://www.linkedin.com/in/vishal-mahender-2b2448278/",
  "intro": "I build intelligent systems that connect AI research with real-world engineering - from autonomous agents and scalable backend architectures to enterprise-grade cloud platforms.",
  "roles": [
    "AI Engineer",
    "Agentic AI Developer",
    "Software Engineer",
    "Backend Developer",
    "AI Platform Engineer"
  ],
  "about": [
    "I am an AI Engineer and Software Developer currently pursuing an Integrated M.Tech in Computer Science and Engineering, specializing in Business Analytics at VIT Chennai.",
    "My work focuses on building intelligent, scalable and reliable software systems. I have hands-on experience developing multi-agent AI frameworks, Retrieval-Augmented Generation pipelines, distributed backend services, cloud deployment architectures and enterprise AI platforms.",
    "At Tredence Inc., I work on advanced agent orchestration, agent memory systems, LLM evaluation, observability and multi-cloud deployment. I enjoy solving complex engineering problems and transforming emerging AI capabilities into practical software solutions.",
    "My interests extend beyond AI models to the infrastructure, architecture and engineering that make intelligent systems production-ready."
  ],
  "focus": [
    "Agentic AI & Generative AI",
    "Backend & Distributed Systems",
    "Cloud-Native Engineering",
    "Full Stack Development",
    "Applied Machine Learning",
    "AI Research & Experimentation"
  ]
};

type Experience = {
  company: string;
  role: string;
  location: string;
  duration: string;
  contributions: [string, string[]][];
  stack: string;
};

export const experience: Experience[] = [
  {
    "company": "Tredence Inc.",
    "role": "AI Engineer Intern",
    "location": "Bengaluru, India",
    "duration": "June 2026 – Present",
    "contributions": [
      [
        "Agentic AI Framework Development",
        [
          "Built a standalone multi-agent graph compiler and runtime using Google ADK, Google GenAI SDK and LiteLLM.",
          "Compiled visual workflow graphs into native ADK primitives supporting nine workflow node types.",
          "Developed unified Python, OpenAPI and Model Context Protocol tool execution.",
          "Implemented FastAPI Server-Sent Events streaming and a React/TypeScript graph inspector."
        ]
      ],
      [
        "Multi-Cloud Agent Deployment",
        [
          "Engineered automated agent deployment pipelines across Google Vertex AI, AWS Bedrock AgentCore, Snowflake, Databricks and Microsoft Copilot.",
          "Developed portable LangGraph execution runtimes.",
          "Implemented secure secret binding, durable checkpointing and automated cloud resource teardown.",
          "Supported Human-in-the-Loop workflows and secure cloud networking."
        ]
      ],
      [
        "Agent Memory and Performance Engineering",
        [
          "Architected a four-tier agent memory and semantic caching system using Redis, PostgreSQL and pgvector.",
          "Reduced chat latency by 1.5–10 seconds through asynchronous deferred ingestion.",
          "Reduced memory recall latency by 175–550 milliseconds using parallel execution and Redis pipelining.",
          "Implemented PCA-based embedding dimensionality reduction and HNSW indexing.",
          "Optimized database writes and concurrency using SQLAlchemy, distributed locking and transactional updates."
        ]
      ],
      [
        "Deep Research and Retrieval",
        [
          "Developed a 14-node multi-pass Deep Research Agent using LangGraph, DSPy and Recursive Language Models.",
          "Implemented parallel search delegation and citation verification.",
          "Engineered Adaptive RAG, CoRAG and hybrid retrieval using Reciprocal Rank Fusion.",
          "Developed temporal reference resolution, dynamic model routing and context compression capabilities."
        ]
      ],
      [
        "LLM Evaluation",
        [
          "Designed a two-stage reference-based LLM-as-a-Judge evaluation framework.",
          "Implemented dynamic task-specific rubric generation and weighted evaluation scoring.",
          "Scaled Temporal-orchestrated evaluation pipelines using DeepEval, Opik and Text-to-SQL evaluation.",
          "Enabled concurrent evaluation execution and real-time cost tracking."
        ]
      ],
      [
        "Observability and Monitoring",
        [
          "Developed OpenTelemetry distributed trace ingestion across native and external AI agents.",
          "Implemented token usage analytics, cost tracking and real-time monitoring.",
          "Built Redis Pub/Sub-based distributed stream cancellation.",
          "Developed monitoring policies, anomaly detection and multi-channel alert integrations."
        ]
      ],
      [
        "Enterprise Automation",
        [
          "Implemented autonomous document and spreadsheet execution workflows.",
          "Built DuckDB-powered cross-workbook SQL analytics.",
          "Supported streaming ingestion of datasets containing up to 150,000 rows.",
          "Developed automated document rendering and knowledge base indexing."
        ]
      ],
      [
        "Enterprise Integrations and Security",
        [
          "Integrated enterprise vector, relational and graph databases.",
          "Worked with AWS S3 Vectors, Amazon Neptune, Neo4j, Cosmos DB and AWS RDS.",
          "Implemented RBAC, IAM-based security, guardrails and credential redaction."
        ]
      ]
    ],
    "stack": "Google ADK, LangGraph, FastAPI, Redis, PostgreSQL, Temporal, OpenTelemetry"
  },
  {
    "company": "Online Solutions (Imaging) Pvt. Ltd.",
    "role": "AI Engineer Intern",
    "location": "Chennai, India",
    "duration": "June 2025 – July 2025",
    "contributions": [
      [
        "Engineering contributions",
        [
          "Developed an enterprise RAG chatbot for intelligent customer support automation.",
          "Implemented context-aware document processing and vector embeddings.",
          "Engineered multi-stage semantic retrieval, Top-K filtering and reranking.",
          "Improved response accuracy by approximately 30%."
        ]
      ]
    ],
    "stack": "Python, Django, React, OpenAI, RAG, Weaviate, MySQL, REST APIs"
  },
  {
    "company": "Technoleiter Pvt. Ltd.",
    "role": "Full Stack Web Development Intern",
    "location": "Chennai, India",
    "duration": "May 2024 – July 2024",
    "contributions": [
      [
        "Engineering contributions",
        [
          "Developed a full-stack analytics platform for automated survey processing.",
          "Built backend data preprocessing and analytics pipelines.",
          "Improved reporting efficiency by approximately 30%.",
          "Reduced database response time by 22% through indexing and query optimization."
        ]
      ]
    ],
    "stack": "React, Flask, Python, MySQL, REST APIs"
  }
];

export const skills = {
  "Programming & Backend": "Python, SQL, FastAPI, Flask, REST APIs, Asyncio",
  "Agentic AI & Generative AI": "Google ADK, LangGraph, LangChain, MCP, Multi-Agent Systems, RAG, GraphRAG, Hybrid Retrieval, Prompt Engineering",
  "AI Evaluation & Observability": "LLM-as-a-Judge, DeepEval, Opik, OpenTelemetry, Distributed Tracing, Token Analytics, Monitoring",
  "Cloud & DevOps": "Google Vertex AI, Microsoft Azure, Snowflake, Databricks, Docker, CI/CD, Jenkins",
  "Databases & Storage": "PostgreSQL, pgvector, Redis, MySQL, Neo4j, FAISS, Weaviate",
  "Machine Learning & Research": "Deep Learning, NLP, Transformers, Hugging Face, Explainable AI, SHAP, Grad-CAM, CNN, LSTM, PCA"
};

export const research = {
  "title": "Explainable multimodal feature fusion networks for Parkinson's disease prediction",
  "journal": "Frontiers in Digital Health",
  "url": "https://www.frontiersin.org/journals/digital-health/articles/10.3389/fdgth.2026.1771281/full",
  "highlights": [
    "Multimodal analysis using speech, handwriting and gait.",
    "Modality-specific feature extraction, including ResNet50.",
    "Early feature fusion and XGBoost classification.",
    "SHAP, Grad-CAM and Integrated Gradients explainability."
  ]
};

export const education = {
  "university": "Vellore Institute of Technology, Chennai",
  "degree": "Integrated M.Tech in Computer Science and Engineering",
  "specialization": "Business Analytics",
  "years": "2022–2027",
  "cgpa": "8.88/10",
  "subjects": [
    "Artificial Intelligence",
    "Machine Learning",
    "Business Analytics",
    "Software Engineering",
    "Database Management",
    "Data Analytics"
  ]
};

export const schooling = [
  { school: 'SBOA School and Junior College', qualification: 'Class XII (HSC)', years: '2021–2022', percentage: '88.20%' },
  { school: 'SBOA School and Junior College', qualification: 'Class X (CBSE)', years: '2019–2020', percentage: '89.40%' },
];

export const achievements = [
  "Winner - LOGIN 2025 IdeaQuest Hackathon, Generative AI.",
  "Finalist - WellDoc Hackathon.",
  "Top 3 - NFS AQUA VIT Engineering Competition.",
  "Research publication in Frontiers."
];

export const certifications = [
  "Building RAG using LLMs - NVIDIA.",
  "Model Context Protocol Course - Hugging Face.",
  "Generative AI - Microsoft & LinkedIn.",
  "Data Analysis - Microsoft & LinkedIn."
];

export const resumes = [
  {
    "title": "One-Page Resume",
    "description": "A concise overview for software development roles and general applications.",
    "file": "/resumes/M_Vishal_Resume_1_Page.pdf"
  },
  {
    "title": "Two-Page Technical Resume",
    "description": "A deeper look at AI engineering, agent platforms and backend systems.",
    "file": "/resumes/M_Vishal_Resume_2_Page.pdf"
  }
];
