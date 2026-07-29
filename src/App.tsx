import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Modelos from "./pages/Modelos";
import Garantia from "./pages/Garantia";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/modelos" element={<Modelos />} />
        <Route path="/garantia" element={<Garantia />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
