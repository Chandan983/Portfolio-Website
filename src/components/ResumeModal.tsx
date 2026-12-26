import { useEffect } from "react";
import { MdArrowOutward, MdClose, MdDownload, MdVerified } from "react-icons/md";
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
            <p>B.Sc. IT Student (2027) • Network Engineer &amp; IT Support</p>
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
            <p className="resume-headline">{resumeProfile.headline}</p>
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
                  {resumeProfile.linkedinDisplay}
                </a>
              </div>
              <div className="resume-contact-item">
                <span className="resume-contact-label">GitHub:</span>
                <a href={resumeProfile.github} target="_blank" rel="noreferrer">
                  {resumeProfile.githubDisplay}
                </a>
              </div>
            </div>
          </div>

          <section className="resume-section">
            <h4>Professional Summary</h4>
            <p className="resume-summary">{resumeProfile.summary}</p>
          </section>

          <section className="resume-section">
            <h4>Education</h4>
            <div className="resume-table-wrap">
              <table className="resume-table">
                <thead>
                  <tr>
                    <th>Qualification</th>
                    <th>Institution</th>
                    <th>Graduation</th>
                    <th>CGPI</th>
                  </tr>
                </thead>
                <tbody>
                  {resumeProfile.education.map((edu) => (
                    <tr key={edu.qualification}>
                      <td>{edu.qualification}</td>
                      <td>{edu.institution}</td>
                      <td>{edu.expected}</td>
                      <td>{edu.cgpi}</td>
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
            <h4>Certifications</h4>
            <div className="resume-card-list">
              {resumeProfile.certifications.map((cert) => (
                <div className="resume-item-card" key={cert.certificateCode}>
                  <div className="resume-item-top">
                    <div>
                      <h5>{cert.title}</h5>
                      <p className="resume-item-meta">
                        {cert.issuer} • Issued {cert.issuedOn} • Certificate code:{" "}
                        {cert.certificateCode}
                      </p>
                    </div>
                    <a
                      href={cert.pdfUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="resume-inline-link"
                    >
                      <MdVerified /> View Certificate <MdArrowOutward />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="resume-section">
            <h4>Projects</h4>
            <div className="resume-card-list">
              {resumeProfile.projects.map((project) => (
                <div className="resume-item-card" key={project.title}>
                  <div className="resume-item-top">
                    <div>
                      <h5>
                        {project.title}{" "}
                        <span className="resume-tech-pill">
                          {project.techStack}
                        </span>
                      </h5>
                    </div>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="resume-inline-link"
                    >
                      Source <MdArrowOutward />
                    </a>
                  </div>
                  <ul className="resume-bullets">
                    {project.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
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
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;
