import { MdDescription, MdDownload, MdVerified } from "react-icons/md";
import {
  CCNA_CERT_PDF_URL,
  RESUME_FILE_NAME,
  RESUME_PDF_URL,
} from "../data/resumeData";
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
          <br /> credentials
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Sc. in Information Technology</h4>
                <h5>Mumbai University • CGPI: 7.5</h5>
              </div>
              <h3>2027</h3>
            </div>
            <p>
              Pursuing a Bachelor of Science in Information Technology (B.Sc. IT)
              at Mumbai University (Expected: 2027) with a 7.5 CGPI across
              networking, operating systems, programming, and databases.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>CCNA 200-301 Network Fundamentals</h4>
                <h5>Simplilearn SkillUp • Cert #11210738</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Completed &ldquo;Learn CCNA 200-301 Network Fundamentals
              Online&rdquo; on 25th December 2026, covering network device
              configuration, IP addressing, routing, wireless, network access
              &amp; security, TCP/IP, DNS, and DHCP.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Technical &amp; Soft Skills</h4>
                <h5>Aspiring Network Engineer &amp; IT Support</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Hands-on foundations in Python, Java (DSA), SQL database
              management, Linux &amp; Windows administration, and HTML, CSS &amp;
              JavaScript — paired with Problem Solving and Teamwork.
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
          <a
            href={CCNA_CERT_PDF_URL}
            target="_blank"
            rel="noreferrer"
            className="career-resume-btn"
            data-cursor="disable"
          >
            <MdVerified /> CCNA Certificate (PDF)
          </a>
        </div>
      </div>
    </div>
  );
};

export default Career;
