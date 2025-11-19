import { Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./pages/home/Home";
import Sagas from "./pages/sagas/Sagas";
import Frutas from "./pages/frutas/Frutas";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/pages/sagas/sagas" element={<Sagas />} />
      <Route path="/pages/frutas/frutas" element={<Frutas />} />
      {/* Podés agregar más: personajes, frutas, episodios, etc */}
    </Routes>
  );
}

export default App;
