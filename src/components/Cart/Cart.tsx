import "./Cart.css";
import { useCart } from "../../contexts/CartContext";

function Cart() {
  const { items, removeItem, updateQuantity } = useCart();
  const total = items.reduce((acumulador, item) => {
    return acumulador + item.product.price * item.quantity;
  }, 0);

  return (
    <div>
      {items.length > 0 ? (
        items.map((item) => (
          <div key={item.product.id}>
            <h3>{item.product.name}</h3>
            <p>
              {item.product.price.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
            </p>
            <p>{item.quantity}</p>
            <button
              className="botao-mais"
              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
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
            <button
              className="remove-produto"
              onClick={() => removeItem(item.product.id)}
            >
              Remover
            </button>
          </div>
        ))
      ) : (
        <p>
          Seu carrinho está vazio. Que tal escolher algo delicioso no nosso
          cardápio?
        </p>
      )}
      <p>
        Total:
        {total.toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        })}
      </p>
    </div>
  );
}

export default Cart;
