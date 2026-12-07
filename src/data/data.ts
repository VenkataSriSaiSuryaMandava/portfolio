import type { SkillCategory, Project, Experience, Publication, Education } from '@/types';

/**
 * This file contains placeholder data used throughout the portfolio.  Replace
 * these objects and arrays with your own information.  Each section
 * component imports the relevant pieces from this file to populate the UI.
 */

export const skillCategories: SkillCategory[] = [
  {
    "category": "Programming Languages",
    "skills": [
      {
        "name": "Java"
      },
      {
        "name": "Python"
      },
      {
        "name": "TypeScript"
      },
      {
        "name": "JavaScript"
      },
      {
        "name": "C++"
      },
      {
        "name": "SQL"
      },
      {
        "name": "Go"
      },
      {
        "name": "C#"
      },
      {
        "name": "Bash"
      },
      {
        "name": "HTML"
      },
      {
        "name": "CSS"
      }
    ]
  },
  {
    "category": "Frameworks & Libraries",
    "skills": [
      {
        "name": "Spring Boot"
      },
      {
        "name": "FastAPI"
      },
      {
        "name": "React"
      },
      {
        "name": "Next.js"
      },
      {
        "name": "Node.js"
      },
      {
        "name": "Express"
      },
      {
        "name": ".NET Core"
      },
      {
        "name": "Pydantic"
      },
      {
        "name": "Zod"
      }
    ]
  },
  {
    "category": "Backend & Distributed Systems",
    "skills": [
      {
        "name": "REST APIs"
      },
      {
        "name": "gRPC"
      },
      {
        "name": "GraphQL"
      },
      {
        "name": "WebSockets"
      },
      {
        "name": "SSE"
      },
      {
        "name": "Microservices"
      },
      {
        "name": "Distributed Systems"
      },
      {
        "name": "Event-Driven Architecture"
      },
      {
        "name": "Apache Kafka"
      },
      {
        "name": "Temporal"
      },
      {
        "name": "Concurrency"
      },
      {
        "name": "Idempotency"
      },
      {
        "name": "Fault Tolerance"
      },
      {
        "name": "System Design"
      }
    ]
  },
  {
    "category": "Agentic AI & Machine Learning",
    "skills": [
      {
        "name": "LangGraph"
      },
      {
        "name": "LangChain"
      },
      {
        "name": "MCP"
      },
      {
        "name": "OpenAI APIs"
      },
      {
        "name": "Claude APIs"
      },
      {
        "name": "Gemini APIs"
      },
      {
        "name": "Multi-Agent Systems"
      },
      {
        "name": "Tool Calling"
      },
      {
        "name": "Advanced RAG"
      },
      {
        "name": "PyTorch"
      },
      {
        "name": "Transformers"
      },
      {
        "name": "TensorFlow"
      }
    ]
  },
  {
    "category": "AI Evaluation & Security",
    "skills": [
      {
        "name": "LangSmith"
      },
      {
        "name": "DeepEval"
      },
      {
        "name": "Promptfoo"
      },
      {
        "name": "RAGAS"
      },
      {
        "name": "AI Guardrails"
      },
      {
        "name": "Structured Outputs"
      },
      {
        "name": "Human-in-the-Loop"
      },
      {
        "name": "LLM Security"
      }
    ]
  },
  {
    "category": "Databases & Data Infrastructure",
    "skills": [
      {
        "name": "PostgreSQL"
      },
      {
        "name": "pgvector"
      },
      {
        "name": "Oracle"
      },
      {
        "name": "Redis"
      },
      {
        "name": "Semantic Caching"
      },
      {
        "name": "MongoDB"
      },
      {
        "name": "MySQL"
      },
      {
        "name": "DynamoDB"
      },
      {
        "name": "Pinecone"
      },
      {
        "name": "FAISS"
      },
      {
        "name": "Elasticsearch"
      },
      {
        "name": "SQLite"
      }
    ]
  },
  {
    "category": "Cloud & DevOps",
    "skills": [
      {
        "name": "AWS"
      },
      {
        "name": "EC2"
      },
      {
        "name": "EKS"
      },
      {
        "name": "S3"
      },
      {
        "name": "Lambda"
      },
      {
        "name": "MSK"
      },
      {
        "name": "Azure"
      },
      {
        "name": "GCP"
      },
      {
        "name": "Docker"
      },
      {
        "name": "Kubernetes"
      },
      {
        "name": "CI/CD"
      },
      {
        "name": "GitHub Actions"
      },
      {
        "name": "Linux"
      }
    ]
  },
  {
    "category": "Observability & Testing",
    "skills": [
      {
        "name": "OpenTelemetry"
      },
      {
        "name": "Prometheus"
      },
      {
        "name": "Grafana"
      },
      {
        "name": "CloudWatch"
      },
      {
        "name": "Jest"
      },
      {
        "name": "JUnit"
      },
      {
        "name": "Mockito"
      },
      {
        "name": "Pytest"
      },
      {
        "name": "Unit Testing"
      },
      {
        "name": "Integration Testing"
      },
      {
        "name": "Regression Testing"
      },
      {
        "name": "Code Reviews"
      }
    ]
  },
  {
    "category": "Security & Developer Tools",
    "skills": [
      {
        "name": "OAuth2"
      },
      {
        "name": "JWT"
      },
      {
        "name": "mTLS"
      },
      {
        "name": "RBAC"
      },
      {
        "name": "Git"
      },
      {
        "name": "GitHub"
      },
      {
        "name": "Cursor"
      },
      {
        "name": "Claude Code"
      },
      {
        "name": "Codex"
      },
      {
        "name": "GitHub Copilot"
      },
      {
        "name": "Postman"
      },
      {
        "name": "SonarQube"
      }
    ]
  }
];

