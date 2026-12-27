import { Link } from "react-router-dom";
import LOGO_SVG from "../assets/images/main/logo.svg";
import { useCoffee } from "../context/CoffeeContext";
export default function Logo() {
  const { closeMenu } = useCoffee();
  return (
    <Link to="/" className="logo" aria-label="Kabul Coffee home" onClick={closeMenu}>
      <img src={LOGO_SVG} alt="" aria-hidden="true" />
      <span className="logo__text">
        <strong>Kabul Coffee</strong>
        <small>Sip Relax Repeat</small>
      </span>
    </Link>
  );
}
