import "../Cards/cards.css";
import { useNavigate } from "react-router-dom";

export const Cards = ({
  title,
  descripcion,
  icon,
  goTo,
  onOpen,
  imagen,
  iconFruta,
}) => {
  const navigate = useNavigate();
  const handleClick = () => {
    if (goTo) {
      navigate(goTo);
    } else if (onOpen) {
      onOpen();
    } else {
      console.warn("La card no tiene ni goTo ni onOpen ☠️");
    }
  };
  // console.log(icon);
  // console.log(imagen);
  // console.log(descripcion[2]);
  return (
    <div className="card" onClick={handleClick}>
      <div className="card-contenedor-img">
        {/* {imagen && <img src={imagen} className="card-imagen" alt="imagen" />} */}
        {imagen && (
          <div
            className="card-img"
            style={{ backgroundImage: `url(${imagen})` }}
          ></div>
        )}
        {icon && <img src={icon} className="card-icon" alt="imagen" />}
        {iconFruta && (
          <div className="contenedor-icon">
            <img src={iconFruta} className="card-icon-fruta" alt="imagen" />
          </div>
        )}
      </div>

      <h3>{title}</h3>
      {Array.isArray(descripcion) ? (
        <div className="card-descripcion-p">
          {descripcion.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
      ) : (
        <p>{descripcion}</p>
      )}
      <button onClick={handleClick}>Ver más</button>
    </div>
  );
};