/**
 * Skill metadata used for premium UI treatments in the Technical Skills section.
 * - level: Core / Proficient / Working (no percentages)
 * - used: optional override for "Used in Projects" indicator
 */
export const skillMeta: Record<string, { level?: 'Core' | 'Proficient' | 'Working'; used?: boolean }> = {
  // Core
  React: { level: 'Core' },
  'Next.js': { level: 'Core' },
  JavaScript: { level: 'Core' },
  TypeScript: { level: 'Core' },
  'Node.js': { level: 'Core' },
  Express: { level: 'Core' },
  'REST APIs': { level: 'Core', used: true },
  SQL: { level: 'Core' },
  'Git/GitHub': { level: 'Core', used: true },

  // Proficient
  Python: { level: 'Proficient' },
  FastAPI: { level: 'Proficient' },
  PostgreSQL: { level: 'Proficient' },
  MongoDB: { level: 'Proficient' },
  Docker: { level: 'Proficient' },
  AWS: { level: 'Proficient' },
  'System Design': { level: 'Proficient', used: true },
  'Authentication (JWT/OAuth)': { level: 'Proficient', used: true },

  // Working
  Kubernetes: { level: 'Working' },
  GCP: { level: 'Working' },
  Azure: { level: 'Working' },
  Redis: { level: 'Working' },
  TensorFlow: { level: 'Working' },
  PyTorch: { level: 'Working' },
  NLP: { level: 'Working' },
  Microservices: { level: 'Working', used: true },
};



