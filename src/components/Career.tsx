import { MdDescription, MdDownload } from "react-icons/md";
import { RESUME_FILE_NAME, RESUME_PDF_URL } from "../data/resumeData";
import "./styles/Career.css";

interface CareerProps {
  onOpenResume: () => void;
}

const Career = ({ onOpenResume }: CareerProps) => {
  return (
    <div className="career-section section-container" id="career">
      <div className="career-container">
        <h2>
          Education <span>&amp;</span>
          <br /> skills
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>BSc in Information Technology</h4>
                <h5>Mumbai University • 7.5* CGPI</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Pursuing a Bachelor of Science in Information Technology (BSc-IT)
              for the 2024–2027 academic term at Mumbai University, maintaining
              a 7.5* CGPI across programming, databases, and networking.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>CCNA &amp; Technical Stack</h4>
                <h5>Programming, Web &amp; Systems</h5>
              </div>
              <h3>TECH</h3>
            </div>
            <p>
              Hands-on skills in Java with DSA, Python, HTML, CSS, JavaScript,
              SQL Database Management, CCNA (device config, wireless, routing,
              security, TCP/IP, DNS, DHCP), and Linux &amp; Windows
              administration.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Soft Skills &amp; Strengths</h4>
                <h5>Mankhurd, Mumbai</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Fast learner, customer-centric active listener, and collaborative
              team player with strong problem-solving, critical thinking, time
              management, and adaptability.
            </p>
          </div>
        </div>
        <div className="career-resume-actions">
          <button
            type="button"
            className="career-resume-btn career-resume-btn--primary"
            data-cursor="disable"
            onClick={onOpenResume}
          >
            <MdDescription /> View Full Resume
          </button>
          <a
            href={RESUME_PDF_URL}
            download={RESUME_FILE_NAME}
            className="career-resume-btn"
            data-cursor="disable"
          >
            <MdDownload /> Download Resume (PDF)
          </a>
        </div>
      </div>
    </div>
  );
};

export default Career;
