import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Crie estratégias de conteúdo em minutos,
          <span className="block text-blue-600">não em reuniões</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-10">
          Um agente de briefing inteligente que transforma respostas simples do cliente
          em estratégias completas de conteúdo digital com IA.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/login" legacyBehavior>
            <a className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition">
              Começar grátis
            </a>
          </Link>
          <Link href="#como-funciona" legacyBehavior>
            <a className="border border-gray-300 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition">
              Como funciona
            </a>
          </Link>
        </div>
      </section>

      {/* PROBLEMA */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-6 text-center">
          {[
            "Briefings confusos",
            "Cliente não sabe o que quer",
            "Estratégias rasas",
            "Retrabalho constante",
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-sm">
              <p className="font-semibold">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SOLUÇÃO */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold mb-12">A solução</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <Feature title="Briefing Guiado" text="Campos inteligentes que orientam o cliente." />
          <Feature title="IA Estratégica" text="A IA analisa e cria estratégias reais." />
          <Feature title="Resultado Pronto" text="Linha editorial e ideias acionáveis." />
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section id="como-funciona" className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">Como funciona</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Step number="1" title="Preencha o briefing" />
            <Step number="2" title="Gere com IA" />
            <Step number="3" title="Receba a estratégia" />
          </div>
        </div>
      </section>

      {/* PLANOS */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold mb-12">Planos</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <Plan title="Free" price="R$0" desc="3 briefings" />
          <Plan title="Pro" price="R$49/mês" desc="50 briefings/mês" highlight />
          <Plan title="Agência" price="R$149/mês" desc="Uso intensivo" />
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="bg-blue-600 text-white py-20 text-center">
        <h2 className="text-3xl font-bold mb-6">Comece agora gratuitamente</h2>
        <Link href="/login" legacyBehavior>
          <a className="bg-white text-blue-600 px-10 py-4 rounded-xl font-bold">
            Criar minha conta
          </a>
        </Link>
      </section>
    </div>
  );
}

function Feature({ title, text }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <h3 className="font-semibold text-xl mb-2">{title}</h3>
      <p className="text-gray-600">{text}</p>
    </div>
  );
}

function Step({ number, title }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <div className="text-blue-600 text-3xl font-bold mb-2">{number}</div>
      <p className="font-semibold">{title}</p>
    </div>
  );
}

function Plan({ title, price, desc, highlight }) {
  return (
    <div className={`rounded-2xl p-6 shadow-sm ${highlight ? "border-2 border-blue-600" : "border"}`}>
      <h3 className="font-bold text-xl mb-2">{title}</h3>
      <p className="text-3xl font-bold mb-2">{price}</p>
      <p className="text-gray-600 mb-6">{desc}</p>
      <Link href="/login" legacyBehavior>
        <a className="block bg-blue-600 text-white py-3 rounded-xl font-semibold">
          Começar
        </a>
      </Link>
    </div>
  );
}