export const projects: Project[] = [
  {
    "title": "Aegis AI — Personal Agent",
    "tagline": "Privacy-first personal AI workspace with persistent context and secure local productivity tools.",
    "description": "A modular personal intelligence platform combining conversational AI, career intelligence, research and productivity through a local-first architecture.",
    "highlights": [
      "Built a full-stack architecture using Next.js, TypeScript, FastAPI, SQLite and Gemini APIs.",
      "Implemented authenticated conversations, persistent workspace records, granular privacy controls and transactional audit events.",
      "Developed career intelligence workflows for application tracking, resume management and personalized recommendations.",
      "Separated private owner infrastructure from an isolated public demo using recorded examples.",
      "Validated the v0.4.0 release with 1,372 backend regression tests, production builds and Docker runtime checks."
    ],
    "tech": [
      "Next.js",
      "TypeScript",
      "Python",
      "FastAPI",
      "SQLite",
      "Gemini",
      "Docker",
      "Pytest",
      "GitHub Actions"
    ],
    "github": "https://github.com/VenkataSriSaiSuryaMandava/Personal-Agent",
    "demo": "https://aegis-ai-369j.onrender.com",
    "demoLabel": "Public Demo"
  },
  {
    "title": "Dispute Triage Lab",
    "tagline": "Explainable payment dispute recommendations with evidence validation and audit trails.",
    "description": "An independent local prototype integrating an MIT-licensed evidence engine with a custom dashboard, REST API, synthetic USD case adapter and SQLite audit logging.",
    "highlights": [
      "Developed an interactive investigation dashboard and FastAPI integration for ten synthetic payment dispute scenarios.",
      "Integrated deterministic evidence scoring, critical-evidence validation and configurable decision thresholds.",
      "Implemented workflow visualization, controlled evidence updates and persistent SQLite audit logging.",
      "Benchmarked 10,000 local engine evaluations with approximately 0.016ms P99 engine latency and zero failed evaluations.",
      "Validated decision behavior through five automated tests while preserving human review and local-only execution."
    ],
    "tech": [
      "Python",
      "FastAPI",
      "Pydantic",
      "SQLite",
      "REST APIs",
      "Unit Testing",
      "Benchmarking",
      "GitHub Actions"
    ],
    "github": "https://github.com/VenkataSriSaiSuryaMandava/Dispute-Triage-Lab"
  },
  {
    "title": "Computer-Use Automation System",
    "tagline": "LLM-assisted workflow discovery with deterministic browser automation.",
    "description": "An integration system that discovers workflows in legacy enterprise web applications and compiles them into reusable execution artifacts.",
    "highlights": [
      "Implemented an LLM-driven Observe-Decide-Act discovery workflow using browser DOM and accessibility state.",
      "Developed parameterized capability artifacts using Pydantic schemas for structured and reusable execution.",
      "Built deterministic Playwright replay without requiring LLM inference during execution.",
      "Integrated domain allowlists, risky-action gates, PII scrubbing and human-in-the-loop escalation.",
      "Developed automated tests covering execution failures, business errors and safety guardrails."
    ],
    "tech": [
      "Python",
      "Playwright",
      "Pydantic",
      "LLM Agents",
      "Browser Automation",
      "Pytest",
      "Human-in-the-Loop"
    ],
    "github": "https://github.com/VenkataSriSaiSuryaMandava/computer-use-automation-system"
  },
  {
    title: 'RoomieConnect',
    tagline: 'Full-stack expense management with ledger-backed balances and secure Stripe settlements.',
    description:
      'A production-grade full-stack web app for roommates and small groups to track shared expenses, split costs fairly, and settle balances with a clear activity trail.',
    highlights: [
      'Designed and shipped a ledger-based expense engine that kept balances consistent across edits and deletions, preventing reconciliation drift on 1,000+ transactions.',
      'Built secure REST APIs with validation and auth to protect financial operations, reducing inconsistent split submissions by 60%.',
      'Integrated Stripe PaymentIntents + webhooks with idempotency guards to prevent duplicate settlements, cutting payment-related support issues by 40%.',
      'Implemented split modes (equal, custom, percent, shares) with server-side constraints, reducing incorrect splits by 50%.',
      'Containerized services with Docker Compose for reproducible local/prod parity, reducing environment setup time by 70%.',
    ],
    tech: ['Vue 3', 'Node.js', 'Express', 'PostgreSQL', 'Stripe', 'Docker'],
    github: 'https://github.com/Rachana-Surya-Team-Projects/RoomieConnect-Splitwise-Style-Expense-Sharing-Settlements',
    demo: 'https://roomieconnect-web.onrender.com',
    demoLabel: 'Live Demo',
  },
  {
    title: 'Crime Analytics System',
    tagline: 'Analytics platform for exploring crime trends, hotspots, and reporting at scale.',
    description:
      'A data-driven analytics system that organizes crime data into queryable models and powers interactive insights for trend exploration and reporting.',
    highlights: [
      'Engineered data models and ingestion flows to normalize multi-source records, improving query reliability and reducing duplicate entries by 35%.',
      'Optimized SQL with indexing and refactors to accelerate hotspot and time-window aggregations by 3×.',
      'Built backend endpoints to support dashboard filters (region, category, time), cutting report generation time by 45%.',
      'Implemented validation checks to prevent corrupted rows during ingestion, reducing data-quality incidents by 30%.',
    ],
    tech: ['SQL', 'Data Modeling', 'Backend APIs', 'Analytics'],
    github: 'https://github.com/Rachana-Surya-Team-Projects/Crime-Analytics-System',
  },
  {
    title: 'DeepMed',
    tagline: 'Neural-network pipelines for healthcare prediction with reproducible evaluation.',
    description:
      'A deep learning project that builds and benchmarks model pipelines for healthcare datasets with clean training loops, metrics, and reproducible experiments.',
    highlights: [
      'Implemented end-to-end training pipelines for multiple neural architectures, improving validation stability by 30% via consistent preprocessing.',
      'Automated evaluation and metric tracking to compare models fairly, reducing experiment turnaround time by 40%.',
      'Hardened data validation and batching to reduce training failures by 25% and improve run-to-run reproducibility.',
      'Packaged workflows for repeatable runs and clean reporting, enabling fast iteration across datasets and baselines.',
    ],
    tech: ['PyTorch', 'TensorFlow', 'Deep Learning', 'Model Evaluation'],
    github: 'https://github.com/Rachana-Surya-Team-Projects/DeepMed-Unveiling-Health-with-Neural-Networks',
  },
  {
    title: 'Blood Sugar Regulatory System',
    tagline: 'AI-driven insulin prediction pipeline with real-time streaming and validation.',
    description:
      'An AI-driven insulin regulation system that uses ensemble learning and streaming health signals to improve prediction accuracy and reduce manual intervention.',
    highlights: [
      'Engineered an ensemble prediction pipeline that increased accuracy from 65% to 92%, outperforming LSTM, RNN, and ARIMA baselines.',
      'Integrated CGM/biosensor streams into a real-time ingestion workflow to support 24/7 monitoring and automated feature generation.',
      'Reduced manual intervention in insulin regulation workflows by ~50% through continuous predictions and alert-ready outputs.',
      'Automated model validation and release checks to cut rollout effort by 35% and improve deployment reliability.',
    ],
    tech: ['Python', 'Machine Learning', 'Time-Series', 'Pipelines'],
    github: '',
    githubLabel: undefined,
  },
  {
    title: 'Smart Parking System',
    tagline: 'IoT-based parking availability system with resilient communication workflows.',
    description:
      'An IoT-based smart parking solution that ingests sensor signals and exposes availability insights to reduce congestion and improve utilization.',
    highlights: [
      'Designed an IoT data ingestion service to process real-time occupancy signals, supporting 500+ concurrent device updates.',
      'Reduced parking search time by ~40% by exposing live availability and status changes through an API-driven interface.',
      'Improved reliability under network churn by adding retry-safe message handling, reducing missed updates by 30%.',
      'Optimized storage and aggregation paths to cut update processing latency by 45% during peak traffic.',
    ],
    tech: ['IoT', 'Backend APIs', 'System Design'],
    github: '',
    githubLabel: undefined,
  },
  {
    title: 'Cloud-Native AI Platform for Crop Stress Detection',
    tagline: 'Multispectral CV pipeline for stress detection with scalable inference workflows.',
    description:
      'A computer-vision pipeline that detects crop stress from multispectral imagery and produces actionable signals for precision agriculture.',
    highlights: [
      'Built multispectral feature extraction and CV pipelines that improved stress detection accuracy by 28% with targeted tuning.',
      'Enabled cloud-scale batch inference to process 10,000+ images per run, reducing analysis time from hours to minutes.',
      'Improved robustness across field conditions by validating on diverse scenes, reducing false positives by 22%.',
      'Automated preprocessing and inference steps to cut manual labeling and QA time by 35%.',
    ],
    tech: ['Computer Vision', 'Machine Learning', 'Python', 'Pipelines'],
    github: '',
    githubLabel: undefined,
  },
  {
    title: 'Portfolio Website',
    tagline: 'Modern, responsive portfolio with clean sections, animations, and polished UI.',
    description:
      'A production-ready Next.js portfolio engineered for speed, clarity, and easy iteration—built with reusable sections, accessible UI patterns, and polished animation.',
    highlights: [
      'Built a modular, data-driven section architecture so content updates require no UI rewrites (single source of truth in `data.ts`).',
      'Implemented smooth Framer Motion transitions with reduced-motion support for accessibility and a professional feel.',
      'Designed responsive layouts and typography scaling for mobile → desktop with consistent spacing tokens and clean visual hierarchy.',
      'Optimized UX details (focus states, contrast-safe surfaces, semantic structure) to improve accessibility and readability.',
    ],
    tech: ['Next.js', 'React', 'Tailwind CSS', 'Framer Motion'],
    github: 'https://github.com/VenkataSriSaiSuryaMandava/portfolio',
    demo: 'https://portfolio-steel-one-10.vercel.app/',
    demoLabel: 'Live Demo',
  },
];


