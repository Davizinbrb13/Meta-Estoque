import { Navigate }zb from 'react-router-dom';

/**
 * O Guarda-Costas das Rotas.
 * Verifica se há um usuário logado antes de deixar entrar.
 */
export function PrivateRoute({ children }) {
  // Por enquanto, vamos simular lendo do armazenamento do navegador
  // Depois usaremos um Contexto global mais chique.
  const usuarioLogado = localStorage.getItem("user_token");

  // Se NÃO tem token, manda pro Login (Redirecionamento)
  if (!usuarioLogado) {
    return <Navigate to="/" replace />;
  }

  // Se tem token, deixa o componente filho (a página) aparecer
  return children;
}