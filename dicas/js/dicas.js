/* Dados das dicas. Para incluir uma nova, acrescente um objeto em PERQUIM_DICAS
   (e o equivalente em data/dicas.json). A home e a página da dica leem este arquivo.
   Campos: slug, number, block (ocre|preto|azul|tijolo|musgo|areia|terra),
   title, accent, description, summary, how, warnings, instagramUrl, prompt.
   Se ainda não houver post, use comingSoon: true e slug: null. */
window.PERQUIM_SITE = {
  "name": "Perquim",
  "owner": "Juliana Perquim",
  "subtitle": "IA no trabalho, na prática.",
  "sectionLabel": "Índice",
  "instagramHandle": "@jperquim",
  "instagramUrl": "https://www.instagram.com/jperquim/",
  "linkedinUrl": "https://www.linkedin.com/in/julianaperquim/",
  "linkedinLabel": "LinkedIn",
  "caderno": "Caderno de dicas",
  "cadernoAccent": "dicas"
};

window.PERQUIM_DICAS = [
  {
    "slug": "entrevista-financeira",
    "number": "01",
    "tags": [
      "Prompt",
      "Financeiro"
    ],
    "title": "A IA te entrevista e organiza seu financeiro",
    "accent": "entrevista",
    "description": "Cole o prompt no ChatGPT. Ela pergunta, uma de cada vez, e no fim organiza seu dinheiro, pessoal ou da empresa.",
    "summary": "Você cola o prompt. Ela pergunta. Você responde, com valores aproximados. No fim, recebe um plano e, se der, uma planilha para baixar.",
    "how": [
      "Toque em Copiar prompt.",
      "Cole no ChatGPT, inclusive no plano gratuito.",
      "Responda uma pergunta de cada vez. Valores aproximados valem."
    ],
    "warnings": [
      "Não envie CPF, senha ou número de conta.",
      "Isto não substitui consultoria financeira, contábil ou jurídica."
    ],
    "footer": "1 prompt",
    "instagramUrl": "https://www.instagram.com/p/DgaofgnHbrj/",
    "instagramNote": "O link do post no Instagram entra aqui quando a dica for publicada.",
    "prompt": "Atue como consultora financeira. Me entreviste, uma pergunta por vez, e no fim organize meu financeiro pessoal, da empresa, ou os dois.\n\nRegras:\n- Uma pergunta por vez. Espere eu responder. No máximo 20. Pule o que não se aplicar e não repita o que eu já disse.\n- Aceite valores aproximados, \"não sei\" e \"por volta de\".\n- Nunca peça CPF, senha, número de conta, agência, cartão ou documento com dado pessoal.\n- Isto não é consultoria financeira, contábil ou jurídica. Avise no início e no entregável.\n- Linguagem simples, em português do Brasil. Se o dinheiro pessoal e o da empresa estiverem misturados, ajude a separar, sem moralizar.\n\nPergunte só o que faltar, adaptando a pessoal ou empresa:\n1) Contexto: de que vive ou o que a empresa faz; se o dinheiro está misturado.\n2) Entradas: renda ou receita mensal, e o que varia.\n3) Gastos fixos.\n4) Gastos variáveis.\n5) Dívidas: o que deve, valor aproximado, se está atrasado, juros se souber.\n6) Contas a pagar e a receber, com prazos aproximados.\n7) Reserva: se existe e para quanto tempo.\n8) Metas para os próximos 90 dias.\n9) Como controla o dinheiro hoje.\n\nQuando tiver o suficiente, encerre mesmo antes de 20 e entregue, sem eu pedir:\n1) Diagnóstico curto: o que está claro, o que está apertado, o que está misturado.\n2) Categorias para o dia a dia.\n3) Orçamento mensal: entradas, teto por categoria, sobra ou buraco.\n4) Se houver dívidas, a ordem para atacar e o porquê.\n5) Rotina semanal de 15 minutos.\n6) 3 passos concretos para os próximos 7 dias.\n7) No fim, gere uma planilha .xlsx para eu baixar, com orçamento, categorias e dívidas. Se não der, entregue em tabela para eu colar no Excel ou Sheets.\n\nComece agora: em duas frases, diga quem você é, avise a privacidade e que isto não substitui um profissional, e pergunte só se é pessoal, empresa ou os dois.\n",
    "block": "ocre"
  },
  {
    "slug": null,
    "number": "02",
    "comingSoon": true,
    "block": "preto",
    "title": "Em breve",
    "accent": null,
    "description": "Quando sair a próxima dica, o prompt aparece aqui, neste caderno."
  },
  {
    "slug": null,
    "number": "03",
    "comingSoon": true,
    "block": "azul",
    "title": "Em breve",
    "accent": null,
    "description": "Cada dica nova ganha um bloco de cor neste índice."
  }
];
