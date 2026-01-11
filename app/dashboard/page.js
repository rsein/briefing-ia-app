import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
      <p className="text-zinc-400 mb-12">
        Escolha a próxima ação
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl">
        <Link href="/dashboard/cliente" className="bg-zinc-900 hover:bg-zinc-800 p-10 rounded-2xl">
          <h2 className="text-xl font-semibold mb-2">Perfil do Cliente</h2>
          <p className="text-zinc-400">
            Defina quem é o cliente e o posicionamento
          </p>
        </Link>

        <Link href="/dashboard/briefing" className="bg-zinc-900 hover:bg-zinc-800 p-10 rounded-2xl">
          <h2 className="text-xl font-semibold mb-2">Briefing de Conteúdo</h2>
          <p className="text-zinc-400">
            Gere ideias e estratégias de conteúdo
          </p>
        </Link>

        <Link href="/dashboard/imagem" className="bg-zinc-900 hover:bg-zinc-800 p-10 rounded-2xl">
          <h2 className="text-xl font-semibold mb-2">Imagens </h2>
          <p className="text-zinc-400">
            Crie peças visuais com IA
          </p>
        </Link>

                <Link href="/dashboard/video" className="bg-zinc-900 hover:bg-zinc-800 p-10 rounded-2xl">
          <h2 className="text-xl font-semibold mb-2">Vídeos </h2>
          <p className="text-zinc-400">
            Crie vídeos impactantes com IA
          </p>
        </Link>
      </div>
    </div>
  );
}
