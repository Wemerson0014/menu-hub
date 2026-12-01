import Header from "../../components/Header/Header";
import { Outlet } from "react-router-dom";
import { useState, useEffect } from "react";
import FloatingActions from "../../components/FloatingActions/FloatingActions";
import Footer from "../../components/Footer/Footer";
import { useCart } from "../../contexts/useCart";
import Cart from "../../components/Cart/Cart";

function MainLayout() {
  const [searchTerm, setSearchTerm] = useState("");

  const { items } = useCart();

  const [isCartOpen, setIsCartOpen] = useState(false);

  const cartItemCount = items.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  useEffect(() => {
    if (searchTerm) {
      const timer = setTimeout(() => {
        document.getElementById("cardapio")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);

      return () => {
        clearTimeout(timer);
      };
    }
  }, [searchTerm]);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <main>
        <Outlet context={searchTerm} />
      </main>
      <Footer />
      <FloatingActions
        cartItemCount={cartItemCount}
        onOpenCart={() => setIsCartOpen(true)}
      />
    </>
  );
}

export default MainLayout;