export const experiences: Experience[] = [
  {
    "role": "AI Software Engineer",
    "company": "Visa Inc.",
    "period": "February 2026 – Present",
    "location": "San Jose, California, United States",
    "theme": "swe",
    "details": [
      "Architected payment authorization microservices using Java, Spring Boot 3, JDK 17 and gRPC, integrating LangGraph agents and MCP tool calling into dispute intake workflows to automate transaction analysis, case triage and exception routing, reducing manual escalation time by 40%.",
      "Built event-driven transaction pipelines using Apache Kafka and AWS EKS, orchestrating asynchronous ISO 8583 processing with Lambda and Temporal to support idempotent execution, fault recovery and secure network tokenization while maintaining sub-120ms P99 latency.",
      "Evaluated agent trajectories and tool-call accuracy using LangSmith and DeepEval, validated AI-generated code through automated tests and code reviews, and implemented CloudWatch anomaly detection to reduce production regressions by 25%."
    ],
    "skills": [
      "Java",
      "Spring Boot",
      "JDK 17",
      "gRPC",
      "Apache Kafka",
      "AWS EKS",
      "AWS Lambda",
      "Temporal",
      "ISO 8583",
      "LangGraph",
      "MCP",
      "LangSmith",
      "DeepEval",
      "CloudWatch",
      "Distributed Systems"
    ]
  },
  {
    "role": "AI/ML R&D and Product Intern",
    "company": "Honeywell",
    "period": "June 2025 – August 2025",
    "location": "Texas, United States",
    "theme": "ml",
    "details": [
      "Architected concurrent telemetry ingestion microservices using C++ POSIX threads and Python FastAPI with AsyncIO, normalizing industrial IoT sensor streams across MQTT and OPC UA to process 10M+ daily events.",
      "Engineered a multi-agent diagnostic engine using LangGraph and Claude/OpenAI APIs, integrating MCP-enabled tool calling, context management and advanced RAG over vector-indexed telemetry logs to accelerate root-cause triage by 35%.",
      "Deployed distributed AI inference microservices using Docker, AWS EKS and S3, integrating Redis semantic caching and OpenTelemetry tracing while validating AI-generated code through peer reviews and regression testing, maintaining sub-90ms P99 latency at 99.9% availability."
    ],
    "skills": [
      "C++",
      "Python",
      "POSIX Threads",
      "FastAPI",
      "AsyncIO",
      "MQTT",
      "OPC UA",
      "Industrial IoT",
      "LangGraph",
      "MCP",
      "Advanced RAG",
      "OpenAI",
      "Claude",
      "Docker",
      "AWS EKS",
      "Redis",
      "OpenTelemetry"
    ]
  },
  {
    "role": "Software Engineer",
    "company": "JPMorgan Chase & Co.",
    "period": "December 2023 – April 2024",
    "location": "India",
    "theme": "swe",
    "details": [
      "Engineered resilient, high-throughput Java and Spring Boot microservices with REST APIs, OAuth2, JWT and mTLS to securely process 1.5M+ daily financial transactions across distributed banking systems.",
      "Architected event-driven transaction pipelines using Apache Kafka, Docker, AWS EKS and MSK, optimizing consumer partition rebalancing, idempotent processing and Avro schemas to sustain 10,000+ messages per second with sub-80ms processing latency.",
      "Optimized PostgreSQL and Oracle query execution through composite indexes, Redis caching and connection pooling, validating changes through automated CI/CD tests to sustain 99.99% availability and reduce query execution time by 35%."
    ],
    "skills": [
      "Java",
      "Spring Boot",
      "REST APIs",
      "OAuth2",
      "JWT",
      "mTLS",
      "Apache Kafka",
      "Avro",
      "AWS EKS",
      "AWS MSK",
      "Docker",
      "PostgreSQL",
      "Oracle",
      "Redis",
      "CI/CD"
    ]
  },
  {
    "role": "Software Engineer",
    "company": "Codegnan IT Solutions Pvt Ltd",
    "period": "May 2023 – July 2023",
    "location": "India",
    "theme": "fullstack",
    "details": [
      "Designed and delivered a full-stack social platform using TypeScript, React, Node.js, Express and MongoDB, integrating bidirectional WebSocket messaging to support low-latency communication for 10,000+ active users.",
      "Containerized backend services using Docker, standardized JSON REST API contracts and automated unit and integration testing using Jest within CI/CD pipelines to prevent frontend-backend regressions and stabilize weekly releases.",
      "Optimized Node.js event loops and asynchronous request handling under concurrent chat traffic while securing 50+ REST endpoints through JWT authentication, role-based authorization and request validation."
    ],
    "skills": [
      "TypeScript",
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "WebSockets",
      "REST APIs",
      "Docker",
      "Jest",
      "JWT",
      "RBAC",
      "CI/CD"
    ]
  }
];

