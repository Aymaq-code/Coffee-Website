import Navigation from "../layouts/Navigation";
import HomeLeft from "../components/HomeLeft";
import HomeRight from "../components/HomeRight";
import { useAnimation } from "../context/ScrollAnimationContext";
import Footer from "../layouts/Footer";
import HomeStory from "../components/HomeStory";
import HomeMostLoved from "../components/HomeMostLoved";

export default function Home() {
  const { registerOnce } = useAnimation();

  return (
    <main className="home">
      <Navigation />
      <div className="home__content" ref={registerOnce}>
        <HomeLeft />
        <HomeRight />
      </div>

      <HomeStory registerOnce={registerOnce} />

      <HomeMostLoved registerOnce={registerOnce} />

      <Footer />
    </main>
  );
}
