export const RESUME_FILE_NAME = "Chandan_Rajnath_Patel_Resume.pdf";
export const RESUME_PDF_URL = `${import.meta.env.BASE_URL}${RESUME_FILE_NAME}`;

export const CCNA_CERT_FILE_NAME = "CCNA_200_301_Certificate.pdf";
export const CCNA_CERT_PDF_URL = `${import.meta.env.BASE_URL}${CCNA_CERT_FILE_NAME}`;

export interface EducationEntry {
  qualification: string;
  institution: string;
  expected: string;
  cgpi: string;
}

export interface TechnicalSkillEntry {
  category: string;
  details: string;
}

export interface CertificationEntry {
  title: string;
  courseName: string;
  issuer: string;
  date: string;
  issuedOn: string;
  certificateCode: string;
  pdfUrl: string;
}

export interface ProjectEntry {
  title: string;
  techStack: string;
  bullets: string[];
  repoLabel: string;
  repoUrl: string;
}

export const resumeProfile = {
  name: "Chandan Rajnath Patel",
  headline:
    "B.Sc. IT Student (2027) | Aspiring Network Engineer & IT Support | CCNA | TCP/IP, DNS, DHCP | Python, SQL",
  address:
    "Raigad Society, Maharashtra Nagar, Mankhurd, Mumbai, Maharashtra 400088",
  email: "chandanpatel70901@gmail.com",
  phone: "+91 90821 83378",
  phoneHref: "tel:+919082183378",
  linkedin: "https://www.linkedin.com/in/chandan-patel-97a097351/",
  linkedinDisplay: "linkedin.com/in/chandan-patel-97a097351",
  github: "https://github.com/Chandan983",
  githubDisplay: "github.com/Chandan983",
  summary:
    "B.Sc. IT student with basic knowledge of networking concepts, including network device configuration, IP addressing, routing, wireless networking, and network security. Familiar with TCP/IP, DNS, and DHCP. Seeking an entry-level Network Engineer or IT Support role to develop technical skills and gain practical experience.",
  education: [
    {
      qualification: "Bachelor of Science in Information Technology (B.Sc. IT)",
      institution: "Mumbai University",
      expected: "Expected: 2027",
      cgpi: "7.5",
    },
  ] satisfies EducationEntry[],
  technicalSkills: [
    {
      category: "Programming",
      details: "Python, Java, Data Structures and Algorithms (DSA)",
    },
    {
      category: "Networking (CCNA)",
      details:
        "Network Device Configuration, IP Addressing, Routing, Wireless, Network Access, Network Security, TCP/IP, DNS, DHCP",
    },
    {
      category: "Databases",
      details: "SQL, Database Management",
    },
    {
      category: "Operating Systems",
      details: "Linux Administration, Windows Administration",
    },
    {
      category: "Web Development",
      details: "HTML, CSS, JavaScript",
    },
  ] satisfies TechnicalSkillEntry[],
  certifications: [
    {
      title: "CCNA 200-301 Network Fundamentals (Online Course)",
      courseName: "Learn CCNA 200-301 Network Fundamentals Online",
      issuer: "Simplilearn SkillUp",
      date: "December 2026",
      issuedOn: "25th December 2026",
      certificateCode: "11210738",
      pdfUrl: CCNA_CERT_PDF_URL,
    },
  ] satisfies CertificationEntry[],
  projects: [
    {
      title: "Digital Tax Filing Support for Small Businesses",
      techStack: "HTML, CSS, JavaScript",
      bullets: [
        "Built a web-based tool that helps small businesses manage income, invoices, tax reminders and support information in one place.",
        "Developed the user interface and client-side logic using HTML, CSS and JavaScript.",
      ],
      repoLabel:
        "github.com/Chandan983/Digital-Tax-Filing-Support-for-Small-Businesses-",
      repoUrl:
        "https://github.com/Chandan983/Digital-Tax-Filing-Support-for-Small-Businesses-",
    },
    {
      title: "Personal Portfolio Website",
      techStack: "HTML, CSS, JavaScript",
      bullets: [
        "Designed and built a responsive, mobile-friendly portfolio website with Home, About, Skills, Projects and Contact sections.",
        "Added a clean navigation menu and light and dark mode support.",
      ],
      repoLabel: "github.com/Chandan983",
      repoUrl: "https://github.com/Chandan983",
    },
  ] satisfies ProjectEntry[],
  softSkills: ["Problem Solving", "Teamwork"],
};
