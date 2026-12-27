import { Link } from "react-router-dom";
import { useCoffee } from "../context/CoffeeContext";
import { useAnimation } from "../context/ScrollAnimationContext";

export default function RecentPosts() {
  const { blog } = useCoffee();
  const { registerOnce } = useAnimation();

  return (
    <div className="recentPosts scroll-reveal" ref={registerOnce}>
      <h2>Recent Posts</h2>
      <div className="recentPosts__contents">
        {blog.map((details) => (
          <div className="post" key={details.id}>
            <Link>{details.title}</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
