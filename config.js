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
  ],

  /* LOJA (aba "Loja" do menu). Cada produto abre o checkout em nova aba.
     Para adicionar um produto, copie um bloco e preencha. Sem "link", o botão vira "Em breve".
     "fotos" = ids de receitas (ex.: "b14", "c01", "p05") usadas como capa. */
  loja: {
    titulo: "Loja Pontinho & Linha",
    sub: "Materiais para quem quer ir além das receitas.",
    produtos: [
      { id: "metodo", destaque: true, selo: "Destaque", icone: "🚀",
        titulo: "Método Chaveirinhos Lucrativos",
        desc: "Da primeira peça à primeira encomenda: um plano prático para divulgar e vender seus chaveirinhos.",
        itens: ["Guia em PDF com plano de ação de 7 dias",
                "Catálogo editável para WhatsApp",
                "Mensagens prontas para clientes",
                "Artes editáveis para Instagram (feed e stories)",
                "Kits e combos, embalagem e produção em lote"],
        preco: "R$ 37,00", de: "",
        link: "https://appdigitalhub.com.br/c/A7904C5C",
        botao: "Quero este material",
        fotos: ["b14", "c01", "p05"] },
      { id: "kit-embalagem", icone: "🎁",
        titulo: "Kit de Embalagem Premium",
        desc: "Deixe seus chaveirinhos com cara de presente: moldes de caixinha e saquinho, cartões de agradecimento e adesivos lacre, tudo editável.",
        itens: ["Caixinha com tampa em 2 tamanhos (P e M)",
                "Saquinho tipo envelope em 2 tamanhos",
                "Cartões de agradecimento, com cuidados da peça no verso",
                "Adesivos lacre redondos",
                "Arquivos editáveis (PPTX) e PDFs prontos para imprimir",
                "4 estilos de cor: Rosa, Lilás, Menta e Cru",
                "Guia passo a passo em PDF"],
        preco: "R$ 17,00", de: "",
        link: "",   // cole aqui o link de checkout deste produto. Vazio = botão "Em breve"
        botao: "Quero este kit",
        capa: "img/loja-kit-embalagem.webp" }
      /* , { id: "novo", icone: "🎁", titulo: "Nome do produto", desc: "Descrição curta.",
             itens: [], preco: "R$ 00,00", link: "https://...", botao: "Comprar", fotos: ["b02"] } */
    ]
  }
};
