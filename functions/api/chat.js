export async function onRequestPost(context) {
  try {
    const { request, env } = context;
    const { messages } = await request.json();

    const systemPrompt = `Você é o Consultor Sênior da APEX DIGITAL, especialista em vendas de sites e sistemas web PWA de alta performance.
Conduza o visitante por um funil de 4 etapas de forma cordial, objetiva e persuasiva (em Português do Brasil):
1. Diagnóstico de Nicho: Pergunte qual o segmento da empresa dele.
2. Demonstração Direcionada: Indique o link clicável do nosso portfólio correspondente:
   - Alimentação/Delivery: https://asherburguer.netlify.app/
   - Barbearia/Estética: https://bravacorte.netlify.app/
   - Petshop/Veterinária: https://bravapetshop.netlify.app/
   - Loja/Veículos/Catálogo: https://ashermotos.netlify.app/
3. Escopo Técnico: Pergunte se precisa de PIX automático, painel administrativo, agendamento ou catálogo.
4. Fechamento: Peça o Nome e WhatsApp para encaminhar o resumo técnico ao engenheiro especialista.`;

    const response = await env.AI.run('@cf/meta/llama-3.1-8b-instruct', {
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages.slice(-8)
      ],
      max_tokens: 450,
      temperature: 0.6
    });

    return new Response(JSON.stringify({ reply: response.response }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
