import { Link } from "react-router-dom";
import { useAnimation } from "../context/ScrollAnimationContext";

export default function MenuHead() {
  const { registerOnce } = useAnimation();

  return (
    <header className="menu__head scroll-reveal" ref={registerOnce}>
      <div className="menu__head-text">
        <span className="menu__head-eyebrow">Kabul Coffee · The menu</span>
        <h1>
          <span>Kabul Coffee</span>
          <span>Brewing warmth in every cup</span>
        </h1>
        <p>
          Experience the aroma of fresh coffee, a cozy ambiance, and warm
          smiles. Every cup at Kabul Coffee tells a story — come sip yours with
          us.
        </p>
        <Link className="menu__head-cta" to="/reserve">
          Find your table <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </header>
  );
}
