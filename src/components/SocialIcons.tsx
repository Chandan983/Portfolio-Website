import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import "./styles/SocialIcons.css";
import { TbNotes } from "react-icons/tb";
import { useEffect } from "react";
import HoverLinks from "./HoverLinks";
import { RESUME_PDF_URL } from "../data/resumeData";

interface SocialIconsProps {
  onOpenResume: () => void;
}

const SocialIcons = ({ onOpenResume }: SocialIconsProps) => {
  useEffect(() => {
    const social = document.getElementById("social");
    if (!social) return;

    const cleanups: Array<() => void> = [];

    social.querySelectorAll("span").forEach((item) => {
      const elem = item as HTMLElement;
      const link = elem.querySelector("a") as HTMLElement | null;
      if (!link) return;

      const rect = elem.getBoundingClientRect();
      let mouseX = rect.width / 2;
      let mouseY = rect.height / 2;
      let currentX = mouseX;
      let currentY = mouseY;
      let rafId = 0;
      let isAnimating = false;

      const updatePosition = () => {
        const dx = mouseX - currentX;
        const dy = mouseY - currentY;
        currentX += dx * 0.14;
        currentY += dy * 0.14;

        link.style.setProperty("--siLeft", `${currentX}px`);
        link.style.setProperty("--siTop", `${currentY}px`);

        if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2) {
          rafId = requestAnimationFrame(updatePosition);
        } else {
          isAnimating = false;
        }
      };

      const startAnimation = () => {
        if (!isAnimating) {
          isAnimating = true;
          rafId = requestAnimationFrame(updatePosition);
        }
      };

      const onMouseMove = (e: MouseEvent) => {
        const currentRect = elem.getBoundingClientRect();
        const x = e.clientX - currentRect.left;
        const y = e.clientY - currentRect.top;

        if (x < 40 && x > 10 && y < 40 && y > 5) {
          mouseX = x;
          mouseY = y;
          startAnimation();
        } else if (
          mouseX !== currentRect.width / 2 ||
          mouseY !== currentRect.height / 2
        ) {
          mouseX = currentRect.width / 2;
          mouseY = currentRect.height / 2;
          startAnimation();
        }
      };

      document.addEventListener("mousemove", onMouseMove, { passive: true });

      cleanups.push(() => {
        document.removeEventListener("mousemove", onMouseMove);
        cancelAnimationFrame(rafId);
      });
    });

    return () => {
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  const handleResumeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onOpenResume();
  };

  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">
        <span>
          <a
            href="https://github.com/Chandan983"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
          </a>
        </span>
        <span>
          <a
            href="https://www.linkedin.com/in/chandan-patel-97a097351/"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedinIn />
          </a>
        </span>
      </div>
      <a
        className="resume-button"
        href={RESUME_PDF_URL}
        target="_blank"
        rel="noreferrer"
        onClick={handleResumeClick}
      >
        <HoverLinks text="RESUME" />
        <span>
          <TbNotes />
        </span>
      </a>
    </div>
  );
};

export default SocialIcons;
