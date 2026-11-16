import { products as localProducts } from "../data/products";
import type { Product } from "../data/products";
import { supabase } from "../utils/supabase";

interface DatabaseProduct {
  id: number;
  name: string;
  description: string;
  price: number;
  image_url: string | null;
  is_available: boolean;
  category: string;
}

export async function getProducts(): Promise<Product[]> {
  const { data, error: queryError } = await supabase
    .from("products")
    .select("id, name, description, price, image_url, is_available, category")
    .eq("is_available", true)
    .order("id");

  if (queryError) {
    throw queryError;
  }

  const databaseProducts = (data ?? []) as DatabaseProduct[];

  const formattedProducts: Product[] = databaseProducts.map((product) => {
    const localProduct = localProducts.find(
      (item) =>
        item.name === product.name ||
        (item.name === "Costelinha" && product.name === "Costelinha de porco"),
    );

    return {
      id: product.id,
      name: product.name,
      description: product.description,
      price: Number(product.price),
      image: product.image_url ?? localProduct?.image ?? "",
      category: product.category,
    };
  });

  return formattedProducts;
}
