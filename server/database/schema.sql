-- CareerAgent AI Database Schema (SQLite)
-- Database File: careeragent.db

PRAGMA foreign_keys = ON;

-- ============================================================================
-- 1. USERS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    phone TEXT,
    college TEXT,
    department TEXT,
    year_of_study INTEGER,
    skills TEXT, -- Stored as comma-separated values or JSON string
    resume_url TEXT,
    role TEXT CHECK(role IN ('student', 'admin')) DEFAULT 'student',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================================
-- 2. OPPORTUNITIES TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS opportunities (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    category TEXT CHECK(category IN ('Job', 'Internship', 'Hackathon', 'Scholarship', 'Research Funding')) NOT NULL,
    organization TEXT NOT NULL,
    location TEXT NOT NULL,
    eligibility TEXT,
    salary_or_prize TEXT,
    application_url TEXT NOT NULL,
    deadline DATETIME,
    skills_required TEXT, -- Stored as comma-separated values or JSON string
    logo TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================================
-- 3. BOOKMARKS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS bookmarks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    opportunity_id INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (opportunity_id) REFERENCES opportunities(id) ON DELETE CASCADE,
    UNIQUE(user_id, opportunity_id)
);

-- ============================================================================
-- 4. APPLICATIONS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS applications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    opportunity_id INTEGER NOT NULL,
    status TEXT CHECK(status IN ('applied', 'under_review', 'shortlisted', 'rejected', 'accepted')) DEFAULT 'applied',
    applied_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (opportunity_id) REFERENCES opportunities(id) ON DELETE CASCADE,
    UNIQUE(user_id, opportunity_id)
);

-- ============================================================================
-- 5. NOTIFICATIONS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS notifications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    is_read INTEGER DEFAULT 0 CHECK(is_read IN (0, 1)),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ============================================================================
-- INDEXES
-- ============================================================================
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_opportunities_category ON opportunities(category);
CREATE INDEX IF NOT EXISTS idx_opportunities_deadline ON opportunities(deadline);
CREATE INDEX IF NOT EXISTS idx_bookmarks_user_id ON bookmarks(user_id);
CREATE INDEX IF NOT EXISTS idx_applications_user_id ON applications(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);

-- ============================================================================
-- SAMPLE DATA INSERTS (12 Realistic Opportunities across all 5 Categories)
-- ============================================================================

