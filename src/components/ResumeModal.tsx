import { useEffect } from "react";
import { MdArrowOutward, MdClose, MdDownload } from "react-icons/md";
import {
  RESUME_FILE_NAME,
  RESUME_PDF_URL,
  resumeProfile,
} from "../data/resumeData";
import { smoother } from "./Navbar";
import "./styles/ResumeModal.css";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/** Displays Chandan's full resume with direct open and PDF download actions. */
const ResumeModal = ({ isOpen, onClose }: ResumeModalProps) => {
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflowY;
    document.body.style.overflowY = "hidden";
    if (smoother) {
      smoother.paused(true);
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflowY = prevOverflow || "auto";
      if (smoother) {
        smoother.paused(false);
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="resume-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      data-cursor="disable"
      onClick={onClose}
    >
      <div
        className="resume-modal-card"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="resume-modal-header">
          <div className="resume-modal-heading">
            <h3 id="resume-modal-title">Resume</h3>
            <p>BSc-IT Undergraduate • Software &amp; Networking</p>
          </div>
          <div className="resume-modal-actions">
            <a
              href={RESUME_PDF_URL}
              target="_blank"
              rel="noreferrer"
              className="resume-action-btn"
            >
              Open PDF <MdArrowOutward />
            </a>
            <a
              href={RESUME_PDF_URL}
              download={RESUME_FILE_NAME}
              className="resume-action-btn resume-action-btn--primary"
            >
              Download PDF <MdDownload />
            </a>
            <button
              type="button"
              className="resume-close-btn"
              aria-label="Close resume preview"
              onClick={onClose}
            >
              <MdClose />
            </button>
          </div>
        </div>

        <div className="resume-modal-body">
          <div className="resume-sheet-header">
            <h2>{resumeProfile.name}</h2>
            <div className="resume-contact-grid">
              <div className="resume-contact-item resume-contact-item--full">
                <span className="resume-contact-label">Address:</span>
                <span>{resumeProfile.address}</span>
              </div>
              <div className="resume-contact-item">
                <span className="resume-contact-label">Email:</span>
                <a href={`mailto:${resumeProfile.email}`}>
                  {resumeProfile.email}
                </a>
              </div>
              <div className="resume-contact-item">
                <span className="resume-contact-label">Phone:</span>
                <a href={resumeProfile.phoneHref}>{resumeProfile.phone}</a>
              </div>
              <div className="resume-contact-item">
                <span className="resume-contact-label">LinkedIn:</span>
                <a
                  href={resumeProfile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  linkedin.com/in/chandan-patel-97a097351
                </a>
              </div>
              <div className="resume-contact-item">
                <span className="resume-contact-label">GitHub:</span>
                <a href={resumeProfile.github} target="_blank" rel="noreferrer">
                  github.com/Chandan983
                </a>
              </div>
            </div>
          </div>

          <section className="resume-section">
            <h4>Education Qualification</h4>
            <div className="resume-table-wrap">
              <table className="resume-table">
                <thead>
                  <tr>
                    <th>Qualification</th>
                    <th>Institution</th>
                    <th>Academic Year</th>
                    <th>CGPI/Grade</th>
                  </tr>
                </thead>
                <tbody>
                  {resumeProfile.education.map((edu) => (
                    <tr key={edu.qualification}>
                      <td>{edu.qualification}</td>
                      <td>{edu.institution}</td>
                      <td>{edu.academicYear}</td>
                      <td>{edu.grade}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="resume-section">
            <h4>Technical Skills</h4>
            <ul className="resume-skill-list">
              {resumeProfile.technicalSkills.map((skill) => (
                <li key={skill.category}>
                  <strong>{skill.category}:</strong> {skill.details}
                </li>
              ))}
            </ul>
          </section>

          <section className="resume-section">
            <h4>Soft Skills</h4>
            <div className="resume-soft-tags">
              {resumeProfile.softSkills.map((item) => (
                <span className="resume-soft-tag" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </section>

          <section className="resume-section resume-declaration">
            <h4>Declaration</h4>
            <p>{resumeProfile.declaration}</p>
            <div className="resume-signoff">
              <div className="resume-signoff-meta">
                <p>Place: {resumeProfile.place}</p>
                <p>Date:</p>
              </div>
              <div className="resume-signature">{resumeProfile.name}</div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;
