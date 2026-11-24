import MenuSection from "../components/MenuSection/MenuSection";
import { useOutletContext } from "react-router-dom";
import Cart from "../components/Cart/Cart";

function Menu() {
  const searchTerm = useOutletContext<string>();

  return (
    <>
      <MenuSection searchTerm={searchTerm} />
      <Cart />
    </>
  );
}

export default Menu;
