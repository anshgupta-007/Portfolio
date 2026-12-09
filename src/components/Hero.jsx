import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiArrowDown, FiCode, FiMapPin } from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";

import portrait from "../assets/ansh-gupta.jpg";
import { profile } from "../constants";

export default function Hero() {
  return (
    <section className="container hero" id="top" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" /> Full-stack developer</p>
        <h1 id="hero-title">Ansh <span>Gupta</span></h1>
        <p className="hero-intro">
          I build web applications with React and Node.js. I currently freelance with Handshake AI.
        </p>

        <div className="hero-actions">
          <a className="button button-primary" href="#project">
            View projects <FiArrowDown aria-hidden="true" />
          </a>
          <div className="social-links" role="group" aria-label="Profiles">
            <a href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer">
              <FaGithub aria-hidden="true" />
            </a>
            <a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">
              <FaLinkedinIn aria-hidden="true" />
            </a>
            <a href={profile.leetcode} aria-label="LeetCode" target="_blank" rel="noreferrer">
              <SiLeetcode aria-hidden="true" />
            </a>
          </div>
        </div>
        <p className="hero-location"><FiMapPin aria-hidden="true" /> Kanpur, India</p>
      </div>

      <div className="portrait-frame">
        <div className="portrait-mat">
          <img src={portrait} alt="Ansh Gupta" width="460" height="460" fetchPriority="high" />
        </div>
        <span className="portrait-code" aria-hidden="true"><FiCode /></span>
      </div>
    </section>
  );
}
