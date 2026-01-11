import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req) {
  try {
    const body = await req.json();

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "Você é um estrategista profissional de conteúdo digital.",
        },
        {
          role: "user",
          content: body.prompt,
        },
      ],
      max_tokens: 700,
    });

    return Response.json({
      result: completion.choices[0].message.content,
    });

  } catch (error) {
    console.error("Erro OpenAI:", error);
    return Response.json(
      { error: "Erro ao gerar estratégia" },
      { status: 500 }
    );
  }
}
