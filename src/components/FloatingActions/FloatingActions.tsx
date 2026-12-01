import { useEffect, useState } from "react";
import { FaWhatsapp, FaArrowUp } from "react-icons/fa";
import { whatsappUrl } from "../../constants/contact";
import { FiShoppingBag } from "react-icons/fi";
import "./FloatingActions.css";
interface FloatingActionsProps {
  cartItemCount: number;
  onOpenCart: () => void;
}

function FloatingActions({ cartItemCount, onOpenCart }: FloatingActionsProps) {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setShowBackToTop(window.scrollY > 300);
    }

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      {cartItemCount > 0 && (
        <button
          className="cart-floating-button"
          onClick={onOpenCart}
          aria-label={`Abrir carrinho com ${cartItemCount} itens`}
        >
          <FiShoppingBag />
          <span className="cart-floating-count">{cartItemCount}</span>
        </button>
      )}
      <a
        className="whatsapp-button"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaWhatsapp />
        <span>Fazer pedido</span>
      </a>

      {showBackToTop && (
        <button
          className="back-to-top-button"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
          aria-label="Voltar ao topo"
        >
          <FaArrowUp />
        </button>
      )}
    </>
  );
}

export default FloatingActions;
