import { Link } from "react-router-dom";
import { useCoffee } from "../context/CoffeeContext";
import { useAnimation } from "../context/ScrollAnimationContext";

export default function Categories() {
  const { categories } = useCoffee();
  const { registerOnce } = useAnimation();

  return (
    <div className="categories scroll-reveal" ref={registerOnce}>
      <h2>Categories</h2>
      <div className="categories__contents">
        {categories.map((cat) => (
          <div className="post" key={cat.id}>
            <Link>{cat.name}</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
