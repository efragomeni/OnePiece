import "./modal.css";


const descripcion = {
  "East Blue":
    "La saga East Blue narra las aventuras de Monkey D. Luffy en su búsqueda por convertirse en el Rey de los Piratas, reclutando a sus primeros compañeros: Roronoa Zoro, Nami y Usopp. Durante esta etapa, Luffy y su tripulación recién formada derrotan a varios piratas y antagonistas mientras se preparan para entrar a la Gran Ruta Marítima, y culmina con el formidable desafío de Dracule Mihawk.",

  Alabasta:
    "La saga Alabasta acompaña a los Sombrero de Paja mientras ayudan a Nefertari Vivi a salvar su reino del plan delictivo de Crocodile y Baroque Works. La historia escala hasta una guerra civil que amenaza con destruir todo el país.",

  "Celestial Island":
    "La saga Celestial Island (Skypiea) lleva a la tripulación al cielo mismo, donde descubren una antigua civilización, un conflicto entre los habitantes del cielo y los Shandians, y el tiránico reinado de Enel, quien desea destruir la isla con su poder de electricidad.",

  "Water Seven / CP9":
    "En la saga Water Seven / CP9 los Sombrero de Paja enfrentan la traición aparente de Robin y descubren el oscuro operativo de la organización CP9. Culmina en Enies Lobby, una de las batallas más icónicas, donde la tripulación declara la guerra al Gobierno Mundial para rescatar a Robin.",

  "Thriller Bark":
    "La saga Thriller Bark presenta a Gecko Moria y su enorme barco-isla donde roba sombras para crear zombis. Aquí se une Brook a la tripulación y se libran combates extraños y espectaculares dentro de un ambiente de terror cómico.",

  "War at the top":
    "La saga War at the Top abarca los eventos de Marineford, el mayor conflicto bélico de la primera mitad de la serie. Luffy se lanza desesperadamente a rescatar a Ace, enfrentándose a la Marina, los Shichibukai y los Yonkou en un choque devastador.",

  "Île des Hommes-Poissons":
    "La saga de la Isla de los Hombres-Pez explora la discriminación histórica entre humanos y gyojins. Luffy y su tripulación se enfrentan a Hody Jones mientras protegen a la princesa Shirahoshi y al reino de un golpe de estado.",

  "Dressrosa / Pirate Alliance":
    "La saga Dressrosa / Pirate Alliance enfrenta a los Sombrero de Paja contra Donquixote Doflamingo, uno de los Shichibukai más peligrosos. Destaca la alianza con Law y la liberación de los juguetes-humanos esclavizados.",

  "Four Emperors":
    "La saga de los Cuatro Emperadores narra la ofensiva de los Sombrero de Paja contra Big Mom y Kaido, incluyendo Whole Cake Island y la enorme guerra de Wano. Marca un cambio definitivo en el equilibrio del poder pirata.",

  "Final Saga":
    "La Final Saga abarca los últimos arcos que conducen directamente al One Piece. Cada facción del mundo comienza a moverse mientras Luffy y su tripulación avanzan hacia el misterio máximo dejado por Joy Boy y el Siglo Vacío.",
};

const ModalSaga = ({ data, onClose }) => {
  const textoDescripcion = descripcion[data.title];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          X
        </button>

        <div className="modal-header">
          <h2>{data.title}</h2>
        </div>

        <div className="modal-descripcion">
          <p>Saga número: {data.saga_number}</p>
          <p>Capítulos: {data.saga_chapitre}</p>

          {textoDescripcion && (
            <p className="modal-sinopsis">{textoDescripcion}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ModalSaga;

/*import "./modal.css";

const descripcion = [
  {
    "East Blue": "La saga East Blue narra las aventuras de Monkey D. Luffy en su búsqueda por convertirse en el Rey de los Piratas, reclutando a sus primeros compañeros: Roronoa Zoro, Nami y Usopp. Durante esta etapa, Luffy y su tripulación recién formada derrotan a varios piratas y antagonistas mientras se preparan para entrar a la Gran Ruta Marítima, y culmina con el formidable desafío de Dracule Mihawk",
  },
];
const ModalSaga = ({ data, onClose }) => {
  const textoDescripcion = descripcion[data.title];
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          X
        </button>
        <div className="modal-header">
          <h2>{data.title}</h2>
        </div>
        <div className="modal-descripcion">
          <p>Saga número: {data.saga_number}</p>
          <p>Capítulos: {data.saga_chapitre}</p>
          {textoDescripcion && (
            <p className="modal-sinopsis"> {textoDescripcion} </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ModalSaga;
*/