export const publications: Publication[] = [
  {
    id: 'pub-blood',
    title: 'Machine Learning Based Automated Blood Sugar Regulatory System',
    venue:
      'IEEE, ICSCSS 2024: 2nd International Conference on Sustainable Computing and Smart Systems; pp 1106–1114',
    date: 'August 20, 2024',
    url: 'https://ieeexplore.ieee.org/document/10625421',
    description:
      'Built and evaluated ML ensembles for insulin regulation with an emphasis on reliable prediction under real-world monitoring constraints.',
  },
  {
    id: 'pub-parking',
    title: 'An IoT-Based Intelligent Smart Parking System with Effective Communication System',
    venue:
      'Springer, ICMEET 2023: Proceedings of 8th International Conference on Microelectronics, Electromagnetics and Telecommunications; pp 255–265',
    date: 'May 19, 2024',
    url: 'https://link.springer.com/chapter/10.1007/978-981-97-0767-6_22',
    description:
      'Designed an IoT-enabled parking workflow focused on dependable data capture, communication reliability, and operational visibility.',
  },
  {
    id: 'pub-agri',
    title:
      'Precision Agriculture Through Stress Monitoring in Crops with Multispectral Remote Sensing Data',
    venue:
      'Springer, ICIPCN 2023: Fourth International Conference on Image Processing and Capsule Networks; pp 425–434',
    date: 'November 18, 2023',
    url: 'https://link.springer.com/chapter/10.1007/978-981-99-7093-3_28',
    description:
      'Developed a multispectral computer vision pipeline to detect crop stress signals with repeatable experiments and robust validation.',
  },
];

