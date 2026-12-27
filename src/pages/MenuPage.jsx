import Footer from "../layouts/Footer";
import Navigation from "../layouts/Navigation";
import MenuHead from "../components/MenuHead";
import MenuList from "../components/MenuList";

export default function MenuPage() {
  return (
    <div className="menuPage">
      <Navigation />
      <MenuHead />
      <main className="menuPage__main">
        <MenuList />
      </main>
      <Footer />
    </div>
  );
}
