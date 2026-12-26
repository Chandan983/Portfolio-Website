import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);
  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };
  useEffect(() => {
    const cleanups: Array<() => void> = [];
    containerRef.current.forEach((container) => {
      if (container) {
        if (ScrollTrigger.isTouch) {
          container.classList.remove("what-noTouch");
        }
        const onClick = () => handleClick(container);
        container.addEventListener("click", onClick);
        cleanups.push(() => container.removeEventListener("click", onClick));
      }
    });
    return () => {
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);
  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          <div className="what-title-line">
            W<span className="hat-h2">HAT</span>
          </div>
          <div className="what-title-line">
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          <div className="what-border2">
            <svg width="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 0)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="0"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>

            <div className="what-content-in">
              <h3>NETWORKING</h3>
              <h4>Description</h4>
              <p>
                CCNA 200-301 Network Fundamentals certified — device
                configuration, IP addressing, routing, wireless, network access
                &amp; security, TCP/IP, DNS, DHCP, and Linux &amp; Windows
                administration.
              </p>
              <h5>Skillset &amp; tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">CCNA 200-301</div>
                <div className="what-tags">Device Config</div>
                <div className="what-tags">IP &amp; Routing</div>
                <div className="what-tags">Wireless</div>
                <div className="what-tags">Network Security</div>
                <div className="what-tags">TCP/IP</div>
                <div className="what-tags">DNS &amp; DHCP</div>
                <div className="what-tags">Linux Admin</div>
                <div className="what-tags">Windows Admin</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 1)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>DEVELOPMENT</h3>
              <h4>Description</h4>
              <p>
                Programming in Python and Java with Data Structures &amp;
                Algorithms (DSA), SQL database management, and responsive web
                development using HTML, CSS, and JavaScript.
              </p>
              <h5>Skillset &amp; tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">Python</div>
                <div className="what-tags">Java</div>
                <div className="what-tags">DSA</div>
                <div className="what-tags">SQL</div>
                <div className="what-tags">Database Mgmt</div>
                <div className="what-tags">HTML</div>
                <div className="what-tags">CSS</div>
                <div className="what-tags">JavaScript</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");
  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);

    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}
