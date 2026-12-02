import "./MenuCard.css";
import type { Product } from "../../data/products";
import { useCart } from "../../contexts/useCart";

interface MenuCardProps {
  product: Product;
}

function MenuCard({ product }: MenuCardProps) {
  const { addItem } = useCart();
  return (
    <article className={`menu-card ${product.category.toLowerCase()}`}>
      {product.image && <img src={product.image} alt={product.name} />}
      <h3>{product.name}</h3>
      <p className="product-description">{product.description}</p>
      <p className="product-price">
        {product.price.toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        })}
      </p>
      <button className="add-to-cart-button" onClick={() => addItem(product)}>
        Adicionar ao carrinho
      </button>
    </article>
  );
}

export default MenuCard;
