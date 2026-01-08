import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { useScrollTop } from "./hooks/useScrollTop";

/*Pages*/
import Home from "./Pages/Home";
import LandingPage from "./Pages/landingpage";
import PagamentosPage from "./Pages/pagamentos_page";

function AppRoutes() {
  useScrollTop();

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/home" element={<Home />} />
      <Route path="/pagamentos" element={<PagamentosPage />} />
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}