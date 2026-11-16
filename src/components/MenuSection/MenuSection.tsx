import { useEffect, useState } from "react";
import "./MenuSection.css";
import MenuCard from "../MenuCard/MenuCard";
import type { Product } from "../../data/products";
import { getProducts } from "../../services/productService";

interface MenuSectionProps {
  searchTerm: string;
  limit?: number;
}

function MenuSection({ searchTerm, limit }: MenuSectionProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const formattedProducts = await getProducts();
        setProducts(formattedProducts);
      } catch (err) {
        console.error("Erro ao carregar produtos:", err);
        setError("Não foi possível carregar o cardápio.");
      } finally {
        setIsLoading(false);
      }
    }

    void fetchProducts();
  }, []);

  const normalizedSearchTerm = searchTerm.toLowerCase();

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(normalizedSearchTerm) ||
      product.description.toLowerCase().includes(normalizedSearchTerm) ||
      product.category.toLowerCase().includes(normalizedSearchTerm),
  );

  const featuredNames = [
    "Frango Assado",
    "Costelinha de porco",
    "Asinha Assada",
  ];

  const featuredProducts = filteredProducts.filter((product) =>
    featuredNames.includes(product.name),
  );

  const displayedProducts =
    limit !== undefined && searchTerm.trim() === ""
      ? featuredProducts
      : filteredProducts;

  const categories = [
    ...new Set(displayedProducts.map((product) => product.category)),
  ];

  return (
    <section id="cardapio" className="menu-section">
      <div className="menu-header">
        <h2>Escolha seu favorito</h2>
        <p>
          Assados, carnes recheadas, acompanhamentos e outras delícias
          preparadas para você.
        </p>
      </div>

      {limit === undefined && (
        <nav className="menu-categories-nav">
          {categories.map((category) => (
            <a
              key={category}
              href={`#${category.toLowerCase().replace(" ", "-")}`}
            >
              {category}
            </a>
          ))}
        </nav>
      )}

      <div className="menu-grid">
        {isLoading ? (
          <p>Carregando cardápio...</p>
        ) : error ? (
          <p role="alert">{error}</p>
        ) : displayedProducts.length === 0 ? (
          <h2>Nenhum produto foi encontrado com sua pesquisa.</h2>
        ) : (
          categories.map((category) => (
            <div
              key={category}
              className="menu-category"
              id={category.toLowerCase().replace(" ", "-")}
            >
              <h3>{category}</h3>
              <div className="menu-grid">
                {displayedProducts
                  .filter((product) => product.category === category)
                  .map((product) => (
                    <MenuCard key={product.id} product={product} />
                  ))}
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

export default MenuSection;
