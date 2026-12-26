import { MdArrowOutward, MdCopyright } from "react-icons/md";
import { CCNA_CERT_PDF_URL, RESUME_PDF_URL } from "../data/resumeData";
import "./styles/Contact.css";

interface ContactProps {
  onOpenResume: () => void;
}

const Contact = ({ onOpenResume }: ContactProps) => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:chandanpatel70901@gmail.com" data-cursor="disable">
                chandanpatel70901@gmail.com
              </a>
            </p>
            <h4>Phone</h4>
            <p>
              <a href="tel:+919082183378" data-cursor="disable">
                +91 90821 83378
              </a>
            </p>
            <h4>Address</h4>
            <p>
              Raigad Society, Maharashtra Nagar,
              <br />
              Mankhurd, Mumbai, Maharashtra 400088
            </p>
          </div>
          <div className="contact-box">
            <h4>Social &amp; Resume</h4>
            <a
              href="https://github.com/Chandan983"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/chandan-patel-97a097351/"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <a
              href={RESUME_PDF_URL}
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
              onClick={(e) => {
                e.preventDefault();
                onOpenResume();
              }}
            >
              Resume <MdArrowOutward />
            </a>
            <a
              href={CCNA_CERT_PDF_URL}
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              CCNA Certificate <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Chandan Rajnath Patel</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
