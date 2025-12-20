import { HashRouter, Routes, Route } from "react-router-dom";
import Login from  "./pages/Login.jsx";
import Surprise from "./pages/Surpresa.jsx";
function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/surpresa" element={<Surprise />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
