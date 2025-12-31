
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { 
  EnvelopeIcon, 
  PhoneIcon, 
  MapPinIcon, 
  GitHubIcon, 
  LinkedInIcon, 
  AcademicCapIcon, 
  BriefcaseIcon,
  DownloadIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronDownIcon,
  TableauIcon,
  PlayIcon,
  PauseIcon,
  Bars3Icon,
  XMarkIcon
} from './components/Icons';

// --- DATA ---
const PROFILE = {
  name: "Venkata Gowtham Nath Putcha",
  title: "Data and Systems Analyst",
  image: "https://public.tableau.com/avatar/60e49b61-cfd7-46c8-b250-512c1a62f2e8.jpeg",
  location: "Mount Pleasant, MI, 48858",
  address: "806 W, Apt 6, Broomfield Road, Mount Pleasant, MI, 48858",
  email: "gowthamnath18@gmail.com",
  secondaryEmail: "putch1v@cmich.edu",
  phone: "+1 (989) 944-7780",
  secondaryPhone: "+91 7330924388",
  socials: {
    linkedin: "https://www.linkedin.com/in/venkata-gowtham-nath-putcha/",
    github: "https://github.com/gowthamnath?tab=repositories",
    tableau: "https://public.tableau.com/app/profile/venkata.gowtham.nath.putcha/vizzes",
    leetcode: "https://leetcode.com"
  },
  summary: "Results-driven IT and Data Analytics professional with 5+ years of experience across production support operations, Data analytics, and digital marketing analytics, with proven expertise in managing critical applications, transforming complex data into actionable insights that drive operational efficiency and business growth.",
  personalDetails: {
    fullName: "Venkata Gowtham Nath Putcha",
    birthDate: "April 30, 1999", 
    job: "Data Analytics & Engineering, IT Operations", 
    domain: "BFSI, Digital Marketing",
    languages: "English, Telugu, Hindi"
  }
};

const EDUCATION = [
  {
    school: "Central Michigan University",
    location: "Mt. Pleasant, MI, USA",
    degree: "Master of Science, Information Systems",
    date: "Aug’24 – May’26",
    gpa: "3.94/4.0",
    awards: ["IS Endowed Student Award for Academic Excellence — Business Information Systems Department, College of Business Administration"],
    involvement: ["Active Member, Data Analytics Club", "Volunteer, CMU Student Food Pantry"]
  },
  {
    school: "CMR Institute of Technology",
    location: "Hyderabad, Telangana, India",
    degree: "Bachelor of Technology, Mechanical Engineering",
    date: "July’17 – July’21",
    gpa: "3.5/4.0",
    technicalEngagement: ["Volunteered for International Conference on Manufacturing and Material Science Engineering (ICMMSE-2019)"],
    extracurricular: ["Participated in an Elocution Competition conducted by the ISKCON group", "Actively participated in inter-campus quizzes"]
  }
];

const SKILLS = {
  "Programming Languages": ["Python for Data Analysis (NumPy, Pandas, Matplotlib, Seaborn, Scikit-learn)", "Java/J2EE"],
  Analytics: ["Tableau", "Tableau Prep Builder", "Power BI – DAX & Power Query", "Power Query/Power Pivot", "VBA & Macros", "SharePoint Lists", "MS Office suite"],
  Databases: ["MySQL", "Oracle DB", "IBM DB2"],
  Statistics: ["Statistical Analysis", "Hypothesis Testing", "Regression", "Descriptive Statistics", "Inferential Statistics"],
  Tools: ["Splunk", "ElasticSearch", "Kibana", "Grafana", "BMC Control-M", "Datadog", "Dynatrace", "ServiceNow", "JIRA", "Microsoft Office Suite"],
  OS: ["Windows", "Linux", "Unix"],
  Soft: ["Problem-Solving", "Communication", "Stakeholder Communication"]
};

const EXPERIENCE = [
  {
    role: "Data and Marketing Analytics Intern",
    company: "Holly Picano Digital Marketing",
    location: "Winter Garden, Florida (Remote)",
    date: "June’2025 – Present",
    points: [
      "Analyzed marketing campaign performance across multiple platforms, focusing on clicks, conversions, and cost-effectiveness to guide strategic Ad investment decisions.",
      "Overseeing the Holly Picano Digital website, applying web development, Squarespace design, low-code development and UI/UX skills to improve user experience and site performance.",
      "Collaborating with Marketing and analytic teams to implement SEO strategies, track digital referrals, and utilize programming techniques such as automation, database management, and workflow automation in HighLevel for optimized content and performance tracking.",
      "Creating and optimizing marketing campaigns across social media and search engines using AI-driven tools, Google Analytics, and Meta Business Suite to enhance engagement and reach.",
      "Utilizing Google Analytics, Tableau, and Power BI to analyze trends, generate insights, automate reporting, and ensure compliance with industry standards"
    ]
  },
  {
    role: "Production Support Analyst",
    company: "Tata Consultancy Services Limited",
    location: "San Antonio, Texas (Remote)",
    date: "Aug’2021– July’2024",
    points: [
      "Spearheaded Java application support in production environments, aligning with operational requirements and business objectives.",
      "Monitored production jobs and resolved batch failures through technical troubleshooting, ensuring a 95% first-pass resolution rate and decreasing incident resolution time by 30%.",
      "Collaborated with business partners and IT teams to efficiently resolve issues, participating in 100+ Major Incident calls and achieving an average incident resolution time reduction of 20% during critical situations.",
      "Built real-time Kibana dashboards to monitor member impact across Money Movement applications, enabling early detection of issues and significantly reducing pain minutes by improving incident response and impact visibility.",
      "Well-versed in ACH payment processing, NACHA operating rules & regulatory compliance ensuring efficient money movement.",
      "Established robust monitoring protocols using ServiceNow, developing 10+ Unix/Shell scripts to automate critical production tasks, reducing manual intervention by 40% and saving 300+ hours annually.",
      "Participated in change implementation and post-incident review calls by joining bridge calls with business stakeholders and vendors, adhering to ITIL practices to ensure minimal business disruption.",
      "Utilized Splunk and Elasticsearch to analyze incident logs, identify root causes, and resolve user issues within defined SLAs, ensuring minimal disruption to the user experience.",
      "Responsible for conducting major incident postmortems and sharing timely reports with senior leadership."
    ]
  }
];

