import { 
  Megaphone, ShieldCheck, Terminal, Cpu, Cloud, CodeXml 
} from 'lucide-react';

export const coursesData = [
  {
    id: 'digital-marketing',
    title: 'Digital Marketing & AI-Driven Growth',
    shortTitle: 'Digital Marketing',
    icon: Megaphone,
    duration: '3 Months (12 Weeks)',
    level: 'Beginner to Advanced',
    eligibility: 'Plus Two / Graduation / Working Professionals',
    fees: '₹25,000',
    overview: 'Master the entire digital marketing spectrum with a heavy emphasis on AI-driven growth hacks, automation, programmatic advertising, and data analytics. Learn how to write copies with AI, run automated ads on Meta and Google, and scale organic traffic with advanced SEO.',
    tools: [
      'Google Analytics 4', 'Meta Ads Manager', 'Google Ads Editor', 
      'SEMrush', 'Ahrefs', 'Mailchimp', 'ChatGPT (Prompt Marketing)', 
      'Midjourney (Creative Gen)', 'HubSpot CRM'
    ],
    curriculum: [
      {
        week: 'Weeks 1-2',
        title: 'Core Marketing Foundations & Advanced SEO',
        topics: ['Search Engine Optimization (SEO) algorithms', 'On-page, Off-page, and Technical SEO', 'Keyword research & search intent mapping', 'Schema Markup and Core Web Vitals audit']
      },
      {
        week: 'Weeks 3-4',
        title: 'Search Engine Marketing (SEM) & PPC',
        topics: ['Google Search, Display, and Video campaigns', 'Bid strategies optimization & Quality Score improvement', 'Conversion Tracking setup via GTM', 'Remarketing and Smart Campaigns']
      },
      {
        week: 'Weeks 5-6',
        title: 'Social Media Advertising (Meta & LinkedIn Ads)',
        topics: ['Meta Pixel setup and custom conversions', 'Audience segmentation & Lookalike targeting', 'Copywriting & Creative execution templates', 'A/B testing ad accounts']
      },
      {
        week: 'Weeks 7-8',
        title: 'AI Marketing & Content Engineering',
        topics: ['AI tools for copy generation (Jasper, ChatGPT)', 'AI image creation for ads (Midjourney, Canva Pro)', 'AI automation workflows with Make.com & Zapier', 'Content strategy blueprints']
      },
      {
        week: 'Weeks 9-10',
        title: 'Email Marketing & Growth Funnels',
        topics: ['Lead magnet creations & opt-in funnels', 'Email sequence automation & drip campaigns', 'A/B testing subject lines', 'CRM database segmentation']
      },
      {
        week: 'Weeks 11-12',
        title: 'GA4 Analytics, Reporting & Capstone Project',
        topics: ['Google Analytics 4 custom dashboard creation', 'UTM parameter tracking', 'ROI analysis & attribution modeling', 'Real-world client campaign project']
      }
    ],
    careerOpportunities: [
      'Digital Marketing Manager', 'SEO Specialist', 'PPC & Ads Manager', 
      'Growth Hacker', 'Social Media Strategist', 'AI Marketing Consultant'
    ]
  },
  {
    id: 'software-testing',
    title: 'AI-Integrated Software Testing & Automation',
    shortTitle: 'Software Testing',
    icon: ShieldCheck,
    duration: '4 Months (16 Weeks)',
    level: 'Beginner to Advanced',
    eligibility: 'B.Tech / MCA / BCA / B.Sc CS / Career Switchers',
    fees: '₹35,000',
    overview: 'Accelerate your testing career by learning Manual testing alongside automation frameworks like Selenium and Playwright. The curriculum is augmented with modern AI-assisted test-case generation, Postman API testing, SQL queries, and CI/CD pipelines to match todays SDLC standards.',
    tools: [
      'Selenium WebDriver', 'Playwright', 'Postman', 'Jira (Agile)', 
      'Git / GitHub', 'Jenkins (CI/CD)', 'JUnit / TestNG', 
      'GitHub Copilot for Testing', 'Katalon Studio'
    ],
    curriculum: [
      {
        week: 'Weeks 1-3',
        title: 'Manual Testing & Agile Methodology',
        topics: ['Software Development Life Cycle (SDLC) & STLC', 'Test Case design techniques (Boundary Value, Partition)', 'Defect management lifecycle using Jira', 'Agile, Scrum, and Kanban ceremonies']
      },
      {
        week: 'Weeks 4-6',
        title: 'Core Java for Test Automation',
        topics: ['Object-Oriented Programming (OOP) concepts', 'Java Collections Framework', 'Exception handling & File I/O operations', 'Writing clean, testable automation code']
      },
      {
        week: 'Weeks 7-10',
        title: 'Selenium WebDriver Frameworks',
        topics: ['Locators & XPath strategies', 'Page Object Model (POM) architecture', 'TestNG assertion & parallel test execution', 'Data-driven testing with Apache POI']
      },
      {
        week: 'Weeks 11-12',
        title: 'Modern Playwright & JS Automation',
        topics: ['Playwright architecture vs Selenium', 'Writing tests in JavaScript/TypeScript', 'Auto-waiting, API interception, and network mocking', 'Visual regression testing']
      },
      {
        week: 'Weeks 13-14',
        title: 'API Testing (Postman & RestAssured) & SQL',
        topics: ['HTTP methods (GET, POST, PUT, DELETE)', 'Writing assertions in Postman', 'RestAssured Java API libraries', 'SQL database schema & join queries']
      },
      {
        week: 'Weeks 15-16',
        title: 'AI Testing, ISTQB prep & CI/CD',
        topics: ['AI-based test case generators (Copilot, Codium)', 'Configuring test suites in Git/Jenkins CI/CD', 'ISTQB Foundation Level exam preparation', 'Mock interview tests & Resume prep']
      }
    ],
    careerOpportunities: [
      'QA Automation Engineer', 'Software Development Engineer in Test (SDET)', 
      'Manual Test Engineer', 'API Testing Specialist', 'Quality Assurance Analyst'
    ]
  },
  {
    id: 'python-full-stack',
    title: 'Python Full Stack Development (React & Django)',
    shortTitle: 'Python Full Stack',
    icon: Terminal,
    duration: '6 Months (24 Weeks)',
    level: 'Beginner to Professional',
    eligibility: 'Graduates / Engineers / Aspiring Developers',
    fees: '₹48,000',
    overview: 'A complete end-to-end coding program designed to build production-grade web applications. Master frontend user interfaces with React and ES6 JavaScript, power them with backend Python Django REST APIs, configure databases, and deploy on modern cloud servers using Docker.',
    tools: [
      'React.js', 'Django / Django REST Framework', 'PostgreSQL / SQLite', 
      'HTML5 / CSS3 / ES6 JS', 'Tailwind CSS', 'Docker', 
      'Git & GitHub', 'Postman', 'VS Code'
    ],
    curriculum: [
      {
        week: 'Weeks 1-4',
        title: 'Frontend Foundations (HTML5, CSS3, Tailwind)',
        topics: ['Semantic markup, grids, and flexbox design', 'Tailwind CSS utilities and responsive styling', 'CSS animations and media queries', 'Vanilla JS essentials (DOM, Events)']
      },
      {
        week: 'Weeks 5-8',
        title: 'Modern JavaScript (ES6+) & React Development',
        topics: ['Asynchronous JS (Promises, Fetch, Async/Await)', 'React Hooks (useState, useEffect, useContext)', 'React Router DOM for SPA routing', 'State management (Redux Toolkit) & Form handling']
      },
      {
        week: 'Weeks 9-12',
        title: 'Python Programming Core & OOP',
        topics: ['Data structures (Lists, Dicts, Sets)', 'Object-Oriented Programming (OOP) in Python', 'Decorators, Generators, and context managers', 'Unit testing with PyTest']
      },
      {
        week: 'Weeks 13-16',
        title: 'Django Web Framework',
        topics: ['Django MVT architecture', 'ORM (Object Relational Mapping) and Migrations', 'User Authentication and Custom Users', 'Django Template Engine & Forms']
      },
      {
        week: 'Weeks 17-20',
        title: 'Django REST Framework (DRF) & DB Integrations',
        topics: ['Building RESTful APIs', 'Serializers, ViewSets, and Router patterns', 'JWT (JSON Web Token) authentication', 'PostgreSQL schema design & optimization']
      },
      {
        week: 'Weeks 21-24',
        title: 'Docker, Cloud Deployment & Capstone Project',
        topics: ['Containerizing application with Docker & Docker Compose', 'Deploying on Cloud (AWS / Render / DigitalOcean)', 'CI/CD pipelines with GitHub Actions', 'Full-scale portfolio project review']
      }
    ],
    careerOpportunities: [
      'Full Stack Web Developer', 'Backend Python Engineer', 'Frontend React Developer', 
      'Python Django Developer', 'Software Engineer'
    ]
  },
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence & Generative AI Engineering',
    shortTitle: 'Artificial Intelligence',
    icon: Cpu,
    duration: '5 Months (20 Weeks)',
    level: 'Intermediate',
    eligibility: 'Basic programming knowledge (Python preferred)',
    fees: '₹55,000',
    overview: 'Step into the future. Transition from standard programming to building AI agents, Generative AI models, Retrieval-Augmented Generation (RAG) pipelines, and prompt engineering solutions. Learn how to train ML models and build custom LLM-powered applications.',
    tools: [
      'Python (Pandas, NumPy)', 'Scikit-Learn', 'OpenAI API / Claude API', 
      'LangChain', 'LlamaIndex', 'Pinecone (Vector DB)', 
      'Hugging Face', 'Hugging Face Transformers', 'Streamlit'
    ],
    curriculum: [
      {
        week: 'Weeks 1-4',
        title: 'Python for Data Science & ML Basics',
        topics: ['NumPy, Pandas, and Matplotlib data manipulation', 'Supervised Learning (Regression, Classification)', 'Unsupervised Learning (K-Means, PCA)', 'Model evaluation and hyperparameter tuning']
      },
      {
        week: 'Weeks 5-8',
        title: 'Deep Learning & Neural Networks',
        topics: ['Artificial Neural Networks (ANN) foundations', 'PyTorch / TensorFlow fundamentals', 'Computer Vision (CNN) & NLP basics', 'Transfer Learning using pre-trained models']
      },
      {
        week: 'Weeks 9-11',
        title: 'Large Language Models (LLMs) & Prompt Engineering',
        topics: ['Transformer architecture explained', 'System vs User prompts, few-shot prompting, and chain of thought', 'OpenAI, Anthropic, and open-source models (Llama)', 'API integration and rate limits management']
      },
      {
        week: 'Weeks 12-14',
        title: 'Vector Databases & RAG Pipelines',
        topics: ['Embeddings definition and text vectorization', 'Pinecone, ChromaDB, or Milvus setups', 'Retrieval-Augmented Generation (RAG) implementation', 'Semantic search systems building']
      },
      {
        week: 'Weeks 15-17',
        title: 'LangChain & Autonomous AI Agents',
        topics: ['LangChain chains, memory buffers, and routers', 'LlamaIndex data loading and connectors', 'Building tools-enabled autonomous AI agents', 'Multi-agent frameworks orchestration']
      },
      {
        week: 'Weeks 18-20',
        title: 'AI Deployment & Ethics',
        topics: ['Building interactive web UI with Streamlit', 'Deploying AI applications on Hugging Face Spaces', 'AI safety, compliance, guardrails, and ethics', 'Comprehensive Agent Capstone']
      }
    ],
    careerOpportunities: [
      'AI Engineer', 'Prompt Engineer', 'Machine Learning Engineer', 
      'Generative AI Specialist', 'NLP Developer', 'AI Solutions Architect'
    ]
  },
  {
    id: 'cloud-devops',
    title: 'Cloud Computing & DevOps Engineering',
    shortTitle: 'Cloud & DevOps',
    icon: Cloud,
    duration: '4 Months (16 Weeks)',
    level: 'Intermediate',
    eligibility: 'Basic knowledge of Linux / Network / Programming',
    fees: '₹40,000',
    overview: 'Learn how to automate, deploy, and scale application infrastructures. This course takes you through Linux commands, AWS cloud administration, Docker containers, Kubernetes container orchestration, and automating Jenkins/GitHub Actions pipelines.',
    tools: [
      'AWS (EC2, S3, IAM, RDS)', 'Docker', 'Kubernetes (EKS)', 
      'Jenkins / GitHub Actions', 'Terraform (IaC)', 'Ansible', 
      'Linux / Bash Scripting', 'Prometheus & Grafana', 'Git'
    ],
    curriculum: [
      {
        week: 'Weeks 1-3',
        title: 'Linux Fundamentals & Shell Scripting',
        topics: ['Linux directory structures, commands, and file permissions', 'SSH and network configurations', 'Shell scripting basics for automation', 'Process management and cron scheduling']
      },
      {
        week: 'Weeks 4-6',
        title: 'AWS Cloud Administration',
        topics: ['AWS VPC and network architecture', 'EC2 compute instances and load balancing (ALB)', 'AWS IAM security policies', 'Database storage (S3, RDS, DynamoDB)']
      },
      {
        week: 'Weeks 7-9',
        title: 'Infrastructure as Code (Terraform) & Configuration',
        topics: ['Terraform providers, variables, and states', 'Writing reusable Terraform modules', 'Ansible playbooks for host configuration', 'Infrastructure automation flow']
      },
      {
        week: 'Weeks 10-11',
        title: 'Docker Containerization',
        topics: ['Writing clean Dockerfiles', 'Multi-stage builds and image size optimization', 'Docker volumes, networking, and security', 'Docker Compose multi-container deployments']
      },
      {
        week: 'Weeks 12-14',
        title: 'Kubernetes Container Orchestration',
        topics: ['Kubernetes architecture (Control plane and nodes)', 'Deployments, ReplicaSets, Services, and Ingress', 'Volume claims and ConfigMaps/Secrets', 'Running K8s locally (Minikube/Kind)']
      },
      {
        week: 'Weeks 15-16',
        title: 'GitOps, CI/CD pipelines & Monitoring',
        topics: ['Setting up automated pipelines (GitHub Actions, Jenkins)', 'GitOps practices with ArgoCD', 'Monitoring setups with Prometheus and Grafana', 'Final Infrastructure capstone setup']
      }
    ],
    careerOpportunities: [
      'DevOps Engineer', 'Cloud Site Reliability Engineer (SRE)', 'Platform Engineer', 
      'Cloud Administrator', 'Build and Release Engineer'
    ]
  },
  {
    id: 'cyber-security',
    title: 'Cyber Security & Advanced Ethical Hacking',
    shortTitle: 'Cyber Security',
    icon: CodeXml,
    duration: '4 Months (16 Weeks)',
    level: 'Beginner to Advanced',
    eligibility: 'BCA / B.Sc CS / MCA / Working Professionals',
    fees: '₹45,000',
    overview: 'Secure modern digital assets. Master networking protocols, penetration testing methodologies, OWASP Top 10 vulnerabilities, and standard ethical hacking utility suites like Nmap, Wireshark, Metasploit, and Kali Linux.',
    tools: [
      'Kali Linux', 'Wireshark', 'Nmap', 'Burp Suite Pro', 
      'Metasploit Framework', 'OWASP ZAP', 'Hydra', 
      'John the Ripper', 'Snort (IDS)'
    ],
    curriculum: [
      {
        week: 'Weeks 1-3',
        title: 'Networking Essentials & Security Basics',
        topics: ['OSI model, TCP/IP handshake, subnetting', 'Network protocols analysis (DNS, HTTP, SSL)', 'Cryptography concepts (Symmetric, Asymmetric, Hashing)', 'Vulnerability assessment lifecycles']
      },
      {
        week: 'Weeks 4-6',
        title: 'Information Gathering & Reconnaissance',
        topics: ['Active and Passive OSINT techniques', 'Network scanning with Nmap and Zenmap', 'Port scanning and banner grabbing', 'Exploiting misconfigured firewalls']
      },
      {
        week: 'Weeks 7-9',
        title: 'Vulnerability Analysis & Penetration Testing',
        topics: ['Vulnerability scanners (Nessus, OpenVAS)', 'Exploitation frameworks (Metasploit)', 'Post-exploitation commands & privilege escalation', 'Wireless networks auditing (Aircrack-ng)']
      },
      {
        week: 'Weeks 10-12',
        title: 'OWASP Top 10 Web Application Pentesting',
        topics: ['SQL Injection (SQLi) attacks & prevention', 'Cross-Site Scripting (XSS) filters testing', 'CSRF (Cross-Site Request Forgery)', 'Intercepting traffic using Burp Suite Proxy']
      },
      {
        week: 'Weeks 13-14',
        title: 'System Hacking & Malware Analysis',
        topics: ['Trojan, Virus, and Worm structures', 'Social Engineering toolkits (SET) phishing', 'Active Directory security assessment', 'Buffer overflow basics']
      },
      {
        week: 'Weeks 15-16',
        title: 'Defensive Security & Incident Response',
        topics: ['Firewalls, IDS, and IPS configuration (Snort)', 'Log analysis and threat hunting basics', 'Ethical Hacking reports compiling', 'Compliance audits preparation (ISO 27001)']
      }
    ],
    careerOpportunities: [
      'Certified Ethical Hacker (CEH)', 'Cyber Security Analyst', 'Penetration Tester', 
      'Information Security Specialist', 'Security Operations Center (SOC) Analyst'
    ]
  }
];
