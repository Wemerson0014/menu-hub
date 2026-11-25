import "./Cart.css";
import { useCart } from "../../contexts/CartContext";

function Cart() {
  const { items, removeItem, updateQuantity } = useCart();
  const total = items.reduce((acumulador, item) => {
    return acumulador + item.product.price * item.quantity;
  }, 0);

  return (
    <div className="carrinho-container">
      <h2>Meu carrinho</h2>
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
                <p className="product-quantity">Quantidade: {item.quantity}</p>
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
            Seu carrinho está vazio. Que tal escolher algo delicioso no nosso
            cardápio?
          </p>
        )}
        {items.length > 0 && (
          <div className="cart-total">
            <span>Total:</span>
            <strong>
              {total.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
            </strong>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;
