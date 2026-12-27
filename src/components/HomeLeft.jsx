import { Link } from "react-router-dom";

export default function HomeLeft() {
  return (
    <div className="home__left">
      <div className="home__eyebrow home__reveal home__reveal--1">
        <span></span>
        Kabul's neighbourhood coffee bar
      </div>
      <h1 className="home__title">
        <span className="home__title-first home__reveal home__reveal--2">
          Coffee worth
        </span>
        <span className="home__title-highlight home__reveal home__reveal--3">
          slowing down for.
        </span>
      </h1>
      <p className="home__description home__reveal home__reveal--4">
        Thoughtfully sourced beans, precise brewing and a warm welcome in the
        heart of Kabul.
      </p>
      <div className="home__cta">
        <Link to="/menu" className="btn secondary home__reveal home__reveal--5">
          Explore the menu
        </Link>
        <Link
          to="/reserve"
          className="home__text-link home__reveal home__reveal--6">
          Reserve a table <span>↗</span>
        </Link>
      </div>
      <div className="home__proof">
        <div className="home__proof-item home__reveal home__reveal--7">
          <strong>4.9</strong>
          <span>Guest rating</span>
        </div>
        <div className="home__proof-item home__reveal home__reveal--8">
          <strong>12+</strong>
          <span>Signature drinks</span>
        </div>
        <div className="home__proof-item home__reveal home__reveal--9">
          <strong>Every day</strong>
          <span>Freshly brewed</span>
        </div>
      </div>
    </div>
  );
}
