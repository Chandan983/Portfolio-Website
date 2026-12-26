import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CCNA_CERT_PDF_URL } from "../data/resumeData";

gsap.registerPlugin(useGSAP);

const baseUrl = import.meta.env.BASE_URL;

const skillFocusAreas: Array<{
  name: string;
  category: string;
  tools: string;
  image: string;
  link?: string;
}> = [
  {
    name: "Digital Tax Filing Support",
    category: "Web Tool • HTML, CSS, JS",
    tools:
      "HTML, CSS, JavaScript — Web-based tool for small businesses to manage income, invoices, tax reminders & support information in one place",
    image: `${baseUrl}images/tax-filing-support.jpg`,
    link: "https://github.com/Chandan983/Digital-Tax-Filing-Support-for-Small-Businesses-",
  },
  {
    name: "Personal Portfolio Website",
    category: "Responsive Web • HTML, CSS, JS",
    tools:
      "HTML, CSS, JavaScript — Mobile-friendly portfolio with Home, About, Skills, Projects & Contact sections and light/dark mode support",
    image: `${baseUrl}images/focus-web.jpg`,
    link: "https://github.com/Chandan983",
  },
  {
    name: "CCNA 200-301 Certified",
    category: "Simplilearn SkillUp • Dec 2026",
    tools:
      "Certificate #11210738 — Network Device Config, IP Addressing, Routing, Wireless, Network Access, Security, TCP/IP, DNS & DHCP",
    image: `${baseUrl}images/focus-ccna.jpg`,
    link: CCNA_CERT_PDF_URL,
  },
  {
    name: "Programming & DSA",
    category: "Python & Java",
    tools: "Python, Java, Data Structures and Algorithms (DSA)",
    image: `${baseUrl}images/focus-dsa.jpg`,
  },
  {
    name: "Databases & OS Admin",
    category: "SQL & Systems Support",
    tools:
      "SQL, Database Management, Linux Administration & Windows Administration",
    image: `${baseUrl}images/focus-systems.jpg`,
  },
];

const Work = () => {
  useGSAP(() => {
    const getTranslateX = () => {
      const container = document.querySelector(".work-container");
      const flex = document.querySelector(".work-flex");
      if (!container || !flex) return 0;
      return Math.max(0, flex.scrollWidth - container.clientWidth);
    };

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: () => `+=${getTranslateX()}`,
        scrub: true,
        pin: true,
        invalidateOnRefresh: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: () => -getTranslateX(),
      ease: "none",
    });

    let isCancelled = false;
    const refreshTrigger = () => {
      if (!isCancelled) {
        ScrollTrigger.refresh();
      }
    };
    const refreshFrame = requestAnimationFrame(refreshTrigger);
    document.fonts?.ready.then(refreshTrigger);

    return () => {
      isCancelled = true;
      cancelAnimationFrame(refreshFrame);
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          Work <span>&amp;</span> Focus
        </h2>
        <div className="work-flex">
          {skillFocusAreas.map((item, index) => (
            <div className="work-box" key={item.name}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{item.name}</h4>
                    <p>{item.category}</p>
                  </div>
                </div>
                <h4>Tools and capabilities</h4>
                <p>{item.tools}</p>
              </div>
              <WorkImage image={item.image} alt={item.name} link={item.link} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
