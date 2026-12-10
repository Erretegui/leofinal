

import { Routes, Route } from "react-router";
import Tienda from "./pages/Tienda";
import Carrito from "./pages/Carrito";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Tienda />} />
      <Route path="/carrito" element={<Carrito />} />
    </Routes>
  );
}

export default App;