const PROJECTS = [
  {
    title: "Fraud Detection Prediction App",
    tech: "Python, Streamlit, Machine Learning",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800",
    github: "https://github.com/gowthamnath/Fraud-Detection-Using-LightGBM"
  },
  {
    title: "Sales Performance Analysis",
    tech: "Python, SQL",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    github: "https://github.com/gowthamnath/Sales_Data_Analysis"
  },
  {
    title: "Marketing Campaign Analysis",
    tech: "Python, Pandas, Scikit-learn",
    image: "https://images.unsplash.com/photo-1533750516457-a7f992034fec?auto=format&fit=crop&q=80&w=800",
    github: "https://github.com/gowthamnath/Marketing-Campaign-Analysis"
  },
  {
    title: "The Economics of US Immigration - Insights with Tableau",
    tech: "Tableau, Data Visualization, Economic Analysis",
    image: "https://www.ucdavis.edu/sites/default/files/styles/sf_landscape_16x9/public/media/images/immigration-us-uc-davis.webp?h=854a7be2&itok=DbEfqzuG",
    github: "https://github.com/gowthamnath/The-Economics-of-US-Immigration---Insights-with-Tableau-"
  },
  {
    title: "Telecom Customer Churn Prediction",
    tech: "Python, Machine Learning, Scikit-learn",
    image: "https://miro.medium.com/v2/resize:fit:844/1*MyKDLRda6yHGR_8kgVvckg.png",
    github: "https://github.com/gowthamnath/Telecom-Customer-Churn-Prediction"
  },
  {
    title: "Bank Loan Report Dashboard using Power BI",
    tech: "Power BI, DAX, SQL",
    image: "https://www.bankingexchange.com/media/k2/items/cache/7301bf843c3cb6a2285be635f1134f26_XL.jpg?t=20151014_152332",
    github: "https://github.com/gowthamnath/Bank-Loan-Report-Dashboard"
  }
];

const RECOMMENDATIONS = [
  {
    text: "I’ve had the absolute pleasure of working with Venkata Gowtham Nath Putcha. From day one, he’s been a total rock star — consistently delivering great work, showing up with a positive attitude, and taking on every new task with enthusiasm. He’s incredibly smart, quick to learn, and always proactive, regularly asking, “What can I do next?” I truly wish I could keep him on, as his contributions and energy have been invaluable every single day. Any team would be lucky to have him.",
    author: "Holly Picano",
    role: "Founder of Holly Picano Digital | AI Innovator| Published Author Specializing in Generative AI | Forbes-Featured"
  },
  {
    text: "I recruited Gowtham to the Production support role for providing 24/7 support to critical banking applications in one of the acclaimed US Bank. Gowtham has proficient communication skills, he can well handle the clients. He is a quick learner and can adapt to new Digital technologies swiftly. Pleased to have got the opportunity to work with him and would gladly recommend him for any challenging roles.",
    author: "Priya Kumar",
    role: "Assistant Consultant at Tata Consultancy Services Ltd, Canada"
  },
  {
    text: "I had the pleasure of working closely with Gowtham during our time at TCS, and I can confidently say he is an exceptional professional and teammate. His technical skills especially in BFSI were outstanding and his problem-solving ability was second to none. What sets Gowtham apart is his collaborative mindset and willingness to assist others. Whether it was troubleshooting a complex issue or brainstorming innovative solutions, he consistently contributed with enthusiasm and expertise. He is a natural team player who communicates effectively and is always proactive in addressing challenges. His dedication, positive attitude, and strong work ethic made him a vital part of our team. I am certain Gowtham will continue to excel in any role he takes on, and I highly recommend him to any organization.",
    author: "Praveenkumar S",
    role: "Senior Production Support Engineer, BNY Mellon"
  },
  {
    text: "Having closely observed and mentored Gowtham, I can confidently say that he is a highly professional individual. He is technically proficient, an excellent communicator, and always willing to support colleagues and juniors. Gowtham consistently approaches projects not just from a technical perspective, but with a keen understanding of business impact. He firmly believes that every task contributes to business outcomes, and he guides others to adopt this mindset as well. I am confident that he will excel in any role he takes on, and I highly recommend him without hesitation.",
    author: "Satya Kanchibhotla",
    role: "Test Lead, TCS USA"
  },
  {
    text: "I am pleased to recommend Gowtham as a valuable colleague and an essential part of our extended team. Throughout our collaboration, Gowtham consistently demonstrated dedication, professionalism, and a strong commitment to achieving project goals. His expertise in Technical Troubleshooting and Incident Response has significantly contributed to the success of the team's endeavors. I have no doubt that Gowtham would be a valuable asset to any team, and I wholeheartedly endorse him for his outstanding contributions and commitment to excellence.",
    author: "Lavanya Gnanasekar",
    role: "Data Analyst, Graduate Student at University College Dublin, Ireland"
  }
];

