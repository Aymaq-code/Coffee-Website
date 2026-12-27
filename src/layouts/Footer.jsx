import { Link } from "react-router-dom";
import { useAnimation } from "../context/ScrollAnimationContext";
import Logo from "./Logo";

const openingHours = [
  ["Saturday", "09:00 – 21:00"],
  ["Sunday", "09:00 – 21:00"],
  ["Monday", "09:00 – 21:00"],
  ["Tuesday", "09:00 – 21:00"],
  ["Wednesday", "09:00 – 21:00"],
  ["Thursday", "09:00 – 21:00"],
  ["Friday", "11:00 – 18:00"],
];

const footerLinks = [
  ["Home", "/"],
  ["Coffee menu", "/menu"],
  ["Our story", "/about"],
  ["Journal", "/blog"],
  ["Contact", "/contact"],
  ["Reserve a table", "/reserve"],
];

export default function Footer() {
  const { registerOnce } = useAnimation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footerMain scroll-reveal" ref={registerOnce}>
      <div className="footerMain__inner">
        <div className="footerMain__brand">
          <Logo />
          <p>
            Thoughtfully brewed coffee and a warm welcome, right here in Kabul.
            Make yourself at home.
          </p>
          <a
            className="footerMain__directions"
            href="https://maps.google.com/?q=Ansari+Square,+Kabul,+Afghanistan"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get directions <span aria-hidden="true">↗</span>
          </a>
        </div>

        <nav className="footerMain__nav" aria-label="Footer navigation">
          <h2 className="footerMain__heading">Explore</h2>
          <ul>
            {footerLinks.map(([label, path]) => (
              <li key={path}>
                <Link to={path}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <section className="footerMain__hours" aria-labelledby="footer-hours">
          <h2 className="footerMain__heading" id="footer-hours">Opening hours</h2>
          <ul>
            {openingHours.map(([day, hours]) => (
              <li key={day}>
                <span>{day}</span>
                <span>{hours}</span>
              </li>
            ))}
          </ul>
        </section>

        <address className="footerMain__contact">
          <h2 className="footerMain__heading">Come say hello</h2>
          <p>Ansari Square, opposite Kabul City Center, Kabul, Afghanistan</p>
          <a href="tel:+93708760475">+93 708 760 475</a>
          <a href="mailto:rashidaymaq1994@gmail.com">
            rashidaymaq1994@gmail.com
          </a>
        </address>
      </div>

      <div className="footerMain__bottom">
        <p>© {currentYear} Kabul Coffee. All rights reserved.</p>
        <a href="#root">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  );
}
