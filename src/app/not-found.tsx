import Link from "next/link";
// Componente para exibir uma página 404 personalizada
// Esta página será exibida quando o usuário tentar acessar uma rota que não existe
export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h1 className="text-4xl font-bold text-red-600">404 - Página Não Encontrada</h1>
      <p className="mt-4 text-gray-700">Desculpe, a página que você está procurando não existe.</p>
      <Link href="/" className="mt-6 text-blue-500 hover:underline">
        Voltar para a Home
      </Link>
    </div>
  );
}