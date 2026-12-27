import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthProvider";
import Button from "./Buttom";
import { useCoffee } from "../context/CoffeeContext";
import { useAnimation } from "../context/ScrollAnimationContext";

export default function MenuList() {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  const { menus } = useCoffee();
  const { registerOnce } = useAnimation();

  function handleAddToCart(e, coff) {
    e.preventDefault();
    const selected = { ...coff };
    addToCart(selected);

    if (!isAuthenticated) {
      navigate("/login");
    } else {
      navigate("/cart");
    }
  }

  return (
    <section
      className="menu_coffeeLists scroll-reveal"
      aria-label="Coffee menu items"
      ref={registerOnce}>
      {menus.map((coff) => (
        <article className="menu_coffeeLists-card" key={coff.id}>
          <h2 className="coffeeName">{coff.coffeeName}</h2>
          <h3 className="original">{coff.origin}</h3>
          <p className="description">{coff.description}</p>
          <img
            src={coff.image}
            alt={`${coff.coffeeName} from ${coff.origin}`}
            className="coffeeImg"
            loading="lazy"
          />

          {coff.discount > 0 && (
            <div className="discounted" aria-label={`${coff.discount}% off`}>
              <span>{coff.discount}%</span>
              <br />
              <span>OFF</span>
            </div>
          )}

          <Button
            type="orderBtn"
            onClick={(e) => handleAddToCart(e, coff)}
            className="orderBtn">
            Add+
          </Button>

          <span className="price">${coff.price.toFixed(2)}</span>
        </article>
      ))}
    </section>
  );
}
