import "./Cart.css";
import { useCart } from "../../contexts/useCart";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappUrl } from "../../constants/contact";
import formatOrderMessage from "../../utils/formatOrderMessage";

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

function Cart({ isOpen, onClose }: CartProps) {
  const { items, removeItem, updateQuantity } = useCart();
  const total = items.reduce((acumulador, item) => {
    return acumulador + item.product.price * item.quantity;
  }, 0);
  const handleCheckout = () => {
    const message = formatOrderMessage(items, total);

    window.open(
      `${whatsappUrl}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="cart-overlay" onClick={onClose}>
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="cart-close-button"
          onClick={onClose}
          aria-label="Fechar carrinho"
        >
          ×
        </button>

        <h2 id="cart-title">Meu carrinho</h2>

        <div className="carrinho-container">
          <div>
            {items.length > 0 ? (
              items.map((item) => (
                <div className="cart-item" key={item.product.id}>
                  <h3>{item.product.name}</h3>
                  <p className="product-price">
                    {item.product.price.toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </p>
                  <div className="quantity-controls">
                    <p className="product-quantity">
                      Quantidade: {item.quantity}
                    </p>
                    <div className="quantity-buttons">
                      <button
                        className="botao-mais"
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity + 1)
                        }
                      >
                        +
                      </button>
                      <button
                        className="botao-menos"
                        onClick={() => {
                          if (item.quantity > 1) {
                            updateQuantity(item.product.id, item.quantity - 1);
                          } else {
                            removeItem(item.product.id);
                          }
                        }}
                      >
                        -
                      </button>
                    </div>
                    <button
                      className="remove-produto"
                      onClick={() => removeItem(item.product.id)}
                    >
                      Remover
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p>
                Seu carrinho está vazio. Que tal escolher algo delicioso no
                nosso cardápio?
              </p>
            )}
            {items.length > 0 && (
              <>
                <div className="cart-total">
                  <span>Total:</span>
                  <strong>
                    {total.toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </strong>
                </div>

                <button
                  type="button"
                  className="checkout-button"
                  onClick={handleCheckout}
                >
                  <FaWhatsapp size={24} />
                  Finalizar pedido pelo WhatsApp
                </button>
              </>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}

export default Cart;