const AWARDS = [
  { title: "IS Endowed Student Award", org: "Associated with Central Michigan University", desc: "Awarded for academic excellence, campus involvement, and demonstrated professional experience in Information Systems program." },
  { title: "On-the-Spot Award", org: "Associated with Tata Consultancy Services Limited", desc: "Recognized for consistently delivering exceptional performance throughout the year, ensuring operational continuity and customer satisfaction." },
  { title: "Star of the Month Award", org: "Associated with Tata Consultancy Services Limited", desc: "Awarded for consistently exceeding performance targets and achieving top place in the quarterly Grand Slam competition, demonstrating exceptional dedication and excellence in performance." }
];

const CERTIFICATIONS = [
  "AWS Certified Cloud Practitioner – Issued by Amazon Web Services",
  "Google IT Support Professional – Issued by Coursera"
];

const VOLUNTEERING = [
  "Student Volunteer: Central Michigan University Student Food Pantry, 2024 - Present",
  "Program Coordinator: ICMMSE Conference associated with CMR Institute of Technology, 2019"
];

// --- COMPONENTS ---

const SectionTitle: React.FC<{ children: React.ReactNode, center?: boolean }> = ({ children, center = true }) => (
  <div className={center ? "text-center" : ""}>
    <h2 className="text-3xl font-bold text-slate-100 mb-6 pb-2 border-b border-blue-500/30 inline-block">
      {children}
    </h2>
  </div>
);

