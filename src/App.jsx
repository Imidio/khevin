import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login.jsx";
import Surprise from "./pages/Surpresa.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/surpresa" element={<Surprise />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
