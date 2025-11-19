import { useNavigate } from "react-router-dom";
import "./header.css";

export const Header = () => {
  const navigate = useNavigate();
  return (
    <header className="header" onClick={()=>navigate("/")}>
      {/* <h1 className="">One Piece</h1> */}
      <img src="/img/OnePiece_logo.webp" alt="" />
      <div className="header-descripcion">
        <h2 className="">Enciclopedia de Curiosidades</h2>
        <p>
          Explora todos los secretos y datos fascinantes del mundo de One Piece
        </p>
      </div>
    </header>
  );
};
