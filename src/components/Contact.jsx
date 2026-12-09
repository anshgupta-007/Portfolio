import { FiArrowUpRight, FiMail } from "react-icons/fi";

import { profile } from "../constants";

export default function Contact() {
  return (
    <section className="container contact" id="contact" aria-labelledby="contact-title">
      <div className="contact-panel">
        <div>
          <h2 id="contact-title">Get in touch<span>.</span></h2>
          <a className="contact-address" href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
        <div className="contact-actions">
          <a className="button button-primary" href={`mailto:${profile.email}`}>
            <FiMail aria-hidden="true" /> Email me
          </a>
          <a className="button button-secondary" href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