export const education: Education[] = [
  {
    degree: 'Master of Science in Computer Science and Engineering',
    institution: 'University at Buffalo',
    start: 'August 2024',
    end: 'January 2026',
    cgpa: '3.76/4.0',
    location: 'Buffalo, NY',
    logo: '/education/university-at-buffalo.png',
    coursework: [
      'Machine Learning',
      'Deep Learning',
      'Data Models and Query Languages',
      'Algorithms Design and Analysis',
      'Computer Security',
      'Data Intensive Computing',
      'Operating Systems',
      'Statistical Data Mining II',
      'Intro to Entrepreneurship',
      'Computer Vision',
    ],
    details: [],
  },
  {
    degree: 'Bachelor of Technology in Information Technology',
    institution: 'Velagapudi Ramakrishna Siddhartha Engineering College',
    start: 'August 2020',
    end: 'April 2024',
    cgpa: '8.78/10',
    location: 'India',
    logo: '/education/siddhartha-engineering-college.png',
    coursework: [
      'Data Structures & Algorithms',
      'Operating Systems',
      'Database Management Systems',
      'Computer Networks',
      'Software Engineering',
      'Machine Learning',
      'Deep Learning',
      'Full-Stack Web Development (React)',
      'Cloud Computing',
      'Data Analytics (Python)',
      'Distributed Systems',
      'Big Data Systems',
    ],
    details: [],
  },
];