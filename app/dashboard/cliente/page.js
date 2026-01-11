"use client";

import { useState } from "react";
import jsPDF from "jspdf";

export default function NovoBriefing() {
  const [loading, setLoading] = useState(false);
  const [resultado, setResultado] = useState("");
  const [salvo, setSalvo] = useState(false);

  const [form, setForm] = useState({
    empresa: "",
    segmento: "",
    tempo: "",
    publico: "",
    objetivo: "",
    diferencial: "",
    tom: "",
    plataformas: "",
    frequencia: "",
    referencias: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function gerar() {
    setLoading(true);
    setResultado("");
    setSalvo(false);

    try {
      const res = await fetch("/api/briefing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      setResultado(data.result || "Nenhum resultado retornado.");
    } catch {
      setResultado("Erro ao gerar perfil do cliente.");
    }

    setLoading(false);
  }

  function salvar() {
    // futuramente: salvar no Supabase
    setSalvo(true);
  }

  function baixarPDF() {
    const pdf = new jsPDF();
    pdf.setFontSize(12);

    const texto = `Briefing - ${form.empresa}\n\n${resultado}`;
    pdf.text(texto, 10, 10, { maxWidth: 180 });

    pdf.save(`briefing-${form.empresa || "empresa"}.pdf`);
  }

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Perfil do Cliente</h1>
      <p className="text-zinc-400">
        Formulário para definir nome, mercado, público, tom de voz e objetivos.
      </p><br></br>
      {/* FORMULÁRIO */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          ["empresa", "Nome da empresa"],
          ["segmento", "Ramo de atuação"],
          ["tempo", "Tempo de mercado"],
          ["publico", "Público-alvo"],
          ["objetivo", "Objetivo com conteúdo"],
          ["diferencial", "Diferencial competitivo"],
          ["tom", "Tom da comunicação"],
          ["plataformas", "Plataformas digitais"],
          ["frequencia", "Frequência de postagens"],
          ["referencias", "Referências"],
        ].map(([name, label]) => (
          <input
            key={name}
            name={name}
            placeholder={label}
            value={form[name]}
            onChange={handleChange}
            className="border border-zinc-700 bg-zinc-900 text-white placeholder-zinc-400 rounded-lg p-3"
          />
        ))}
      </div>

      {/* BOTÃO GERAR */}
      <button
        onClick={gerar}
        disabled={loading}
        className="mt-6 bg-blue-600 hover:bg-blue-700 transition
          text-white px-8 py-4 rounded-xl font-semibold"
      >
        {loading ? "Gerando..." : "Gerar perfil"}
      </button>

      {/* RESULTADO */}
      {resultado && (
        <div className="mt-10">
          <h2 className="text-xl font-semibold mb-3">
            Resultado do briefing
          </h2>

          <textarea
            readOnly
            value={resultado}
            className="w-full h-96 p-4 rounded-lg
              bg-zinc-900 border border-zinc-700
              text-zinc-100 whitespace-pre-wrap"
          />

          {/* AÇÕES */}
          <div className="flex justify-end gap-4 mt-4">
            <button
              onClick={salvar}
              className="bg-zinc-800 hover:bg-zinc-700
                text-white px-6 py-3 rounded-lg"
            >
              {salvo ? "Salvo ✓" : "Salvar"}
            </button>

            <button
              onClick={baixarPDF}
              className="bg-blue-600 hover:bg-blue-700
                text-white px-6 py-3 rounded-lg"
            >
              Download PDF
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
