import { Link } from "react-router-dom";
import ABOUT_IMG from "../assets/images/about/img1.jpg";

export default function HomeStory({ registerOnce }) {
  return (
    <section className="home__story" ref={registerOnce}>
      <div className="home__story-image home__reveal home__reveal--1">
        <img src={ABOUT_IMG} alt="Coffee being prepared at Kabul Coffee" />
      </div>
      <div className="home__story-copy">
        <span className="home__section-label home__reveal home__reveal--2">
          Our story
        </span>
        <h2 className="home__reveal home__reveal--3">
          Made for unhurried moments.
        </h2>
        <p className="home__reveal home__reveal--4">
          We bring the craft of specialty coffee together with the generous
          spirit of Afghan hospitality.
        </p>
        <Link
          to="/about"
          className="home__text-link home__reveal home__reveal--5">
          Discover our story <span>↗</span>
        </Link>
      </div>
    </section>
  );
}
