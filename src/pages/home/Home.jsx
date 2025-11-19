import "./home.css";
import { Cards } from "../../components/Cards/Cards";
import { Header } from "../../components/Header/Header";

const categories = [
  {
    id: 1,
    title: "Las Sagas",
    icon: "../public/icons/sagas.png",
    description: "Explora todas las sagas épicas de One Piece",
    goTo: "/pages/sagas/sagas",
  },
  {
    id: 2,
    title: "Las Frutas del Diablo",
    icon: "../public/icons/frutasDiablo.png",
    description: "Descubre los poderes místicos de las frutas",
    facts: [
      "Existen 3 tipos: Paramecia, Zoan y Logia",
      "La fruta Gomu Gomu es en realidad la fruta Hito Hito modelo Nika",
      "Quien come una fruta pierde la habilidad de nadar",
    ],
    goTo: "/pages/frutas/frutas",
  },
  {
    id: 3,
    title: "Los Capítulos",
    icon: "../public/icons/capitulos.png",
    description: "Más de 1000 capítulos de aventuras",
    facts: [
      "El manga comenzó su publicación en 1997",
      "Eiichiro Oda es el creador de One Piece",
      "Se publican aproximadamente 40 capítulos al año",
    ],
  },
  {
    id: 4,
    title: "Los Volúmenes",
    icon: "../public/icons/capitulos.png",
    description: "Colecciona todos los tomos del manga",
    facts: [
      "Hay más de 100 volúmenes publicados",
      "Cada volumen contiene aproximadamente 10 capítulos",
      "One Piece es el manga más vendido de la historia",
    ],
  },
  {
    id: 5,
    title: "Los Episodios",
    icon: "../public/icons/episodios.png",
    description: "Revive cada episodio del anime",
    facts: [
      "El anime comenzó en 1999 y sigue en emisión",
      "Hay más de 1000 episodios producidos",
      "Toei Animation es el estudio responsable",
    ],
  },
  {
    id: 6,
    title: "Los Personajes",
    icon: "../public/icons/personajes.png",
    description: "Conoce a la tripulación y sus enemigos",
    facts: [
      "Monkey D. Luffy es el protagonista y capitán",
      "Los Mugiwaras son 10 miembros oficiales",
      "Cada personaje tiene un sueño personal que cumplir",
    ],
  },
  {
    id: 7,
    title: "Las Espadas",
    icon: "../public/icons/espadas.png",
    description: "Las armas legendarias del mundo pirata",
    facts: [
      "Existen espadas de grado Supremo, Grande y Hábil",
      "Zoro busca convertirse en el mejor espadachín del mundo",
      "Mihawk posee Yoru, una de las espadas supremas",
    ],
  },
  {
    id: 8,
    title: "Los Barcos",
    icon: "../public/icons/embarcaciones.png",
    description: "Las embarcaciones que surcan el Grand Line",
    facts: [
      "El Thousand Sunny es el barco actual de los Mugiwaras",
      "El Going Merry fue su primer barco oficial",
      "Franky construyó el Thousand Sunny con madera del Árbol Tesoro",
    ],
  },
  {
    id: 9,
    title: "Las Técnicas",
    icon: "../public/icons/sagas.png",
    description: "Movimientos y habilidades especiales",
    facts: [
      "El Haki tiene tres tipos: Observación, Armadura y Conquistador",
      "Los Gears son transformaciones de Luffy",
      "El Gear 5 desbloquea el verdadero poder de su fruta",
    ],
  },
  {
    id: 10,
    title: "Las Tripulaciones",
    icon: "../public/icons/tripulaciones.png",
    description: "Los grupos piratas del mundo de One Piece",
    facts: [
      "Los Yonko son los 4 piratas más poderosos",
      "Los Mugiwaras tienen alianzas con otras tripulaciones",
      "Cada tripulación tiene su propia bandera Jolly Roger",
    ],
  },
  {
    id: 11,
    title: "Las Islas",
    icon: "../public/icons/logPose.png",
    description: "Lugares míticos y misteriosos",
    facts: [
      "Laugh Tale es la isla final donde está el One Piece",
      "El Grand Line es la ruta más peligrosa",
      "Cada isla tiene su propia cultura y características únicas",
    ],
  },
  {
    id: 12,
    title: "Las Recompensas",
    icon: "../public/icons/sagas.png",
    description: "Los precios por las cabezas de los piratas",
    facts: [
      "La recompensa de Luffy es de 3.000.000.000 de berries",
      "Roger tuvo la recompensa más alta: 5.564.800.000",
      "Las recompensas reflejan el nivel de amenaza para el Gobierno",
    ],
  },
];
function Home() {
  return (
    <div className="contenedor-principal">
      <Header />

      <main>
        <div className="contenedor-cards">
          {categories.map((cat, i) => (
            <Cards
              key={i}
              title={cat.title}
              descripcion={cat.description}
              icon={cat.icon}
              goTo={cat.goTo}
            />
          ))}

          <button onClick="window.location.href="></button>
        </div>
      </main>
    </div>
  );
}

export default Home;
