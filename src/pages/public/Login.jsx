// Dica: Use o comando 'rafce' se tiver a extensão de snippets, ou digite:
import { useNavigate } from "react-router-dom";

export function Login() {
  const navigate = useNavigate();

  const handleLoginSimulado = () => {
    // 1. Grava o crachá no navegador
    localStorage.setItem("user_token", "12345");
    // 2. Empurra o usuário para dentro do app
    navigate("/app");
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="p-8 bg-white rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold mb-4">Acesso Meta Estoque</h1>
        <button
          onClick={handleLoginSimulado}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Entrar (Simular Login)
        </button>
      </div>
    </div>
  );
}
