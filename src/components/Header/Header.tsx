import SearchBar from "../SearchBar/SearchBar";
import "./Header.css";
import { NavLink } from "react-router-dom";
import Logo from "../../assets/logo.webp";

interface HeaderProps {
  searchTerm: string;
  setSearchTerm: (valor: string) => void;
}

function Header({ searchTerm, setSearchTerm }: HeaderProps) {
  return (
    <header className="header">
      <div className="brand">
        <img src={Logo} alt="Logo" />
        <h1>Assados da Debora</h1>
      </div>
      <nav className="nav">
        <NavLink to="/">Início</NavLink>
        <NavLink to="/cardapio">Cardápio</NavLink>
        <NavLink to="/sobre">Sobre</NavLink>
        <NavLink to="/contato">Contato</NavLink>
      </nav>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
    </header>
  );
}

export default Header;
