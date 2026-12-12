import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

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
    name: "TaxEase Tax Filing",
    category: "Digital Tax Filing Support",
    tools:
      "HTML, CSS, JavaScript, MySQL — Small-business income, invoices, tax calculator & reminders",
    image: `${baseUrl}images/tax-filing-support.jpg`,
    link: "https://github.com/Chandan983/Digital-Tax-Filing-Support-for-Small-Businesses-",
  },
  {
    name: "TaxEase Backend API",
    category: "REST API & Auth",
    tools:
      "Node.js, Express, MongoDB, JWT, bcrypt — User auth & transaction summary endpoints",
    image: `${baseUrl}images/taxease-api.jpg`,
    link: "https://github.com/Chandan983/taxease-backend",
  },
  {
    name: "Web Development",
    category: "Frontend & Backend",
    tools: "HTML, CSS, JavaScript — Front-end design & backend integration",
    image: `${baseUrl}images/focus-web.jpg`,
  },
  {
    name: "Java & Python DSA",
    category: "Core Programming",
    tools: "Java with Data Structures & Algorithms, Python",
    image: `${baseUrl}images/focus-dsa.jpg`,
  },
  {
    name: "CCNA Networking",
    category: "Routing & Security",
    tools:
      "Network Device Config, IP Addressing & Routing, Wireless, TCP/IP, DNS, DHCP, Security",
    image: `${baseUrl}images/focus-ccna.jpg`,
  },
  {
    name: "Database & Systems",
    category: "SQL & OS Admin",
    tools: "SQL Database Management, Linux & Windows Administration",
    image: `${baseUrl}images/focus-systems.jpg`,
  },
];

const Work = () => {
  useGSAP(() => {
  let translateX: number = 0;

  function setTranslateX() {
    const box = document.getElementsByClassName("work-box");
    const rectLeft = document
      .querySelector(".work-container")!
      .getBoundingClientRect().left;
    const rect = box[0].getBoundingClientRect();
    const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
    let padding: number =
      parseInt(window.getComputedStyle(box[0]).padding) / 2;
    translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
  }

  setTranslateX();

  let timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".work-section",
      start: "top top",
      end: `+=${translateX}`, // Use actual scroll width
      scrub: true,
      pin: true,
      id: "work",
    },
  });

  timeline.to(".work-flex", {
    x: -translateX,
    ease: "none",
  });

  // Clean up (optional, good practice)
  return () => {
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
