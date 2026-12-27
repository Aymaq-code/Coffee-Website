import HOME_IMG from "../assets/images/home/coffee__home3.png";

export default function HomeRight() {
  return (
    <div className="home__right">
      <div className="home__image-wrap home__reveal home__reveal--image">
        <img src={HOME_IMG} alt="Artisan coffee from Kabul Coffee" />
      </div>
      <div className="home__badge home__reveal home__reveal--badge">
        <span className="home__badge-kicker">Freshly</span>
        <strong className="home__badge-title">Roasted</strong>
      </div>
    </div>
  );
}