const Card: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className = "" }) => (
  <div className={`bg-slate-800/50 border border-slate-700 rounded-xl p-6 hover:border-blue-500/30 transition-colors duration-300 ${className}`}>
    {children}
  </div>
);

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Education", href: "#education" },
    { name: "Projects", href: "#projects" },
    { name: "Recommendations", href: "#recommendations" },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsMenuOpen(false);
    const element = document.querySelector(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || isMenuOpen ? 'bg-slate-950/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'}`}>
      <div className="w-[90%] md:w-[80%] mx-auto relative flex justify-between lg:justify-center items-center">
        
        {/* Mobile/Tablet: Brand or Spacer (Optional, kept minimal) */}
        <div className="lg:hidden text-white font-bold text-xl">
           {/* You can add a logo or name here if desired */}
        </div>

        {/* Desktop Menu (Visible on LG and up) */}
        <div className="hidden lg:flex gap-8 justify-center items-center">
          {navLinks.map(link => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-base font-medium text-slate-300 hover:text-blue-300 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>
        
        {/* Desktop Contact Button (Visible on LG and up) */}
        <a 
          href="#contact" 
          onClick={(e) => handleNavClick(e, "#contact")}
          className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 px-5 py-2 bg-blue-700 hover:bg-blue-600 text-white text-sm font-semibold rounded-full transition-all shadow-md shadow-blue-900/20"
        >
          Contact Me
        </a>

        {/* Mobile/Tablet Menu Toggle */}
        <button 
          className="lg:hidden p-2 text-slate-300 hover:text-white transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
           {isMenuOpen ? <XMarkIcon className="w-8 h-8" /> : <Bars3Icon className="w-8 h-8" />}
        </button>
      </div>

      {/* Mobile/Tablet Dropdown Menu (Vertical Stack) */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-slate-950/95 backdrop-blur-xl border-t border-slate-800 shadow-xl py-6 flex flex-col items-center gap-6 animate-fadeIn">
            {navLinks.map(link => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-lg font-medium text-slate-300 hover:text-blue-400"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact" 
              onClick={(e) => handleNavClick(e, "#contact")}
              className="mt-2 px-8 py-3 bg-blue-700 hover:bg-blue-600 text-white font-semibold rounded-full transition-all shadow-lg shadow-blue-900/30"
            >
              Contact Me
            </a>
        </div>
      )}
    </nav>
  );
};

const Hero: React.FC = () => {
  return (
    <header id="home" className="min-h-screen flex items-center pt-16 relative overflow-hidden bg-slate-950 text-center">
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-slate-700/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="w-[90%] md:w-[80%] mx-auto relative z-10">
        <div className="flex flex-col items-center justify-center gap-6">
          <div className="relative shrink-0">
              <div className="w-40 h-40 md:w-56 md:h-56 rounded-full bg-gradient-to-tr from-blue-600 to-slate-700 p-1 mx-auto shadow-2xl shadow-blue-900/20">
                  <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center overflow-hidden relative group">
                      <img 
                        src={PROFILE.image}
                        alt={PROFILE.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                  </div>
              </div>
          </div>
          <div className="max-w-4xl mx-auto">
            <p className="text-blue-400 font-mono mb-3 text-lg">Hi, my name is</p>
            <h1 className="text-5xl md:text-7xl font-bold text-slate-100 mb-4 tracking-tight">
              Venkata Gowtham <br />
              Nath Putcha.
            </h1>
            <h2 className="text-xl md:text-2xl text-slate-500 font-normal mb-6 max-w-2xl mx-auto">
              Data and Systems Analyst
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              <a href={PROFILE.socials.linkedin} target="_blank" rel="noopener noreferrer" className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg transition-all flex items-center gap-2 border border-slate-700">
                <LinkedInIcon className="w-5 h-5" /> LinkedIn
              </a>
              <a href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer" className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg transition-all flex items-center gap-2 border border-slate-700">
                <GitHubIcon className="w-5 h-5" /> GitHub
              </a>
              <a href={PROFILE.socials.tableau} target="_blank" rel="noopener noreferrer" className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg transition-all flex items-center gap-2 border border-slate-700">
                <TableauIcon className="w-5 h-5" /> Tableau Public
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

const About: React.FC<{ onDownload: () => void; isDownloading: boolean }> = ({ onDownload, isDownloading }) => (
  <section id="about" className="py-12 bg-slate-900">
    <div className="w-[90%] md:w-[80%] mx-auto">
      <SectionTitle>About Me</SectionTitle>
      
      <div className="mb-10 text-slate-300 text-lg leading-relaxed">
        <p className="mb-4">
          I’m Gowtham, a Data and Systems Analyst with 5+ years of professional experience, focused on turning data into meaningful insights and building reliable, scalable systems. I enjoy solving complex problems and transforming ideas into practical, impactful solutions.
        </p>
        
        <p>
          When I’m not immersed in technology, I enjoy playing squash and badminton—sports that keep me active and competitive. I’m also a latte lover who appreciates good coffee as much as clean data. Currently, I’m a graduate student at Central Michigan University, continuing to deepen my technical expertise and analytical mindset.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div className="text-slate-300 leading-relaxed text-lg space-y-6">
          <h3 className="text-xl font-bold text-slate-100 text-left">Profile</h3>
          <p>{PROFILE.summary}</p>
          
          <div className="space-y-2 text-base mt-4 mb-6">
             <div className="flex flex-col sm:flex-row sm:items-baseline">
                <span className="font-bold text-slate-200 min-w-[150px]">Full Name:</span>
                <span className="text-slate-400">{PROFILE.personalDetails.fullName}</span>
             </div>
             <div className="flex flex-col sm:flex-row sm:items-baseline">
                <span className="font-bold text-slate-200 min-w-[150px]">Birth Date:</span>
                <span className="text-slate-400">{PROFILE.personalDetails.birthDate}</span>
             </div>
             <div className="flex flex-col sm:flex-row sm:items-baseline">
                <span className="font-bold text-slate-200 min-w-[150px]">Job:</span>
                <span className="text-slate-400">{PROFILE.personalDetails.job}</span>
             </div>
             <div className="flex flex-col sm:flex-row sm:items-baseline">
                <span className="font-bold text-slate-200 min-w-[150px]">Domain:</span>
                <span className="text-slate-400">{PROFILE.personalDetails.domain}</span>
             </div>
             <div className="flex flex-col sm:flex-row sm:items-baseline">
                <span className="font-bold text-slate-200 min-w-[150px]">Languages Known:</span>
                <span className="text-slate-400">{PROFILE.personalDetails.languages}</span>
             </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex items-center gap-2 text-blue-300">
              <MapPinIcon className="w-5 h-5" /> {PROFILE.location}
            </div>
            <div className="flex items-center gap-2 text-blue-300">
              <EnvelopeIcon className="w-5 h-5" /> {PROFILE.email}
            </div>
          </div>
          <div className="flex flex-wrap gap-4">
            <button 
                onClick={onDownload}
                disabled={isDownloading}
                className="inline-flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-blue-600 text-white font-semibold rounded-lg transition-all border border-slate-700 hover:border-blue-500/50 group cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {isDownloading ? (
                  <span className="w-5 h-5 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  <DownloadIcon className="w-5 h-5 text-blue-400 group-hover:text-white transition-colors" />
                )}
                {isDownloading ? "Generating..." : "Download Resume"}
            </button>
            <a 
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.querySelector('#contact');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg transition-all shadow-lg shadow-blue-900/30 border border-transparent hover:border-blue-400"
            >
               <BriefcaseIcon className="w-5 h-5" />
               Hire Me
            </a>
          </div>
        </div>
        <div>
           <h3 className="text-xl font-bold text-slate-100 mb-6 text-left">Skills</h3>
           <div className="space-y-6">
              {Object.entries(SKILLS).map(([category, items]) => (
                <div key={category}>
                  <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">{category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {items.map(skill => (
                      <span key={skill} className="px-3 py-1 bg-slate-800 text-blue-200 rounded-full text-sm border border-slate-700 hover:border-blue-500/30 transition-colors cursor-default">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  </section>
);

const Experience: React.FC = () => (
  <section id="experience" className="py-12 bg-slate-900">
    <div className="w-[90%] md:w-[80%] mx-auto">
      <SectionTitle>Work Experience</SectionTitle>
      <div className="space-y-6">
        {EXPERIENCE.map((exp, index) => (
          <div key={index} className="bg-slate-900/40 border border-slate-800 rounded-xl p-6 md:p-8 hover:border-blue-500/30 transition-all duration-300 group">
             <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
                <div>
                    <h3 className="text-2xl font-bold text-slate-100 group-hover:text-blue-400 transition-colors mb-1">{exp.role}</h3>
                    <div className="text-lg text-blue-500 font-medium">{exp.company}</div>
                </div>
                <div className="flex flex-col md:items-end gap-2 shrink-0">
                    <span className="inline-block px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-sm font-mono border border-slate-700">
                        {exp.date}
                    </span>
                    <div className="flex items-center gap-1.5 text-slate-500 text-sm">
                        <MapPinIcon className="w-4 h-4" /> 
                        {exp.location}
                    </div>
                </div>
             </div>
             <ul className="space-y-3">
                {exp.points.map((point, i) => (
                  <li key={i} className="flex gap-3 text-slate-300 leading-relaxed text-base">
                    <span className="text-blue-500 mt-1.5 shrink-0">▹</span>
                    <span>{point}</span>
                  </li>
                ))}
             </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Education: React.FC = () => (
  <section id="education" className="py-12 bg-slate-900">
    <div className="w-[90%] md:w-[80%] mx-auto">
        <SectionTitle>Education</SectionTitle>
        <div className="grid md:grid-cols-2 gap-6">
            {EDUCATION.map((edu: any, i) => (
                <Card key={i} className="h-full">
                    <div className="flex flex-col items-start gap-4 text-left h-full">
                        <div className="flex items-center gap-4 w-full">
                            <div className="p-2 bg-slate-900 rounded-md text-blue-400 shrink-0">
                                <AcademicCapIcon className="w-8 h-8" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-100">{edu.school}</h3>
                                <p className="text-slate-500 text-xs mb-0.5">{edu.location}</p>
                                <p className="text-blue-400 text-sm font-medium">{edu.degree}</p>
                            </div>
                        </div>
                        <div className="flex-grow w-full">
                            {edu.specialization && <p className="text-slate-400 text-sm mb-2">{edu.specialization}</p>}
                            <div className="flex justify-between text-slate-500 text-xs mb-2">
                                <span>{edu.date}</span>
                                {edu.gpa && <span className="font-mono text-slate-300">GPA: {edu.gpa}</span>}
                            </div>
                            {edu.coursework && (
                                <p className="text-slate-400 text-sm mt-3 border-t border-slate-700/50 pt-2">
                                    <span className="text-slate-300 font-medium">Relevant Coursework:</span> {edu.coursework}
                                </p>
                            )}
                            {edu.awards && (
                                <div className="mt-3 border-t border-slate-700/50 pt-2">
                                    <p className="text-slate-300 font-medium text-sm mb-1">Honors & Awards</p>
                                    <ul className="list-disc list-inside text-slate-400 text-xs space-y-1 ml-1">
                                        {edu.awards.map((award: string, idx: number) => (
                                            <li key={idx}>{award}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                            {edu.involvement && (
                                <div className="mt-3 border-t border-slate-700/50 pt-2">
                                    <p className="text-slate-300 font-medium text-sm mb-1">Campus Involvement</p>
                                    <ul className="list-disc list-inside text-slate-400 text-xs space-y-1 ml-1">
                                        {edu.involvement.map((inv: string, idx: number) => (
                                            <li key={idx}>{inv}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                            {edu.technicalEngagement && (
                                <div className="mt-3 border-t border-slate-700/50 pt-2">
                                    <p className="text-slate-300 font-medium text-sm mb-1">Technical & Professional Engagement</p>
                                    <ul className="list-disc list-inside text-slate-400 text-xs space-y-1 ml-1">
                                        {edu.technicalEngagement.map((item: string, idx: number) => (
                                            <li key={idx}>{item}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                            {edu.extracurricular && (
                                <div className="mt-3 border-t border-slate-700/50 pt-2">
                                    <p className="text-slate-300 font-medium text-sm mb-1">Co-curricular & Extracurricular Activities</p>
                                    <ul className="list-disc list-inside text-slate-400 text-xs space-y-1 ml-1">
                                        {edu.extracurricular.map((item: string, idx: number) => (
                                            <li key={idx}>{item}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                </Card>
            ))}
        </div>
    </div>
  </section>
);

const Projects: React.FC = () => (
  <section id="projects" className="py-12 bg-slate-900">
    <div className="w-[90%] md:w-[80%] mx-auto">
      <SectionTitle>Featured Projects</SectionTitle>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.map((project: any, i) => (
          <div key={i} className="bg-slate-800/50 border border-slate-700 rounded-xl hover:border-blue-500/30 transition-colors duration-300 flex flex-col h-full group text-left overflow-hidden">
            <div className="h-48 overflow-hidden relative">
               <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
               <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80"></div>
            </div>
            <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-end items-start mb-4">
                  <div className="flex gap-3">
                     <a 
                        href={project.github || "#"} 
                        target={project.github ? "_blank" : undefined} 
                        rel="noopener noreferrer" 
                        className={`flex items-center gap-1 text-slate-400 hover:text-blue-400 transition-colors ${!project.github ? 'opacity-50 cursor-default pointer-events-none' : ''}`}
                        title="View on GitHub"
                        aria-label="View on GitHub"
                     >
                        <GitHubIcon className="w-5 h-5" />
                        <span className="text-sm font-medium">GitHub</span>
                     </a>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-100 mb-2 leading-tight">{project.title}</h3>
                
                <div className="mt-auto pt-4 border-t border-slate-700/50">
                    <p className="text-xs font-mono text-blue-400">
                      {project.tech}
                    </p>
                </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Recommendations: React.FC = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const [isPlaying, setIsPlaying] = useState(true);

    useEffect(() => {
        if (isPlaying && !isHovered) {
            const timer = setInterval(() => {
                setActiveIndex((current) => (current + 1) % RECOMMENDATIONS.length);
            }, 5000);
            return () => clearInterval(timer);
        }
    }, [isPlaying, isHovered]);

    const next = () => setActiveIndex((current) => (current + 1) % RECOMMENDATIONS.length);
    const prev = () => setActiveIndex((current) => (current - 1 + RECOMMENDATIONS.length) % RECOMMENDATIONS.length);

    return (
        <section id="recommendations" className="py-12 bg-slate-900">
            <div className="w-[90%] md:w-[80%] mx-auto">
                <SectionTitle>Recommendations</SectionTitle>
                <div className="mb-8 text-center">
                    <h3 className="text-xl font-bold text-slate-200 mb-2">What People Say About Me</h3>
                    <p className="text-slate-400 text-sm">
                        Selected recommendations from LinkedIn highlighting my work ethic, skills, and collaboration.
                    </p>
                </div>
                <div 
                    className="relative max-w-4xl mx-auto"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    <button onClick={prev} className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 z-10 p-3 bg-slate-800 rounded-full text-slate-400 hover:text-white hover:bg-blue-600 transition-all border border-slate-700 shadow-lg">
                        <ChevronLeftIcon className="w-6 h-6" />
                    </button>
                    <button onClick={next} className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 z-10 p-3 bg-slate-800 rounded-full text-slate-400 hover:text-white hover:bg-blue-600 transition-all border border-slate-700 shadow-lg">
                        <ChevronRightIcon className="w-6 h-6" />
                    </button>
                    <div className="overflow-hidden rounded-xl border-l-4 border-blue-500 bg-slate-800/50 relative">
                        <div 
                            className="flex transition-transform duration-500 ease-in-out" 
                            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                        >
                            {RECOMMENDATIONS.map((rec, index) => (
                                <div key={index} className="w-full flex-shrink-0 p-8 md:p-10 flex flex-col justify-center min-h-[300px]">
                                    <div className="relative z-10">
                                        <div className="absolute -top-4 -left-2 opacity-10 pointer-events-none">
                                            <span className="text-6xl text-blue-200 font-serif">"</span>
                                        </div>
                                        <p className="text-slate-300 italic mb-8 leading-relaxed text-lg text-center md:text-left relative z-10">
                                            "{rec.text}"
                                        </p>
                                        <div className="border-t border-slate-700/50 pt-6 flex flex-col items-center md:items-start">
                                            <p className="text-slate-100 font-bold text-base">{rec.author}</p>
                                            <p className="text-blue-500 text-sm">{rec.role}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="flex items-center justify-center gap-6 mt-8">
                        <button onClick={prev} className="md:hidden p-2 bg-slate-800 rounded-full text-slate-400 hover:text-white border border-slate-700">
                             <ChevronLeftIcon className="w-5 h-5" />
                        </button>
                        <div className="flex items-center gap-3 bg-slate-800/50 px-4 py-2 rounded-full border border-slate-700/50">
                            <button 
                                onClick={() => setIsPlaying(!isPlaying)} 
                                className="text-slate-400 hover:text-blue-400 transition-colors mr-2"
                                title={isPlaying ? "Pause" : "Play"}
                            >
                                {isPlaying ? <PauseIcon className="w-4 h-4" /> : <PlayIcon className="w-4 h-4" />}
                            </button>
                            {RECOMMENDATIONS.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setActiveIndex(index)}
                                    className={`h-2 rounded-full transition-all duration-300 ${
                                        index === activeIndex ? 'bg-blue-500 w-8' : 'bg-slate-700 w-2 hover:bg-slate-600'
                                    }`}
                                />
                            ))}
                        </div>
                        <button onClick={next} className="md:hidden p-2 bg-slate-800 rounded-full text-slate-400 hover:text-white border border-slate-700">
                             <ChevronRightIcon className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Footer: React.FC = () => (
  <footer id="contact" className="bg-slate-950 border-t border-slate-800 pt-12 pb-8">
    <div className="w-[90%] md:w-[80%] mx-auto text-center">
      <h2 className="text-4xl font-bold text-slate-100 mb-6">Let's Connect</h2>
      <p className="text-slate-400 max-w-2xl mx-auto mb-8">
        For tech related discussions or career collaboration, feel free to contact me
      </p>
      <div className="flex justify-center mb-8">
         <div className="animate-bounce p-3 bg-slate-800 rounded-full border border-slate-700 shadow-lg shadow-blue-900/20">
            <ChevronDownIcon className="w-6 h-6 text-blue-400" />
         </div>
      </div>
      <div className="flex justify-center gap-4 sm:gap-6 mb-8 flex-wrap max-w-5xl mx-auto">
        <a href={`mailto:${PROFILE.email}`} className="flex items-center gap-3 px-5 py-3 bg-slate-900/50 border border-slate-800 rounded-full text-slate-300 hover:text-white hover:border-blue-500/50 hover:bg-blue-500/10 transition-all duration-300 group">
            <EnvelopeIcon className="w-5 h-5 text-blue-500 group-hover:text-blue-400" /> 
            <span>{PROFILE.email}</span>
        </a>
        <a href={`mailto:${PROFILE.secondaryEmail}`} className="flex items-center gap-3 px-5 py-3 bg-slate-900/50 border border-slate-800 rounded-full text-slate-300 hover:text-white hover:border-blue-500/50 hover:bg-blue-500/10 transition-all duration-300 group">
            <EnvelopeIcon className="w-5 h-5 text-blue-500 group-hover:text-blue-400" /> 
            <span>{PROFILE.secondaryEmail}</span>
        </a>
        <a href={`tel:${PROFILE.phone}`} className="flex items-center gap-3 px-5 py-3 bg-slate-900/50 border border-slate-800 rounded-full text-slate-300 hover:text-white hover:border-blue-500/50 hover:bg-blue-500/10 transition-all duration-300 group">
            <PhoneIcon className="w-5 h-5 text-blue-500 group-hover:text-blue-400" /> 
            <span>{PROFILE.phone}</span>
        </a>
        <a href={`tel:${PROFILE.secondaryPhone}`} className="flex items-center gap-3 px-5 py-3 bg-slate-900/50 border border-slate-800 rounded-full text-slate-300 hover:text-white hover:border-blue-500/50 hover:bg-blue-500/10 transition-all duration-300 group">
            <PhoneIcon className="w-5 h-5 text-blue-500 group-hover:text-blue-400" /> 
            <span>{PROFILE.secondaryPhone}</span>
        </a>
      </div>
      <div className="flex justify-center gap-6 mb-8">
         <a href={PROFILE.socials.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-800 rounded-full text-slate-400 hover:text-white hover:bg-blue-600 transition-all">
            <LinkedInIcon className="w-6 h-6" />
         </a>
         <a href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-800 rounded-full text-slate-400 hover:text-white hover:bg-blue-600 transition-all">
            <GitHubIcon className="w-6 h-6" />
         </a>
      </div>
      <p className="text-slate-600 text-sm">
        Designed & Built by {PROFILE.name}
      </p>
    </div>
  </footer>
);

const App: React.FC = () => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadResume = async () => {
    setIsDownloading(true);
    try {
        // Dynamic import to prevent initial load blockage and potential errors
        const jsPDFModule = await import('jspdf');
        const jsPDF = jsPDFModule.jsPDF;
        
        const doc = new jsPDF();
        
        // Config
        const margin = 15;
        let y = 15;
        const pageWidth = doc.internal.pageSize.getWidth();
        const contentWidth = pageWidth - margin * 2;
        const lineHeight = 5;

        const checkPageBreak = (spaceNeeded: number) => {
            if (y + spaceNeeded > 280) {
                doc.addPage();
                y = 15;
            }
        };

        // --- Header ---
        doc.setFontSize(14);
        doc.setFont("helvetica", "bold");
        doc.text(PROFILE.name.toUpperCase(), pageWidth / 2, y, { align: "center" });
        y += 6;
        
        doc.setFontSize(9);
        doc.setFont("helvetica", "normal");
        const contactLine1 = `${PROFILE.address} | ${PROFILE.email}`;
        doc.text(contactLine1, pageWidth / 2, y, { align: "center" });
        y += 4;
        
        const contactLine2 = `${PROFILE.phone} | LinkedIn | GitHub | Tableau Public | Leetcode`;
        doc.text(contactLine2, pageWidth / 2, y, { align: "center" });
        y += 8;

        // --- LINE SEPARATOR ---
        doc.setDrawColor(0);
        doc.setLineWidth(0.5);
        doc.line(margin, y, pageWidth - margin, y);
        y += 8;

        // --- SUMMARY ---
        doc.setFontSize(10);
        doc.setFont("helvetica", "bold");
        doc.text("SUMMARY:", margin, y);
        const summaryLines = doc.splitTextToSize(`- ${PROFILE.summary}`, contentWidth - 25);
        doc.setFont("helvetica", "normal");
        doc.text(summaryLines, margin + 22, y);
        y += summaryLines.length * 4 + 6;

        // --- EDUCATION ---
        checkPageBreak(30);
        doc.setFontSize(10);
        doc.setFont("helvetica", "bold");
        doc.text("EDUCATION", margin, y);
        doc.setLineWidth(0.1);
        doc.line(margin, y + 1, margin + 25, y + 1);
        y += 6;

        EDUCATION.forEach((edu: any) => {
            checkPageBreak(15);
            doc.setFont("helvetica", "bold");
            doc.text(edu.degree, margin, y);
            if (edu.specialization) {
                const specWidth = doc.getTextWidth(edu.degree);
                doc.setFont("helvetica", "normal");
                doc.text(` (${edu.specialization})`, margin + specWidth + 1, y);
            }
            
            doc.setFont("helvetica", "bold");
            doc.text(edu.date, pageWidth - margin, y, { align: "right" });
            y += 4;
            
            doc.setFont("helvetica", "normal");
            const schoolLine = `${edu.school}, ${edu.location} | GPA: ${edu.gpa}`;
            doc.text(schoolLine, margin, y);
            y += 4;

            if (edu.coursework) {
                const courseLines = doc.splitTextToSize(`Relevant Coursework: ${edu.coursework}`, contentWidth);
                doc.text(courseLines, margin, y);
                y += courseLines.length * 4;
            }

            if (edu.awards) {
                const awardText = `Honors & Awards: ${edu.awards.join(", ")}`;
                const awardLines = doc.splitTextToSize(awardText, contentWidth);
                doc.text(awardLines, margin, y);
                y += awardLines.length * 4;
            }

            if (edu.involvement) {
                const invText = `Campus Involvement: ${edu.involvement.join(", ")}`;
                const invLines = doc.splitTextToSize(invText, contentWidth);
                doc.text(invLines, margin, y);
                y += invLines.length * 4;
            }

            if (edu.technicalEngagement) {
                const teText = `Technical & Professional Engagement: ${edu.technicalEngagement.join(", ")}`;
                const teLines = doc.splitTextToSize(teText, contentWidth);
                doc.text(teLines, margin, y);
                y += teLines.length * 4;
            }

            if (edu.extracurricular) {
                const exText = `Co-curricular & Extracurricular Activities: ${edu.extracurricular.join(", ")}`;
                const exLines = doc.splitTextToSize(exText, contentWidth);
                doc.text(exLines, margin, y);
                y += exLines.length * 4;
            }
            y += 2;
        });
        y += 2;

        // --- SKILLS ---
        checkPageBreak(40);
        doc.setFontSize(10);
        doc.setFont("helvetica", "bold");
        doc.text("SKILLS", margin, y);
        doc.line(margin, y + 1, margin + 15, y + 1);
        y += 6;

        Object.entries(SKILLS).forEach(([category, items]) => {
            checkPageBreak(10);
            doc.setFont("helvetica", "bold");
            doc.text(`\u2022 ${category}:`, margin, y);
            
            doc.setFont("helvetica", "normal");
            const skillText = items.join(", ");
            const catWidth = doc.getTextWidth(`\u2022 ${category}: `);
            const skillLines = doc.splitTextToSize(skillText, contentWidth - catWidth);
            
            doc.text(skillLines, margin + catWidth, y);
            y += skillLines.length * 4;
        });
        y += 4;

        // --- WORK EXPERIENCE ---
        checkPageBreak(30);
        doc.setFontSize(10);
        doc.setFont("helvetica", "bold");
        doc.text("WORK EXPERIENCE", margin, y);
        doc.line(margin, y + 1, margin + 40, y + 1);
        y += 6;

        EXPERIENCE.forEach(exp => {
            checkPageBreak(25);
            doc.setFont("helvetica", "bold");
            doc.setTextColor(50, 100, 200); // Blueish
            doc.text(exp.role, margin, y);
            doc.setTextColor(0, 0, 0); // Black
            y += 4;

            doc.setFont("helvetica", "italic");
            doc.text(`${exp.company}, ${exp.location}`, margin, y);
            doc.setFont("helvetica", "bold");
            doc.text(exp.date, pageWidth - margin, y, { align: "right" });
            y += 4;

            doc.setFont("helvetica", "normal");
            exp.points.forEach(point => {
                const pointText = `\u2022 ${point}`;
                const lines = doc.splitTextToSize(pointText, contentWidth);
                checkPageBreak(lines.length * 4);
                doc.text(lines, margin, y);
                y += lines.length * 4;
            });
            y += 3;
        });

        // --- AWARDS & RECOGNITION ---
        checkPageBreak(30);
        doc.setFontSize(10);
        doc.setFont("helvetica", "bold");
        doc.text("AWARDS & RECOGNITION", margin, y);
        doc.line(margin, y + 1, margin + 45, y + 1);
        y += 6;

        AWARDS.forEach(award => {
            checkPageBreak(15);
            doc.setFont("helvetica", "bold");
            doc.text(`\u2022 ${award.title}:`, margin, y);
            y += 4;
            
            doc.setFont("helvetica", "italic");
            doc.setTextColor(100, 100, 100);
            doc.text(award.org, margin + 3, y);
            doc.setTextColor(0, 0, 0);
            y += 4;

            doc.setFont("helvetica", "normal");
            const lines = doc.splitTextToSize(award.desc, contentWidth - 3);
            doc.text(lines, margin + 3, y);
            y += lines.length * 4 + 2;
        });
        y += 2;

        // --- CERTIFICATIONS ---
        checkPageBreak(20);
        doc.setFontSize(10);
        doc.setFont("helvetica", "bold");
        doc.text("CERTIFICATIONS", margin, y);
        doc.line(margin, y + 1, margin + 35, y + 1);
        y += 6;

        doc.setFont("helvetica", "normal");
        CERTIFICATIONS.forEach(cert => {
            checkPageBreak(5);
            doc.text(`\u2022 ${cert}`, margin, y);
            y += 4;
        });
        y += 4;

        // --- PROJECTS ---
        checkPageBreak(30);
        doc.setFontSize(10);
        doc.setFont("helvetica", "bold");
        doc.text("PROJECTS", margin, y);
        doc.line(margin, y + 1, margin + 25, y + 1);
        y += 6;

        PROJECTS.forEach(proj => {
            checkPageBreak(15);
            doc.setFont("helvetica", "bold");
            doc.setTextColor(50, 100, 200);
            doc.text(proj.title, margin, y);
            doc.setTextColor(0, 0, 0);
            y += 4;

            doc.setFont("helvetica", "normal");
            doc.setFontSize(9);
            const techLines = doc.splitTextToSize(`Tech Stack: ${proj.tech}`, contentWidth);
            doc.text(techLines, margin, y);
            y += techLines.length * 4 + 4;
            doc.setFontSize(10);
        });

        // --- VOLUNTEERING ---
        checkPageBreak(20);
        doc.setFontSize(10);
        doc.setFont("helvetica", "bold");
        doc.text("VOLUNTEERING", margin, y);
        doc.line(margin, y + 1, margin + 30, y + 1);
        y += 6;

        doc.setFont("helvetica", "normal");
        VOLUNTEERING.forEach(vol => {
            checkPageBreak(5);
            const lines = doc.splitTextToSize(`\u2022 ${vol}`, contentWidth);
            doc.text(lines, margin, y);
            y += lines.length * 4;
        });

        doc.save("Venkata_Gowtham_Nath_Putcha_Resume.pdf");
    } catch (error) {
        console.error("Failed to generate PDF:", error);
        alert("Failed to generate PDF. Please try again.");
    } finally {
        setIsDownloading(false);
    }
  };

  return (
    <div className="bg-slate-950 min-h-screen text-slate-200 selection:bg-blue-500/30 selection:text-blue-200">
      <Navbar />
      <Hero />
      <About onDownload={handleDownloadResume} isDownloading={isDownloading} />
      <Experience />
      <Education />
      <Projects />
      <Recommendations />
      <Footer />
    </div>
  );
};

export default App;