INSERT INTO opportunities (
    title, description, category, organization, location, eligibility, salary_or_prize, application_url, deadline, skills_required, logo
) VALUES 
(
    'Junior Software Engineer (Full Stack)',
    'Join our Core Product Engineering team to build scalable microservices and intuitive student-facing React interfaces. Mentorship provided by senior architects.',
    'Job',
    'TechCorp Global',
    'Remote / New York, NY',
    'Graduating Students or Recent Graduates in CS / IT / Electrical Engineering',
    '$95,000 - $115,000 / year',
    'https://careers.google.com',
    '2026-09-30 23:59:59',
    'React, Node.js, TypeScript, PostgreSQL, REST APIs',
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=128&auto=format&fit=crop'
),
(
    'AI & Machine Learning Engineer',
    'Build and deploy fine-tuned open-source LLMs and retrieval-augmented generation (RAG) pipelines for enterprise semantic search systems.',
    'Job',
    'NeuralMind Systems',
    'San Francisco, CA (Hybrid)',
    'BS/MS in Computer Science, Data Science, or related STEM field',
    '$120,000 - $140,000 / year',
    'https://careers.github.com',
    '2026-10-15 23:59:59',
    'Python, PyTorch, LangChain, Hugging Face, Vector Databases',
    'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=128&auto=format&fit=crop'
),
(
    'Summer 2027 AI Research Intern',
    '12-week intensive research internship working on generative diffusion models and agentic workflow orchestration under top industry researchers.',
    'Internship',
    'DeepScale Labs',
    'Remote',
    'Currently enrolled Undergraduate or Master students (Year 2, 3, or 4)',
    '$50 / hour stipend',
    'https://research.google',
    '2026-11-01 23:59:59',
    'Python, PyTorch, CUDA, Mathematics, Algorithm Design',
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=128&auto=format&fit=crop'
),
(
    'Frontend Developer Internship',
    'Collaborate with UI/UX designers to craft responsive web applications, design systems, and micro-interactions using React, Tailwind CSS, and Vite.',
    'Internship',
    'PixelCraft Studio',
    'Austin, TX (Remote Available)',
    'Enrolled in relevant diploma or degree program; strong portfolio required',
    '$35 / hour stipend',
    'https://internshala.com',
    '2026-08-25 23:59:59',
    'JavaScript, React, Tailwind CSS, HTML5, Git',
    'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=128&auto=format&fit=crop'
),
(
    'Global Agentic AI Hackathon 2026',
    '48-hour global online hackathon challenging developers to build autonomous multi-agent systems that solve real-world sustainability and education challenges.',
    'Hackathon',
    'OpenAI & DevPost Network',
    'Online / Global',
    'Open to all university students and developers worldwide',
    '$50,000 Total Prize Pool + Cloud Credits',
    'https://devpost.com',
    '2026-09-12 18:00:00',
    'Agentic Frameworks, Python, JavaScript, API Integration, Prompt Engineering',
    'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=128&auto=format&fit=crop'
),
(
    'Web3 & AI Climate Hackathon',
    'Build decentralized AI protocols and open data tools tracking carbon metrics and environmental impact.',
    'Hackathon',
    'GreenTech Foundation',
    'Berlin, Germany & Online',
    'Individual or teams up to 4 members',
    '€25,000 Grant Prize Pool',
    'https://hackerearth.com',
    '2026-10-05 23:59:59',
    'Smart Contracts, Node.js, Python, Data Visualization',
    'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=128&auto=format&fit=crop'
),
(
    'Women in STEM Leadership Scholarship 2026',
    'Merit-based national scholarship program recognizing outstanding female undergraduate students pursuing degrees in Computer Science, AI, and Robotics.',
    'Scholarship',
    'Ada Lovelace Foundation',
    'National (US & Canada)',
    'Female undergraduate students enrolled in accredited STEM degree programs (Min. GPA 3.5)',
    '$10,000 One-time Award + Executive Mentorship',
    'https://ycombinator.com/jobs',
    '2026-10-31 23:59:59',
    'Leadership, Community Involvement, Academic Excellence',
    'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=128&auto=format&fit=crop'
),
(
    'NextGen Innovators Education Grant',
    'Financial scholarship supporting underrepresented students demonstrating high potential in software development and technology entrepreneurship.',
    'Scholarship',
    'FutureTech Fund',
    'Global',
    'Full-time undergraduate students from socio-economically underprivileged backgrounds',
    '$7,500 Academic Grant',
    'https://linkedin.com/jobs',
    '2026-11-15 23:59:59',
    'Project Portfolio, Personal Statement, Academic Record',
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=128&auto=format&fit=crop'
),
(
    'Undergraduate Quantum Computing Research Grant',
    'Seed research funding for undergraduate researchers proposing novel algorithms in quantum simulation or quantum error correction.',
    'Research Funding',
    'National Quantum Institute',
    'On-Campus / Partner Labs',
    'Undergraduate CS / Physics / Math students with faculty advisor approval',
    '$15,000 Project Research Grant',
    'https://arxiv.org',
    '2026-12-01 23:59:59',
    'Quantum Mechanics, Qiskit, Python, Mathematical Modeling',
    'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=128&auto=format&fit=crop'
),
(
    'Autonomous Multi-Agent Robotics Fellowship',
    'Full research fellowship funding 6 months of independent research on swarm robotics and multi-agent coordination frameworks.',
    'Research Funding',
    'Robotics Research Alliance',
    'Boston, MA',
    'Final year undergraduate or incoming MS candidates with prior robotics lab experience',
    '$20,000 Fellowship + Lab Equipment Stipend',
    'https://ai.meta.com',
    '2026-11-30 23:59:59',
    'ROS 2, C++, Python, Control Systems, Computer Vision',
    'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=128&auto=format&fit=crop'
),
(
    'Cloud Systems & DevOps Engineer',
    'Manage automated CI/CD pipelines, Kubernetes clusters, and infrastructure-as-code for high-traffic real-time streaming services.',
    'Job',
    'CloudScale Infrastructure',
    'Seattle, WA (Remote)',
    'Graduating senior or up to 2 years experience in SRE / Systems Engineering',
    '$105,000 - $125,000 / year',
    'https://aws.amazon.com/careers',
    '2026-09-20 23:59:59',
    'Docker, Kubernetes, AWS, Terraform, Linux, CI/CD',
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=128&auto=format&fit=crop'
),
(
    'Cybersecurity Research Internship',
    'Investigate automated vulnerability discovery and AI-assisted malware detection algorithms.',
    'Internship',
    'SecureShield Labs',
    'Washington, DC',
    'Undergraduate CS / Cybersecurity students (Min 3.2 GPA)',
    '$42 / hour stipend',
    'https://microsoft.com/careers',
    '2026-10-01 23:59:59',
    'C/C++, Python, Reverse Engineering, Network Security',
    'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=128&auto=format&fit=crop'
);
