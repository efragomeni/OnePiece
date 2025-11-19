import "./sagas.css";
import { useEffect, useState } from "react";
import { Cards } from "../../components/Cards/Cards";
import { Boton } from "../../components/Boton/Boton";
import ModalSaga from "../../components/Modal/ModalSaga";
import { Header } from "../../components/Header/Header";

const Sagas = () => {
  const [sagas, setSagas] = useState([]);
  const [loading, setLoading] = useState(true);

  const imgSagas = [
    { id: 0, img: "/img/eastblue.jpg" },
    { id: 1, img: "/img/alabasta.jpg" },
    { id: 2, img: "/img/skypiea.jpg" },
    { id: 3, img: "/img/waterseven.jpg" },
    { id: 4, img: "/img/thrillerBark.jpg" },
    { id: 5, img: "/img/warAtTheTop.jpg" },
    { id: 6, img: "/img/hombresPez.jpg" },
    { id: 7, img: "/img/dresrosa.jpg" },
    { id: 8, img: "/img/cuatroEmperadores.jpg" },
    { id: 9, img: "/img/final.jpg" },
  ];

  /**********************
   *      MODAL         *
   **********************/
  const [modalInfo, setModalInfo] = useState(null);

  const abrirModal = (saga) => {
    setModalInfo(saga);
  };

  const cerrarModal = () => {
    setModalInfo(null);
  };
  
  /**********************
   *      API           *
   **********************/
  useEffect(() => {
    fetch("https://api.api-onepiece.com/v2/sagas/en")
      .then((res) => res.json())
      .then((data) => {
        setSagas(data);
        setLoading(false);
        console.log(data);
      })
      .catch((err) => {
        console.error("Error cargando sagas:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Cargando sagas...</p>;

  return (
    <div className="contenedor-principal">
      <Header />

      <main>
        {/* <Boton texto="Volver" goTo={-1} /> */}
        <div className="contenedor-cards-sagas">
          {sagas.map((sa, i) => (
            <Cards
              key={i}
              title={sa?.title}
              descripcion={[
                `Saga número: ${sa?.saga_number}`,
                `Cantidad de episodios: ${sa?.saga_chapitre}`,
              ]}
              onOpen={() => abrirModal(sa)}
              imagen={imgSagas[i].img}
            />
          ))}
        </div>
      </main>
      {modalInfo && <ModalSaga data={modalInfo} onClose={cerrarModal} />}
    </div>
  );
};

export default Sagas;
