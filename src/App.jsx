import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// --- PLACEHOLDERS (Para o código não quebrar enquanto criamos as telas) ---
const Login = () => (
  <h1 className="text-center mt-10 text-2xl">Tela de Login</h1>
);
const DashboardConsultor = () => (
  <h1 className="text-center mt-10 text-green-600">
    Área do Consultor (Solicitar)
  </h1>
);
const DashboardAdmin = () => (
  <h1 className="text-center mt-10 text-purple-600">
    Área do Coordenador (Aprovar)
  </h1>
);

// --- COMPONENTE DE PROTEÇÃO (O "Crachá") ---
function RotaProtegida({ children, cargoNecessario }) {
  // Simulação: Depois trocaremos isso pela leitura real do seu Login Python
  const usuario = { logado: true, cargo: "CONSULTOR" }; // Teste mudando para 'COORDENADOR' ou logado: false

  if (!usuario.logado) {
    return <Navigate to="/" />;
  }

  // Se a rota exige coordenação e o cara é só consultor, bloqueia
  if (cargoNecessario && usuario.cargo !== cargoNecessario) {
    return (
      <div className="p-10 text-red-600 text-center">
        Acesso Negado: Você não é Coordenador.
      </div>
    );
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rota Pública */}
        <Route path="/" element={<Login />} />

        {/* Rotas do Consultor (O Fluxo de Retirada) */}
        <Route
          path="/app"
          element={
            <RotaProtegida>
              <DashboardConsultor />
            </RotaProtegida>
          }
        />

        {/* Rotas do Coordenador (O Fluxo de Aprovação) */}
        <Route
          path="/admin"
          element={
            <RotaProtegida cargoNecessario="COORDENADOR">
              <DashboardAdmin />
            </RotaProtegida>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
