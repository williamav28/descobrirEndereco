import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import BuscaCep from "./modulos/BuscaCep"; // Crie este componente
import FormularioEndereco from "./modulos/FormularioEndereco"; // Crie este

// 1. Criamos um componente de Layout para manter o visual
function Layout() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-950 p-4">
      <h1 className="text-4xl md:text-5xl font-black mb-10 text-white tracking-tighter">
        <span className="text-indigo-500 drop-shadow-[0_0_15px_rgba(99,102,241,1)]">
          VERIFICAR
        </span>{" "}
        CEP
      </h1>

      {/* O Outlet é onde o conteúdo das páginas vai aparecer */}
      <Outlet />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Usamos o Layout como rota pai */}
        <Route element={<Layout />}>
          <Route path="/" element={<BuscaCep />} />
          <Route path="/cadastro" element={<FormularioEndereco />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
