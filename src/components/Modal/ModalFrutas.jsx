import traduccionesArchivo from "../../data/frutasDelDiablo.json";
import "./modal.css";

const diccionario = {};
traduccionesArchivo.fruits.forEach((fr) => {
  diccionario[fr.name] = fr;
});

const ModalFrutas = ({ data, onClose }) => {
  const info = diccionario[data.name];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          X
        </button>

        <div className="modal-header">
          <h2>{info?.spanish_name || data.name}</h2>
        </div>

        <div className="modal-descripcion">
          <p> <strong>Tipo:</strong> {data.type}</p>
          <p>
            <strong>Nombre romano: </strong>
            {data.roman_name}
          </p>
          <p>
            <strong>Usuario: </strong> {info?.user}
          </p>

          <p className="modal-sinopsis">
            {info?.description_es || data.description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ModalFrutas;
