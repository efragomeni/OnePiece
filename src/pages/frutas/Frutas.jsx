import "./frutas.css";
import { Header } from "../../components/Header/Header";
import { Cards } from "../../components/Cards/Cards";
import { useEffect, useState } from "react";
import ModalFrutas from "../../components/Modal/ModalFrutas";

const DEFAULT_IMG = "/img/Default.png";

// -------------------------------
//  Detecta si la URL tiene una imagen válida REAL
// -------------------------------
function hasValidImage(url) {
  if (!url) return false;

  const clean = url.trim();

  // Caso EXACTO que devuelve la API cuando no hay imagen
  if (clean === "https://images.api-onepiece.com/fruits/") {
    return false;
  }

  // Si tiene extensión conocida, asumimos que es una imagen real
  return /\.(png|jpg|jpeg|webp|gif|svg)$/i.test(clean);
}

const Frutas = () => {
  const [frutas, setFrutas] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modalInfo, setModalInfo] = useState(null);

  const abrirModal = (fruta) => setModalInfo(fruta);
  const cerrarModal = () => setModalInfo(null);

  useEffect(() => {
    fetch("https://api.api-onepiece.com/v2/fruits/en")
      .then((res) => res.json())
      .then((data) => {
        const conImagen = [];
        const sinImagen = [];

        data.forEach((fr) => {
          if (hasValidImage(fr.filename)) {
            conImagen.push(fr);
          } else {
            sinImagen.push({
              ...fr,
              filename: DEFAULT_IMG,
            });
          }
        });

        // orden: primero las que tienen imagen real
        setFrutas([...conImagen, ...sinImagen]);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error cargando frutas:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Cargando frutas...</p>;

  return (
    <div className="contenedor-principal">
      <Header />

      <main>
        <div className="contenedor-cards-frutas">
          {frutas.map((fr, i) => (
            <Cards
              key={fr.id ?? i}
              title={fr?.name}
              descripcion={[
                <span key="tipo">
                  <strong>Tipo:</strong> {fr?.type}
                </span>,
                <span key="roman">{fr?.roman_name}</span>,
              ]}
              onOpen={() => abrirModal(fr)}
              iconFruta={fr?.filename}
            />
          ))}
        </div>
      </main>

      {modalInfo && <ModalFrutas data={modalInfo} onClose={cerrarModal} />}
    </div>
  );
};

export default Frutas;

/*import "./frutas.css";
import { Header } from "../../components/Header/Header";
import { Cards } from "../../components/Cards/Cards";
import { useEffect, useState } from "react";
import ModalFrutas from "../../components/Modal/ModalFrutas";

const DEFAULT_IMG = "/img/default.png";

// -------------------------------
//  Detecta si la URL tiene una imagen válida
// -------------------------------
function hasValidImage(url) {
  if (!url) return false;

  const clean = url.trim();

  // caso típico de la API cuando NO hay imagen real:
  // https://images.api-onepiece.com/fruits/
  if (clean.endsWith("/")) return false;

  // extensiones válidas
  return /\.(png|jpg|jpeg|webp|gif|svg)$/i.test(clean);
}

const Frutas = () => {
  const [frutas, setFrutas] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modalInfo, setModalInfo] = useState(null);

  const abrirModal = (fruta) => setModalInfo(fruta);
  const cerrarModal = () => setModalInfo(null);

  useEffect(() => {
    fetch("https://api.api-onepiece.com/v2/fruits/en")
      .then((res) => res.json())
      .then((data) => {
        const conImagen = [];
        const sinImagen = [];

        data.forEach((fr) => {
          if (hasValidImage(fr.filename)) {
            conImagen.push(fr);
          } else {
            sinImagen.push({
              ...fr,
              filename: DEFAULT_IMG,
            });
          }
        });

        setFrutas([...conImagen, ...sinImagen]);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error cargando frutas:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Cargando frutas...</p>;

  return (
    <div className="contenedor-principal">
      <Header />

      <main>
        <div className="contenedor-cards-frutas">
          {frutas.map((fr, i) => (
            <Cards
              key={fr.id ?? i}
              title={fr?.name}
           
              descripcion={[
                <span key="tipo">
                  <strong>Tipo:</strong> {fr?.type}
                </span>,
                <span key="roman">{fr?.roman_name}</span>,
              ]}
              onOpen={() => abrirModal(fr)}
              iconFruta={fr?.filename}
            />
          ))}
        </div>
      </main>

      {modalInfo && <ModalFrutas data={modalInfo} onClose={cerrarModal} />}
    </div>
  );
};

export default Frutas;
*/