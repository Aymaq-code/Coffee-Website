import { useCoffee } from "../context/CoffeeContext";
import { useAnimation } from "../context/ScrollAnimationContext";
import SHAPE_IMG from "../assets/images/about/shk-8.png";
import SOCIAL_IMG from "../assets/images/about/facebook-svg.svg";

export default function AboutPagePart4() {
  const { teams } = useCoffee();
  const { registerOnce } = useAnimation();

  return (
    <div className="aboutPagePart4">
      <img
        src={SHAPE_IMG}
        alt="img7"
        className="aboutPagePart4__img-13"
      />

      <div className="container">
        <div className="aboutPagePart4__contents">
          {teams.map((team) => (
            <div
              key={team.id}
              className="aboutPagePart4__contents-box scroll-reveal"
              ref={registerOnce}
            >
              <div className="aboutPagePart4__contents-box--img">
                <img src={team.image} alt={team.name} />
              </div>

              <div className="aboutPagePart4__contents-box--text">
                <div className="header">
                  <h2>{team.name}</h2>
                  <h4>{team.role}</h4>
                  <p>{team.bio}</p>
                </div>
                <footer className="footer">
                  <img src={SOCIAL_IMG} alt={`${team.name} social profile`} />
                </footer>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
