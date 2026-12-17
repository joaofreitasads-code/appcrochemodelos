/* =====================================================================
   CONFIGURAÇÃO DA PLATAFORMA (edite aqui)
   ===================================================================== */
window.PLATAFORMA = {
  /* Suporte */
  whatsapp: "",            // ex.: "5511999999999" (só números, com DDI+DDD). Vazio = esconde o botão
  email: "",               // ex.: "suporte@seudominio.com". Vazio = esconde
  mensagemWhats: "Olá! Preciso de ajuda com a minha área de receitas.",

  /* Upsell (Método Chaveirinhos Lucrativos) */
  upsell: {
    link: "https://appdigitalhub.com.br/c/A7904C5C",
    preco: "R$ 37,00"
  },

  /* Bônus do plano. Cole em "url" o link de download/acesso de cada arquivo.
     Com url vazia, o botão aparece como "Em breve". */
  bonus: [
    { id: "vender", icone: "💰", titulo: "Como Vender Seus Chaveirinhos",
      desc: "Como calcular o preço, onde vender, como fotografar, embalagem e etiqueta, roteiro de mensagens e checklist para começar.",
      itens: ["Como calcular o preço: material + hora de trabalho + margem, com exemplo numérico",
              "Tabela de preços sugeridos por tamanho",
              "Onde vender: Instagram e Reels, WhatsApp, feiras, Shopee e Elo7, lojas de presentes e encomendas para festas",
              "Como fotografar seus chaveirinhos",
              "Embalagem e etiqueta",
              "Roteiro de mensagens para clientes",
              "Checklist para começar"],
      url: "" },
    { id: "planilha", icone: "📊", titulo: "Planilha de Precificação",
      desc: "Calcule o preço justo de cada peça considerando material, tempo e margem.", url: "" },
    { id: "etiquetas", icone: "🏷️", titulo: "Etiquetas e Tags Imprimíveis",
      desc: "Tags prontas para imprimir e deixar suas embalagens com cara profissional.", url: "" },
    { id: "amigurumi", icone: "🧸", titulo: "50 Receitas de Amigurumi Mini",
      desc: "Mini amigurumis para fazer, presentear e vender.", url: "" },
    { id: "flores", icone: "🌸", titulo: "30 Receitas de Mini Flores e Apliques",
      desc: "Flores e apliques delicados para enfeitar e personalizar.", url: "" },
    { id: "bolsinhas", icone: "👜", titulo: "Mini Bolsinhas e Porta-moedas",
      desc: "Pecinhas funcionais e fofas para complementar sua coleção.", url: "" }
  ]
};
