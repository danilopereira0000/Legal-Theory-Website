/* ==========================================================================
   CONTEÚDO DO SITE — GRUPO LEGAL THEORY
   ==========================================================================

   Este é o ÚNICO arquivo que precisa ser alterado para atualizar o site.
   Nomes, eventos, palestras, membros e contato ficam todos aqui.

   REGRAS BÁSICAS (valem para o arquivo inteiro):

   1. Todo texto fica entre aspas duplas:        "assim"
   2. Cada linha de informação termina com vírgula:   titulo: "Minha palestra",
   3. Cada item (um evento, uma obra, um membro) fica entre chaves { ... }
      e é separado do item seguinte por vírgula:   { ... },
   4. Se precisar usar aspas DENTRO de um texto, use aspas curvas (“ ”)
      ou aspas simples (' '), nunca aspas duplas retas.
   5. Campo sem informação: deixe vazio, assim:   linkGravacao: "",
   6. Datas no formato ANO-MÊS-DIA:               "2027-03-17"
      Se o dia não for conhecido, use só "2027-03"; se nem o mês, só "2027".

   Para acrescentar um item novo, copie um bloco existente (da chave { até
   a chave seguida de vírgula },), cole logo abaixo e troque os textos.

   Se o site aparecer com uma mensagem de erro depois de uma alteração,
   quase sempre é uma vírgula ou uma aspa faltando no trecho alterado.

   As linhas que começam com “// CONFERIR” marcam dados obtidos em fontes
   públicas da internet que ainda precisam ser confirmados pelo grupo.
   ========================================================================== */

window.CONTEUDO = {

  /* ------------------------------------------------------------------------
     1. INFORMAÇÕES GERAIS DO GRUPO
     ------------------------------------------------------------------------ */
  grupo: {
    nome: "Legal Theory",
    descricao: "Grupo de pesquisa em Filosofia e Teoria Geral do Direito",
    instituicao: "Faculdade de Direito da Universidade de São Paulo",

    // Brasão da instituição, exibido ao lado do nome dela na abertura do site.
    // Para retirá-lo, deixe vazio: logoInstituicao: "",
    logoInstituicao: "imagens/logo-fd-usp.png",

    // Frase de abertura, exibida logo abaixo do nome do grupo.
    apresentacao: "Pesquisa, debate e difusão de conhecimento sobre temas de filosofia e teoria geral do direito.",

    // Texto da seção “Sobre”. Cada parágrafo fica entre aspas, separado por vírgula.
    sobre: [
      "O Legal Theory reúne pesquisadores da Faculdade de Direito da Universidade de São Paulo na área de Filosofia e Teoria Geral do Direito, sob a coordenação do professor Ronaldo Porto Macedo Júnior.",
      "Entre as atividades do grupo, destaca-se o Workshop Permanente de Filosofia do Direito, Política e Moral, o qual compreende uma série de encontros em que pesquisadores convidados, do Brasil e do exterior, debatem temas relevantes da filosofia e da teoria contemporânea do direito.",
      "Este site reúne a agenda de eventos, as gravações disponíveis, as palestras de seu coordenador e os contatos do grupo."
    ],

    // Contato
    email: "legaltheoryfdusp@gmail.com",
    youtube: "https://www.youtube.com/@filosofiaeteoriageraldodir7544",
    youtubeTexto: "Canal de Filosofia e Teoria Geral do Direito da USP",
    endereco: "Largo São Francisco, 95 — Centro, São Paulo (SP)",

    // Com "true" (sem aspas), o site exibe no alto a faixa “Versão de
    // demonstração — conteúdo em revisão pelo grupo”. Com "false", a faixa some.
    rascunho: false
  },

  /* ------------------------------------------------------------------------
     2. EVENTOS
     ------------------------------------------------------------------------
     Eventos do próprio grupo. Os eventos organizados por outros grupos e
     instituições ficam na parte seguinte, “EVENTOS EM PARCERIA”.

     Não é preciso separar eventos futuros de eventos passados: o site faz
     isso sozinho, comparando a data de cada evento com o dia de hoje.
     Depois que o evento acontece, basta preencher “linkGravacao”.

     Campos principais:
       serie          série a que o evento pertence (opcional), por exemplo
                      "8º Workshop Permanente de Filosofia do Direito, Política e Moral"
       edicao         complemento da série (opcional), por exemplo "2ª sessão"
       titulo         título específico do evento ou da palestra
       formato        Palestra, Seminário, Ciclo de palestras, Mesa-redonda...
       data           "AAAA-MM-DD" (ou "AAAA-MM", ou só "AAAA").
                      Se ficar vazio (""), o evento aparece ao final da lista,
                      no grupo “Data a confirmar”.
       dataFim        "AAAA-MM-DD" — só para eventos de mais de um dia
       horario        texto livre, por exemplo "18h" ou "9h às 12h"
       local          sala, auditório ou "On-line"
       participantes  palestrantes e instituições, em texto livre
       descricao      resumo de poucas linhas
       linkInscricao  inscrição ou transmissão ao vivo (aparece antes do evento)
       linkGravacao   vídeo gravado (aparece depois do evento)
       linkInformacoes  página com mais detalhes, se houver
       folheto        folheto de divulgação: nome do arquivo de imagem colocado
                      na pasta “imagens”, por exemplo "imagens/workshop-7.jpg".
                      Para mais de uma imagem, use colchetes:
                        folheto: ["imagens/dia-1.jpg", "imagens/dia-2.jpg"],

     Campos extras (opcionais; use só quando precisar):
       programa       lista das palestras do evento. Em cada palestra, só o
                      título é obrigatório; os demais campos podem ser omitidos:
                        programa: [
                          { titulo: "Primeira palestra", participante: "Fulano (USP)",
                            data: "2027-03-17", horario: "10h", local: "Sala X",
                            linkGravacao: "https://..." },
                          { titulo: "Segunda palestra" }
                        ],
                      Para dividir a lista em blocos (1º dia, 2º dia...), inclua
                      uma linha só com o título do bloco antes das palestras dele:
                          { secao: "1º dia · 17 de março de 2027" },
       programaTitulo texto acima dessa lista (se vazio, aparece “Palestras”)
       gravacoes      quando o evento tem mais de um vídeo, sem palestra definida:
                        gravacoes: [
                          { texto: "Gravação — 1º dia", link: "https://..." },
                          { texto: "Gravação — 2º dia", link: "https://..." }
                        ],
       links          outras páginas sobre o evento (divulgação, notícia...):
                        links: [
                          { texto: "Divulgação no Instagram", link: "https://..." }
                        ],
     ------------------------------------------------------------------------ */
  eventos: [

    {
      serie: "Ciclo de Palestras · Filosofia e Teoria Geral do Direito",
      edicao: "",
      titulo: "Da Certeza em Wittgenstein — Aula 2",
      formato: "Aula",
      data: "2026-12-03",
      dataFim: "",
      horario: "9h30 às 12h30",
      local: "Sala da Congregação — FD-USP",
      participantes: "Plínio Junqueira Smith (Universidade Federal de São Paulo)",
      descricao: "Segunda aula de Plínio Junqueira Smith, professor de Filosofia da Universidade Federal de São Paulo, organizada pelo grupo Legal Theory, com mediação do professor Ronaldo Porto Macedo Júnior.",
      linkInscricao: "",
      linkGravacao: "",
      linkInformacoes: "https://direito.usp.br/data/bb486c39213a-da-certeza-em-wittgenstein",
      links: [
        { texto: "Divulgação no Instagram", link: "https://www.instagram.com/p/DgYmqr3v91R/" }
      ],
      folheto: "imagens/folheto-2026-12-03-smith-aula-2.png"
    },

    // CONFERIR: o folheto da Aula 1 não traz data nem horário. O dia 25 de novembro,
    // das 9h30 às 11h30, veio do anúncio da FD-USP. Quando a gravação for publicada,
    // cole o endereço do vídeo em “linkGravacao”.
    {
      serie: "Ciclo de Palestras · Filosofia e Teoria Geral do Direito",
      edicao: "",
      titulo: "Da Certeza em Wittgenstein — Aula 1",
      formato: "Aula",
      data: "2026-11-25",
      dataFim: "",
      horario: "9h30 às 11h30",
      local: "On-line",
      participantes: "Plínio Junqueira Smith (Universidade Federal de São Paulo)",
      descricao: "Primeira aula de Plínio Junqueira Smith, professor de Filosofia da Universidade Federal de São Paulo, organizada pelo grupo Legal Theory, com mediação do professor Ronaldo Porto Macedo Júnior. O encontro passou a ser on-line, e a gravação será disponibilizada posteriormente.",
      linkInscricao: "",
      linkGravacao: "",
      linkInformacoes: "https://direito.usp.br/data/ca2c00577652-da-certeza-em-wittgenstein",
      links: [
        { texto: "Divulgação no Instagram", link: "https://www.instagram.com/p/DgJNeLwvEUk/" }
      ],
      folheto: "imagens/folheto-2026-11-25-smith-aula-1.png"
    },

    {
      serie: "Ciclo de Palestras · Filosofia e Teoria Geral do Direito",
      edicao: "",
      titulo: "Tensões entre Constitucionalismo e Democracia",
      formato: "Palestra",
      data: "2026-11-24",
      dataFim: "",
      horario: "10h30",
      local: "Auditório Goffredo Silva Telles — Prédio Histórico da FD-USP",
      participantes: "Roberto Gargarella (Universidad de Buenos Aires)",
      descricao: "Palestra de Roberto Gargarella, professor titular de Direito Constitucional da Universidad de Buenos Aires, organizada pelo Workshop Permanente de Filosofia do Direito, Política e Moral, com mediação do professor Ronaldo Porto Macedo Júnior.",
      linkInscricao: "",
      linkGravacao: "https://www.youtube.com/watch?v=XNEy82Fng1U",
      linkInformacoes: "https://direito.usp.br/data/d915cb201727-tensoes-entre-constitucionalismo-e-democracia",
      folheto: "imagens/folheto-2026-11-24-gargarella.jpg"
    },

    {
      serie: "Ciclo de Palestras · Filosofia e Teoria Geral do Direito",
      edicao: "",
      titulo: "Seguir Regras em Wittgenstein",
      formato: "Palestra",
      data: "2026-11-18",
      dataFim: "",
      horario: "9h30 às 12h30",
      local: "Sala da Congregação — FD-USP",
      participantes: "João Vergílio Cuter (FFLCH-USP)",
      descricao: "Palestra de João Vergílio Cuter, professor da Faculdade de Filosofia, Letras e Ciências Humanas da USP, organizada pelo grupo Legal Theory, com mediação do professor Ronaldo Porto Macedo Júnior.",
      linkInscricao: "",
      linkGravacao: "",
      linkInformacoes: "https://direito.usp.br/data/63ac04e3e454-seguir-regras-em-wittgenstein",
      links: [
        { texto: "Divulgação no Instagram", link: "https://www.instagram.com/p/Df3KmsKvCnd/" }
      ],
      folheto: "imagens/folheto-2026-11-18-cuter.png"
    },

    {
      serie: "Ciclo de Palestras · Filosofia e Teoria Geral do Direito",
      edicao: "",
      titulo: "The nature of law",
      formato: "Palestra",
      data: "2025-08-28",
      dataFim: "",
      horario: "9h",
      local: "Sala João Monteiro — Prédio Histórico da FD-USP",
      participantes: "Stephan Kirste (Universität Salzburg)",
      descricao: "Palestra de Stephan Kirste, professor de Filosofia do Direito e Filosofia Social da Universität Salzburg (Áustria), organizada pelo Workshop Permanente de Filosofia do Direito, Política e Moral, com mediação do professor Ronaldo Porto Macedo Júnior.",
      linkInscricao: "",
      linkGravacao: "https://www.youtube.com/watch?v=w2ZheGfoV4o",
      linkInformacoes: "https://direito.usp.br/data/bf0f1029bb41-the-nature-of-law",
      folheto: "imagens/folheto-2025-08-28-kirste.jpg"
    },

    {
      // CONFERIR: falta identificar a que parte do seminário corresponde cada um dos três vídeos.
      serie: "",
      edicao: "",
      titulo: "Seminário Interinstitucional “Um Diálogo entre Brasil e Alemanha sobre temas relevantes do direito contemporâneo”",
      formato: "Seminário",
      data: "2025-08-20",
      dataFim: "2025-08-21",
      horario: "",
      local: "Faculdade de Direito da USP",
      participantes: "Colóquio com palestras de docentes da FD-USP e da Universität Münster",
      descricao: "Dois dias de palestras sobre temas relevantes do direito contemporâneo, sob a coordenação do professor Ronaldo Porto Macedo Júnior.",
      programaTitulo: "Programação",
      programa: [
        { secao: "1º dia · 20 de agosto de 2025 · Auditório Rubino de Oliveira (Prédio Histórico)" },
        { titulo: "The political function of constitutional jurisprudence in Germany", participante: "Oliver Lepsius (Universität Münster)" },
        { titulo: "What Wittgenstein has to offer to legal theory?", participante: "Ronaldo Porto Macedo Júnior (USP)" },
        { titulo: "Codification, politics and legal science: historical observations at the 125th anniversary of the German Civil Code", participante: "Nils Jansen (Universität Münster)" },
        { titulo: "Compulsory licensing of patents for the common good: new developments in EU and German law", participante: "Gerald Mäsch (Universität Münster)" },
        { titulo: "Law and underdevelopment: beyond the sociological approach", participante: "Luis Massonetto (USP)" },
        { titulo: "The duty of States to implement climate policies", participante: "Ana Nusdeo (USP)" },
        { titulo: "Competition law and environmental protection", participante: "Alberto Amaral (USP)" },
        { secao: "2º dia · 21 de agosto de 2025 · Auditório Arcadas (Prédio Dalmo de Abreu Dallari)" },
        { titulo: "Democratic backsliding and out-put legitimacy", participante: "Michaela Hailbronner (Universität Münster)" },
        { titulo: "Equality beyond socioeconomic rights", participante: "Virgílio Afonso da Silva (USP)" },
        { titulo: "Political fragmentation in the European Parliament", participante: "Niels Petersen (Universität Münster)" },
        { titulo: "The common law world: a global guide", participante: "James Fowkes (Universität Münster)" },
        { titulo: "Defending democracy and criminal law", participante: "Helena Regina Lobo da Costa (USP)" },
        { titulo: "Studies on group-focused enmity and prejudice within the German police force", participante: "Stephanie Kemme (Universität Münster)" },
        { titulo: "Paradoxes in intellectual property", participante: "Juliana Krueger Pela (USP)" }
      ],
      linkInscricao: "",
      linkGravacao: "",
      gravacoes: [
        { texto: "Gravação — parte 1", link: "https://www.youtube.com/watch?v=uArnR_Er8wI" },
        { texto: "Gravação — parte 2", link: "https://www.youtube.com/watch?v=PuSoiaHOwe4" },
        { texto: "Gravação — parte 3", link: "https://www.youtube.com/watch?v=0390f9f4kzU" }
      ],
      linkInformacoes: "https://direito.usp.br/data/4d7e667621a7-um-dialogo-entre-brasil-e-alemanha-",
      links: [
        { texto: "Notícia da Universität Münster", link: "https://www.uni-muenster.de/Brasilienzentrum/pt/aktuelles/news/2025/2025LawWorkshop.html" }
      ],
      folheto: ["imagens/folheto-2025-08-20-seminario-dia-1.jpg", "imagens/folheto-2025-08-21-seminario-dia-2.jpg"]
    },

    {
      // CONFERIR: falta identificar a que palestra corresponde cada um dos dois vídeos.
      serie: "7º Workshop Permanente de Filosofia do Direito, Política e Moral",
      edicao: "",
      titulo: "Constructive interpretation, democracy and the protestant attitude",
      formato: "Workshop",
      data: "2025-04-10",
      dataFim: "",
      horario: "9h",
      local: "Auditório Ruy Barbosa Nogueira — FD-USP",
      participantes: "Imer Flores (Universidad Nacional Autónoma de México) e Mary Beloff (Universidad de Buenos Aires)",
      descricao: "Sétima edição do Workshop Permanente, com palestras dos professores convidados Imer Flores e Mary Beloff.",
      linkInscricao: "",
      linkGravacao: "",
      gravacoes: [
        { texto: "Gravação — parte 1", link: "https://www.youtube.com/watch?v=acmSjhpzkws" },
        { texto: "Gravação — parte 2", link: "https://www.youtube.com/watch?v=srTb0bjZITc" }
      ],
      linkInformacoes: "https://direito.usp.br/data/89fe27628df9-workshop-permanente-de-filosofia-do-direito-politica-e-moral",
      links: [
        { texto: "Divulgação no Instagram", link: "https://www.instagram.com/p/DIPImF5Pkk1/" }
      ],
      folheto: "imagens/folheto-2025-04-10-workshop-7.png"
    },

    {
      serie: "6º Workshop Permanente de Filosofia do Direito, Política e Moral",
      edicao: "",
      titulo: "Palestras de José Manuel Aroso Linhares e Ana Margarida Simões Gaudêncio",
      formato: "Workshop",
      data: "2025-03-25",
      dataFim: "",
      horario: "10h às 13h",
      local: "Auditório Ruy Barbosa Nogueira — FD-USP",
      participantes: "Professores convidados da Faculdade de Direito da Universidade de Coimbra",
      descricao: "Sexta edição do Workshop Permanente, com uma palestra de cada convidado.",
      programa: [
        { titulo: "De que “mapa” precisa o pensamento jurídico contemporâneo? Explorando “velhas” e “novas” grelhas", participante: "José Manuel Aroso Linhares", linkGravacao: "" },
        { titulo: "Modelos de realização judicial do direito: para além do tríptico aplicação/decisão/juízo", participante: "Ana Margarida Simões Gaudêncio", linkGravacao: "" }
      ],
      linkInscricao: "",
      linkGravacao: "https://www.youtube.com/watch?v=mpybVOb4Kgk",
      linkInformacoes: "",
      links: [
        { texto: "Divulgação no Instagram", link: "https://www.instagram.com/p/DHwJvTxgwOe/" }
      ],
      folheto: "imagens/folheto-2025-03-25-workshop-6.jpg"
    },

    {
      serie: "5º Workshop Permanente de Filosofia do Direito, Política e Moral",
      edicao: "",
      titulo: "Why Dworkin Was Wrong About Almost Everything",
      formato: "Palestra",
      data: "2025-02-20",
      dataFim: "",
      horario: "10h às 12h",
      local: "Auditório Rubino de Oliveira — Prédio Histórico da FD-USP",
      participantes: "Brian Leiter (University of Chicago)",
      descricao: "Quinta edição do Workshop Permanente, com palestra de Brian Leiter, professor da University of Chicago.",
      linkInscricao: "",
      linkGravacao: "https://www.youtube.com/watch?v=JIfDDTnQP-Q",
      linkInformacoes: "",
      links: [
        { texto: "Divulgação no Facebook", link: "https://www.facebook.com/fdireitousp/posts/o-audit%C3%B3rio-rubino-de-oliveira-da-faculdade-de-direito-da-usp-abriga-dia-20-de-f/1155417519920340/" }
      ],
      folheto: "imagens/folheto-2025-02-20-workshop-5.jpg"
    },

    {
      // CONFERIR: o folder traz “Workshop Permanente em Filosofia do Direito, Política e Ética”,
      // sem número de edição; foi usado o nome padronizado do workshop.
      serie: "Workshop Permanente de Filosofia do Direito, Política e Moral",
      edicao: "",
      titulo: "Human Knowledge and Human Rights: The Political Epistemology of Justice and Dignity",
      formato: "Palestra",
      data: "2024-05-15",
      dataFim: "",
      horario: "11h",
      local: "Sala da Congregação — 1º andar do Prédio Histórico da FD-USP",
      participantes: "Matthias Mahlmann (Universität Zürich)",
      descricao: "Palestra de Matthias Mahlmann, professor da Universität Zürich (Suíça). Realização da Faculdade de Direito da USP, do Grupo Interinstitucional de Filosofia e Teoria do Direito e da Associação Brasileira de Filosofia do Direito e Sociologia do Direito (ABRAFI).",
      linkInscricao: "",
      linkGravacao: "https://www.youtube.com/watch?v=rdH-HYwDlh0",
      linkInformacoes: "",
      links: [
        { texto: "Divulgação no Facebook", link: "https://www.facebook.com/fdireitousp/photos/a-sala-da-congrega%C3%A7%C3%A3o-da-faculdade-de-direito-da-usp-recebe-dia-15-de-maio-a-par/944491821012912/" }
      ],
      folheto: "imagens/folheto-2024-05-15-mahlmann.png"
    },

    {
      serie: "4º Workshop Permanente de Filosofia do Direito, Política e Moral",
      edicao: "",
      titulo: "Ciclo de palestras com Andrei Marmor",
      formato: "Ciclo de palestras",
      data: "2023-11-21",
      dataFim: "2023-11-28",
      horario: "",
      local: "Auditório Ruy Barbosa — FD-USP",
      participantes: "Andrei Marmor (Cornell University)",
      descricao: "Quarta edição do Workshop Permanente: ciclo de quatro palestras de Andrei Marmor, professor da Cornell University.",
      programa: [
        { titulo: "Law as Artifact and the Limits of Error", data: "2023-11-21", horario: "10h às 12h", linkGravacao: "https://www.youtube.com/watch?v=CrTyFSrmZjc" },
        { titulo: "Constitutive Conventions", data: "2023-11-23", horario: "11h às 13h", linkGravacao: "https://www.youtube.com/watch?v=GmygjZXFOlQ" },
        { titulo: "Authority, Legitimacy & Accountability", data: "2023-11-24", horario: "11h às 13h", linkGravacao: "https://www.youtube.com/watch?v=LfzXcZrPOOI" },
        { titulo: "Rationalizing Practices: Metaphysical v. Hermeneutical Theories of Law", data: "2023-11-28", horario: "10h às 12h", linkGravacao: "https://www.youtube.com/watch?v=Ed8EynKE2vA" }
      ],
      linkInscricao: "",
      linkGravacao: "",
      linkInformacoes: "https://direito.usp.br/data/e1a3d7b45702-filosofia-do-direito-politica-e-etica",
      folheto: "imagens/folheto-2023-11-21-workshop-4.jpg"
    },

    {
      serie: "3º Workshop Permanente de Filosofia do Direito, Política e Moral",
      edicao: "",
      titulo: "Ciclo de palestras com David Dyzenhaus",
      formato: "Ciclo de palestras",
      data: "2023-11-06",
      dataFim: "2023-11-10",
      horario: "",
      local: "Auditório Ruy Barbosa e Sala da Congregação — FD-USP",
      participantes: "David Dyzenhaus (University of Toronto)",
      descricao: "Terceira edição do Workshop Permanente: ciclo de três palestras de David Dyzenhaus, professor da University of Toronto.",
      programa: [
        { titulo: "The Long Arc of Legality", data: "2023-11-06", horario: "10h às 12h", local: "Auditório Ruy Barbosa", participante: "Debatedor: Thomas Bustamante (UFMG)", linkGravacao: "https://www.youtube.com/watch?v=6JxezX3lLkQ" },
        { titulo: "Positivism and Totalitarianism", data: "2023-11-08", horario: "10h às 12h", local: "Auditório Ruy Barbosa", linkGravacao: "https://www.youtube.com/watch?v=1T0MdL3ENnk" },
        { titulo: "The Rule of Law in Times of Exception", data: "2023-11-10", horario: "11h às 13h", local: "Sala da Congregação", linkGravacao: "https://www.youtube.com/watch?v=-bbEnnzBhsA" }
      ],
      linkInscricao: "",
      linkGravacao: "",
      linkInformacoes: "",
      folheto: "imagens/folheto-2023-11-06-workshop-3.png"
    },

    {
      // CONFERIR: o folder traz “Workshop Permanente em Filosofia do Direito, Política e Ética”,
      // sem número de edição; foi usado o nome padronizado do workshop.
      serie: "Workshop Permanente de Filosofia do Direito, Política e Moral",
      edicao: "",
      titulo: "Os limites de explicações kantianas da responsabilidade civil",
      formato: "Palestra",
      data: "2023-08-30",
      dataFim: "",
      horario: "10h",
      local: "Sala da Congregação — 1º andar do Prédio Histórico da FD-USP",
      participantes: "Claudio Michelon (University of Edinburgh)",
      descricao: "Palestra de Claudio Michelon, professor da University of Edinburgh (Escócia). Realização da Faculdade de Direito da USP, do Grupo Interinstitucional de Filosofia e Teoria do Direito e da Associação Brasileira de Filosofia do Direito e Sociologia do Direito (ABRAFI).",
      linkInscricao: "",
      linkGravacao: "",
      linkInformacoes: "",
      folheto: "imagens/folheto-2023-08-30-michelon.jpg"
    }

  ],

  /* ------------------------------------------------------------------------
     3. EVENTOS EM PARCERIA
     ------------------------------------------------------------------------
     Eventos realizados em parceria com outros grupos e instituições, e
     indicações de eventos de parceiros. Aparecem na seção “Parcerias”.

     Funciona como a lista de eventos acima, com os mesmos campos: o evento
     com data futura aparece em “Próximos eventos de parceiros”; depois da
     data, passa sozinho para “Eventos realizados em parceria”.

     Campo próprio desta lista:
       organizacao    grupo ou instituição que organiza o evento; aparece no
                      site como “Organização: ...”

     Para indicar um próximo evento de um parceiro, copie um bloco abaixo,
     cole no início da lista e troque os textos (título, data, local...).
     ------------------------------------------------------------------------ */
  parcerias: [

    // Ciclo com várias sessões: enquanto ele estiver em andamento, o site destaca
    // a data da próxima sessão e marca as sessões já realizadas. Uma sessão com
    // data só de mês ("2026-12") aparece como “data a definir”.
    // Os horários são os do folder, no fuso da Itália (CET/CEST).
    {
      serie: "Ciclo de palestras",
      edicao: "Programação 2026/2027",
      titulo: "Messina–São Paulo Rule of Law Forum",
      formato: "Ciclo de palestras",
      data: "2026-10-02",
      dataFim: "2027-05-17",
      horario: "",
      local: "Participação on-line (Google Meet)",
      participantes: "",
      organizacao: "Stefano Bertea (Università degli Studi di Messina, Itália) e Gilberto Morbach (Universidade de São Paulo, Brasil)",
      descricao: "Ciclo de palestras sobre o Estado de Direito (rule of law), realizado em parceria entre o Dipartimento di Giurisprudenza “Salvatore Pugliatti”, da Università degli Studi di Messina, e a Faculdade de Direito da USP. Para acompanhar as sessões on-line, peça o link do Google Meet por e-mail aos organizadores: gilbertomorbach@gmail.com e stefano.bertea@unime.it. Os horários seguem o fuso da Itália (CET/CEST).",
      linkInscricao: "",
      linkGravacao: "",
      linkInformacoes: "",
      programaTitulo: "Sessões",
      programa: [
        { titulo: "On the Possibility of Socratic Autonomy", data: "2026-10-02", horario: "15h30 às 17h (CEST)", participante: "Verónica Rodríguez-Blanco (University of Surrey)" },
        { titulo: "The War Against Law: What is Wrong with Common Good Constitutionalism", data: "2026-10-27", horario: "17h às 18h30 (CEST)", participante: "David Dyzenhaus (University of Toronto)" },
        { titulo: "A House Built on Sand: A Thomist Critique of Common Good Constitutionalism", data: "2026-11-23", horario: "15h30 às 17h (CET)", participante: "Joshua Jowitt (University of Newcastle); debatedores: Cristina Alessi (Università degli Studi di Messina e Università Roma Tre) e Martin Petiz (Universidade de São Paulo)" },
        { titulo: "The Rule of (Criminal) Law in a Time of Upheaval", data: "2026-12", horario: "15h30 às 17h (CET)", participante: "Nicola Lacey (LSE) e Valeria Ruiz Perez (University of Nottingham)" },
        { titulo: "The Many Kinds of Concepts of the Rule of Law", data: "2027-01-27", horario: "15h30 às 17h (CET)", participante: "Ronaldo Porto Macedo Júnior (Universidade de São Paulo)" },
        { titulo: "The Rule of Law: Lost in Translation?", data: "2027-02-11", horario: "15h30 às 17h (CET)", participante: "Bert van Roermund (Tilburg University)" },
        { titulo: "Law Subjects, Notice and the Rule of Law", data: "2027-02-26", horario: "16h30 às 18h (CET)", participante: "Barbara Levenbook (University of North Carolina)" },
        { titulo: "Tempering Power – Beyond the Rule of Law", data: "2027-04", horario: "15h30 às 17h (CEST)", participante: "Martin Krygier (University of New South Wales)" },
        { titulo: "The Rule of Law, Fundamental Rights, and Judicial Review", data: "2027-05-17", horario: "15h30 às 17h (CEST)", participante: "Trevor Allan (University of Cambridge)" }
      ],
      folheto: "imagens/folheto-2026-10-02-rule-of-law-forum.jpg"
    },

    {
      serie: "Ciclo de Palestras · Direito & Justiça",
      edicao: "",
      titulo: "Background on “the problem of the good” and the creation of social institutions",
      formato: "Palestra",
      data: "2025-04-09",
      dataFim: "",
      horario: "10h",
      local: "Auditório Ruy Barbosa Nogueira — FD-USP",
      participantes: "Verónica Rodríguez-Blanco (University of Surrey)",
      organizacao: "Núcleo Direito & Justiça (prof. José Reinaldo de Lima Lopes)",
      descricao: "Palestra de Verónica Rodríguez-Blanco, professora da University of Surrey (Inglaterra), no ciclo de palestras Direito & Justiça, realizado nos dias 7, 9 e 11 de abril de 2025 sob a coordenação do professor José Reinaldo de Lima Lopes.",
      linkInscricao: "",
      linkGravacao: "https://www.youtube.com/watch?v=cWPW3l4a4Fs",
      linkInformacoes: "",
      folheto: "imagens/folheto-2025-04-09-rodriguez-blanco.png"
    },

    {
      serie: "Núcleo Direito & Justiça",
      edicao: "",
      titulo: "Problems about Truth in Law",
      formato: "Palestra",
      data: "2024-08-23",
      dataFim: "",
      horario: "",
      local: "Auditório Ruy Barbosa Nogueira — FD-USP",
      participantes: "Brian Bix (University of Minnesota)",
      organizacao: "Núcleo Direito & Justiça (prof. José Reinaldo de Lima Lopes)",
      descricao: "Palestra mediada pelo professor Ronaldo Porto Macedo Júnior com o professor Brian Bix, da University of Minnesota, no interior do ciclo de palestras promovido pelo Núcleo Direito & Justiça, vinculado ao Departamento de Filosofia e Teoria Geral do Direito da FD-USP.",
      linkInscricao: "",
      linkGravacao: "https://www.youtube.com/watch?v=xhgyOxM4E0A",
      linkInformacoes: "",
      links: [
        { texto: "Divulgação no Facebook", link: "https://www.facebook.com/fdireitousp/posts/o-n%C3%BAcleo-direito-justi%C3%A7a-vinculado-ao-departamento-de-filosofia-e-teoria-geral-d/1018064803655613/" }
      ],
      folheto: "imagens/folheto-2024-08-23-bix.jpg"
    },

    {
      serie: "",
      edicao: "",
      titulo: "Seminário Direito e Sociedade, em homenagem ao professor José Eduardo Faria",
      formato: "Seminário",
      data: "2023-12-07",
      dataFim: "2023-12-08",
      horario: "14h às 20h",
      local: "Auditório Rubino de Oliveira — 1º andar do Prédio Histórico da FD-USP",
      participantes: "Professor homenageado: José Eduardo Faria",
      organizacao: "Departamento de Filosofia e Teoria Geral do Direito da FD-USP",
      descricao: "Seminário em homenagem a José Eduardo Faria, professor titular e ex-chefe do Departamento de Filosofia e Teoria Geral do Direito da Faculdade de Direito da USP, onde leciona desde a década de 1980 e coordenou por três décadas o PET/CAPES Sociologia Jurídica. Realização do Departamento de Filosofia e Teoria Geral do Direito da FD-USP.",
      programaTitulo: "Mesas",
      programa: [
        { titulo: "Ensino jurídico", data: "2023-12-07", horario: "14h", participante: "Celso Campilongo, Loiane Prado Verbicaro, Luciana Reis e Ronaldo Porto Macedo Júnior" },
        { titulo: "Sociologia jurídica", data: "2023-12-07", horario: "16h", participante: "Bianca Tavolari, Denise Cristina Vitale Ramos Mendes, Orlando Villas Bôas Filho e Rafael Mafei Rabelo Queiroz" },
        { titulo: "Sociologia jurídica", data: "2023-12-07", horario: "18h", participante: "Joaquim Falcão" },
        { titulo: "Direito e economia", data: "2023-12-08", horario: "14h", participante: "Diogo Rosenthal Coutinho, Jean Paul Cabral Veiga da Rocha e Rafael Diniz Pucci" },
        { titulo: "Globalização e direito", data: "2023-12-08", horario: "16h", participante: "Alberto do Amaral Júnior, Antonio Maués, Ester Gammardella Rizzi e Lucas Fucci Amato" },
        { titulo: "Mesa de encerramento", data: "2023-12-08", horario: "18h", participante: "José Eduardo Faria" }
      ],
      linkInscricao: "",
      linkGravacao: "",
      linkInformacoes: "https://direito.usp.br/noticia/6b74e7a83429-faculdade-homenageia-professor-jose-eduardo-faria-uma-historia-dedicada-a-arte-de-ensinar",
      folheto: ["imagens/folheto-2023-12-07-seminario-direito-e-sociedade-1.jpg", "imagens/folheto-2023-12-07-seminario-direito-e-sociedade-2.jpg"]
    },

    {
      serie: "",
      edicao: "",
      titulo: "Seminário de Teoria do Direito e Filosofia Política: o legado de Joseph Raz",
      formato: "Seminário",
      data: "2022-11-07",
      dataFim: "2022-11-08",
      horario: "",
      local: "Sala dos Estudantes — térreo do Prédio Histórico da FD-USP",
      participantes: "Keynote speaker: Kimberley Brownlee (University of British Columbia)",
      organizacao: "Grupo de Pesquisa Pura Teoria do Direito e Grupo Interinstitucional de Filosofia e Teoria do Direito (GIFTED)",
      descricao: "Seminário dedicado ao legado de Joseph Raz (1939–2022) para a teoria do direito e a filosofia política, com mesa de abertura em 7 de novembro, às 14h, e dez palestras distribuídas em cinco painéis. Realização da Faculdade de Direito da USP, do Grupo Interinstitucional de Filosofia e Teoria do Direito e do Grupo de Pesquisa Pura Teoria do Direito, com coordenação acadêmica dos professores Ronaldo Porto Macedo Júnior e José Reinaldo de Lima Lopes.",
      programaTitulo: "Programação",
      programa: [
        { secao: "Segunda-feira, 7 de novembro · Painel 1 · 14h30" },
        { titulo: "Raz incompreendido: uma teoria de autoridade fraca do direito", participante: "Rubens Glezer (FGV-SP)" },
        { titulo: "Atividade e razões no pensamento de Joseph Raz", participante: "Daniel Murata (doutor pela University of Surrey)" },
        { titulo: "Raz: filósofo da ação", participante: "José Reinaldo de Lima Lopes (USP)" },
        { secao: "Segunda-feira, 7 de novembro · Painel 2 · 17h" },
        { titulo: "O conceito de interpretação", participante: "Horácio Neiva (doutorando — USP)" },
        { titulo: "Levando a autoridade do direito a sério: a legalidade é uma forma de agência", participante: "Luciana Reis (UFU)" },
        { secao: "Terça-feira, 8 de novembro · Painel 3 · 10h (virtual) · Keynote speaker" },
        { titulo: "The Razian’s Elephant in the Room: When Do Interests Give Rise to Rights?", participante: "Kimberley Brownlee (University of British Columbia)" },
        { secao: "Terça-feira, 8 de novembro · Painel 4 · 14h30" },
        { titulo: "Pensando a metodologia positivista: a influência de Joseph Raz na metateoria do direito", participante: "Filipe Rodrigues (UFRJ)" },
        { titulo: "Autoridade, razões excludentes e coordenação", participante: "Andrea Faggion (UEL)" },
        { secao: "Terça-feira, 8 de novembro · Painel 5 · 16h30" },
        { titulo: "Aspectos do debate Dworkin-Raz", participante: "Ronaldo Porto Macedo Júnior (USP)" },
        { titulo: "O que Raz respondeu (ou poderia ter respondido) às críticas dos positivistas inclusivos", participante: "André Coelho (UFRJ)" }
      ],
      linkInscricao: "",
      linkGravacao: "",
      linkInformacoes: "https://doity.com.br/legadoraz",
      folheto: "imagens/folheto-2022-11-07-seminario-raz.jpg"
    },

    {
      serie: "",
      edicao: "",
      titulo: "Seminário de Filosofia do Direito",
      formato: "Seminário",
      data: "2022-10-25",
      dataFim: "",
      horario: "9h",
      local: "Auditório Arcadas — 4º andar do Prédio Anexo da FD-USP",
      participantes: "Thomas Vesting e Ricardo Campos (Goethe-Universität Frankfurt am Main)",
      organizacao: "Grupo Interinstitucional de Filosofia e Teoria do Direito (GIFTED)",
      descricao: "Seminário com duas palestras e o lançamento das obras “Gentleman, Gestor, Homo Digitalis” e “Teoria do Estado”, de Thomas Vesting, e “Metamorfoses do Direito Global”, de Ricardo Campos. Realização da Faculdade de Direito da USP, do Grupo Interinstitucional de Filosofia e Teoria do Direito e da Associação Brasileira de Filosofia do Direito e Sociologia do Direito (ABRAFI).",
      programa: [
        { titulo: "A transformação da subjetividade pelos novos meios digitais", participante: "Thomas Vesting · palestra em inglês" },
        { titulo: "A relação entre tempo, direito e tecnologia", participante: "Ricardo Campos" }
      ],
      linkInscricao: "",
      linkGravacao: "",
      linkInformacoes: "",
      folheto: "imagens/folheto-2022-10-25-seminario-filosofia-do-direito.jpg"
    },

    {
      serie: "",
      edicao: "",
      titulo: "Why Sustain What We Do Not Value? Why Value What We Are Not Moved to Sustain?",
      formato: "Palestra",
      data: "2018-08-09",
      dataFim: "",
      horario: "10h",
      local: "Auditório Ruy Barbosa Nogueira — FD-USP",
      participantes: "Heidi M. Hurd (University of Illinois)",
      organizacao: "Grupo Interinstitucional de Filosofia e Teoria do Direito (GIFTED)",
      descricao: "Palestra de Heidi M. Hurd, professora de Direito e de Filosofia da University of Illinois e codiretora do Illinois Program in Law and Philosophy.",
      linkInscricao: "",
      linkGravacao: "",
      gravacoes: [
        { texto: "Parte 1", link: "https://www.youtube.com/watch?v=4Nnm2qMd15k" },
        { texto: "Parte 2", link: "https://www.youtube.com/watch?v=4wP-XY1iLRY" },
        { texto: "Parte 3", link: "https://www.youtube.com/watch?v=cMW0ME7EGBo" }
      ],
      linkInformacoes: "",
      folheto: "imagens/folheto-2018-08-09-hurd.jpg"
    },

    {
      serie: "",
      edicao: "",
      titulo: "Interpretivist Jurisprudence",
      formato: "Palestra",
      data: "2018-08-07",
      dataFim: "",
      horario: "10h",
      local: "Auditório Ruy Barbosa Nogueira — FD-USP",
      participantes: "Michael Moore (University of Illinois)",
      organizacao: "Grupo Interinstitucional de Filosofia e Teoria do Direito (GIFTED)",
      descricao: "Palestra de Michael Moore, professor da University of Illinois e codiretor do Illinois Program in Law and Philosophy.",
      linkInscricao: "",
      linkGravacao: "",
      gravacoes: [
        { texto: "Parte 1", link: "https://www.youtube.com/watch?v=EyGCk3FqmU0" },
        { texto: "Parte 2", link: "https://www.youtube.com/watch?v=Cqu00cfvaaw" },
        { texto: "Parte 3", link: "https://www.youtube.com/watch?v=pOL6SgNZZII" }
      ],
      linkInformacoes: "",
      folheto: "imagens/folheto-2018-08-07-moore.jpg"
    },

    {
      serie: "",
      edicao: "",
      titulo: "Seminário de Teoria do Direito Contemporânea",
      formato: "Seminário",
      data: "2017-09-02",
      dataFim: "2017-09-05",
      horario: "",
      local: "",
      participantes: "",
      organizacao: "Grupo Interinstitucional de Filosofia e Teoria do Direito (GIFTED)",
      descricao: "",
      linkInscricao: "",
      linkGravacao: "",
      gravacoes: [
        { texto: "Parte 1", link: "https://www.youtube.com/watch?v=lCQbqOR0P4Q" },
        { texto: "Parte 2", link: "https://www.youtube.com/watch?v=8BDSNiUtjKY" },
        { texto: "Parte 3", link: "https://www.youtube.com/watch?v=ZeQdglHzozM" },
        { texto: "Parte 4", link: "https://www.youtube.com/watch?v=EnOmuGt81DA" },
        { texto: "Parte 5", link: "https://www.youtube.com/watch?v=HCy0v5UAeQQ" },
        { texto: "Parte 6", link: "https://www.youtube.com/watch?v=2jk1S5LSydo" },
        { texto: "Parte 7", link: "https://www.youtube.com/watch?v=eAvlLDe8IjY" },
        { texto: "Parte 8", link: "https://www.youtube.com/watch?v=GDlNoXdKJTM" },
        { texto: "Parte 9", link: "https://www.youtube.com/watch?v=kO5ou-sCg3M" },
        { texto: "Parte 10", link: "https://www.youtube.com/watch?v=Lm_R7uFchos" }
      ],
      linkInformacoes: "",
      folheto: ""
    }

  ],

  /* ------------------------------------------------------------------------
     4. PUBLICAÇÕES (seção desativada)
     ------------------------------------------------------------------------
     A seção de publicações foi retirada do site a pedido do grupo. Enquanto
     a lista abaixo estiver vazia, a seção e o item do menu não aparecem.

     A lista montada anteriormente (109 obras) foi entregue ao grupo em um
     arquivo à parte, “publicacoes-guardadas.txt”. Para reativar a seção,
     copie os blocos desse arquivo para dentro dos colchetes abaixo.
     ------------------------------------------------------------------------ */
  publicacoes: [],

  /* ------------------------------------------------------------------------
     5. PALESTRAS
     ------------------------------------------------------------------------
     Palestras, aulas, conferências e entrevistas do professor Ronaldo Porto
     Macedo Júnior, e encontros organizados e mediados por ele, com o registro
     em vídeo quando houver.

     Campos:
       titulo       título da palestra ou do vídeo
       palestrante  deixe vazio ("") quando for só o professor Ronaldo; preencha
                    quando houver outras pessoas ("Com Fulano e Beltrana") ou
                    quando o papel dele for outro ("Organização e mediação: ...")
       data         "AAAA-MM-DD", "AAAA-MM" ou só "AAAA". O site mostra o ano
                    e, quando o dia é informado, também a data completa.
       dataFim      último dia, para um ciclo com vários encontros (opcional)
       evento       evento, curso ou programa em que a palestra ocorreu
       descricao    uma linha sobre o conteúdo (opcional)
       link         endereço do vídeo no YouTube (opcional; sem ele, o botão
                    “Assistir” não aparece)
       linkInformacoes  página com mais informações, como uma notícia no site
                    da FD-USP (opcional); vira um botão ao lado de “Assistir”
       links        outras páginas, cada uma com o texto do seu botão (opcional):
                    [{ texto: "Ouvir no Spotify", link: "https://..." }, ...]
       videos       para vários vídeos na mesma entrada, no lugar de “link”:
                    [{ rotulo: "16 de outubro", link: "https://..." }, ...]
       programa     para um evento com mais de uma participação, cada uma com
                    título e vídeo próprios (como na X Jornada da ABRAFI e
                    no Podcast Educação Jurídica); “data” é opcional:
                    [{ titulo: "...", data: "AAAA-MM-DD", linkGravacao: "https://..." }, ...]
                    “programaTitulo” é o rótulo que aparece acima dessa lista;
                    “participante”, em cada item, é uma linha menor sob o
                    título (opcional).
       folheto      imagem do folder, colocada na pasta “imagens” (opcional);
                    para mais de uma imagem: ["imagens/a.jpg", "imagens/b.jpg"]
       folhetoLegenda  legenda da imagem, quando ela não for um folder, por
                    exemplo "Capa do episódio" (opcional)

     Todas as datas desta seção foram informadas pelo grupo.
     ------------------------------------------------------------------------ */
  palestras: [

    // Ciclo de encontros sobre Inteligência Artificial e Ensino Jurídico (Comissão de
    // Direito e Inteligência Artificial da FD-USP): uma entrada por encontro. Nesses
    // encontros o professor Ronaldo é o organizador e o mediador; as palestras são
    // dos convidados.
    {
      // O folder traz “Gravado em 4 de novembro de 2026”; a data correta, informada pelo grupo e pela notícia da FD-USP, é 11 de novembro.
      titulo: "Encontro sobre Inteligência Artificial e Ensino Jurídico com Marina Feferbaum, Guilherme Klafke e Enya Costa",
      palestrante: "Organização e mediação: Ronaldo Porto Macedo Júnior",
      data: "2026-11-11",
      evento: "Ciclo de encontros sobre Inteligência Artificial e Ensino Jurídico",
      descricao: "Marina Feferbaum, Guilherme Klafke e Enya Costa, da FGV Direito SP, tratam da experiência de outras instituições de ensino jurídico no uso da inteligência artificial.",
      link: "https://www.youtube.com/watch?v=qpt4fAjkdMI",
      linkInformacoes: "https://direito.usp.br/noticia/9bdff68234bb-a-experiencia-de-outras-academias-de-ensino-juridico-no-uso-da-ia",
      folheto: "imagens/folheto-2026-11-11-ia-fgv.jpg"
    },

    {
      titulo: "Encontro sobre Inteligência Artificial e Ensino Jurídico com Rafael Zanatta",
      palestrante: "Organização e mediação: Ronaldo Porto Macedo Júnior",
      data: "2026-11-04",
      evento: "Ciclo de encontros sobre Inteligência Artificial e Ensino Jurídico",
      descricao: "Rafael Zanatta, do Data Privacy Brasil e pesquisador de pós-doutorado na FD-USP, trata do uso adequado da inteligência artificial no ensino e na aprendizagem do direito.",
      link: "https://www.youtube.com/watch?v=hM0aAzGWcg8",
      linkInformacoes: "https://direito.usp.br/noticia/4269edf54703-codiretor-do-data-privacy-brasil-alerta-para-o-uso-adequado-da-inteligencia-artificial-na-graduacao-em-direito",
      folheto: "imagens/folheto-2026-11-04-ia-zanatta.jpg"
    },

    {
      titulo: "Encontro sobre Inteligência Artificial e Ensino Jurídico com Daniel Arbix e Natalia Kuchar",
      palestrante: "Organização e mediação: Ronaldo Porto Macedo Júnior",
      data: "2026-10-20",
      evento: "Ciclo de encontros sobre Inteligência Artificial e Ensino Jurídico",
      descricao: "Daniel Arbix, diretor jurídico do Google Brasil, e Natalia Kuchar, advogada da empresa, tratam da formação do jurista diante da inteligência artificial.",
      link: "https://www.youtube.com/watch?v=rRI-MSpmMYQ",
      linkInformacoes: "https://direito.usp.br/noticia/6a2781c50127-diretor-juridico-e-advogada-do-google-brasil-sao-os-convidados-do-ciclo-de-encontros-sobre-inteligencia-artificial-e-ensino-juridico",
      folheto: "imagens/folheto-2026-10-20-ia-arbix-kuchar.jpg"
    },

    {
      titulo: "Encontro sobre Inteligência Artificial e Ensino Jurídico com Ronaldo Lemos",
      palestrante: "Organização e mediação: Ronaldo Porto Macedo Júnior",
      data: "2026-10-15",
      evento: "Ciclo de encontros sobre Inteligência Artificial e Ensino Jurídico",
      descricao: "Ronaldo Lemos, cientista-chefe do Instituto de Tecnologia e Sociedade do Rio de Janeiro, trata dos caminhos para as escolas de direito diante da inteligência artificial.",
      link: "https://www.youtube.com/watch?v=rq6L9rsvV4Y",
      linkInformacoes: "https://direito.usp.br/noticia/33e729d5f1cc-comissao-de-inteligencia-artificial-cria-ciclo-de-encontros-para-debater-uso-e-desafios-da-ia-no-ensino-juridico",
      folheto: "imagens/folheto-2026-10-15-ia-lemos.jpg"
    },

    {
      titulo: "Participação no Colóquio Internacional “Território, Estado e Conflito na Sociedade Contemporânea”",
      palestrante: "",
      data: "2026-11-12",
      evento: "",
      descricao: "",
      link: "https://www.youtube.com/watch?v=C_ecPEYCZRQ",
      linkInformacoes: "https://direito.usp.br/data/afad147f3178-coloquio-internacional",
      folheto: "imagens/folheto-2026-11-12-coloquio.png"
    },

    {
      titulo: "Consequencialismo, pragmatismo e análise econômica do direito",
      palestrante: "",
      data: "2026-10-02",
      evento: "Podcast Direito e Economia, com Ana Frazão, episódio 74",
      descricao: "",
      link: "https://www.youtube.com/watch?v=mbUMtROF6ew",
      links: [
        { texto: "Ouvir no Spotify", link: "https://open.spotify.com/episode/4khfh9vhLQGOiCqhEPyr4I" },
        { texto: "Site da professora Ana Frazão", link: "https://professoraanafrazao.com.br/podcast-direito-e-economia-com-ana-frazao-consequencialismo-pragmatismo-e-analise-economica-do-direito-com-ronaldo-porto-macedo-junior-professor-titular-de-filosofia-e-teoria-do-direito-da-usp/" }
      ],
      folheto: "imagens/capa-2026-10-02-podcast-direito-e-economia.png",
      folhetoLegenda: "Capa do episódio"
    },

    {
      titulo: "Participação no 1º Congresso de Direitos Animais",
      palestrante: "",
      data: "2026-05-31",
      evento: "",
      descricao: "",
      link: "https://www.youtube.com/watch?v=Fv3010XWHZo"
    },

    {
      titulo: "Desafios da liberdade de expressão e da liberdade acadêmica",
      palestrante: "",
      data: "2024-02-08",
      evento: "Webinar “Ciências Sociais em Diálogo” (Unesp)",
      descricao: "",
      link: "https://www.youtube.com/watch?v=ZbZI5cu_Qzk",
      folheto: "imagens/folheto-2024-02-08-liberdade-de-expressao.jpg"
    },

    {
      titulo: "Conexão entre direito e moral: razões para estudar Ronald Dworkin",
      palestrante: "",
      data: "2024-06-30",
      evento: "Entrevista ao programa Cátedra Jurídica, da Gazeta do Povo",
      descricao: "",
      link: "https://www.youtube.com/watch?v=H8I3ukydRMI",
      links: [
        { texto: "Divulgação na Gazeta do Povo", link: "https://www.gazetadopovo.com.br/vida-e-cidadania/direito-moral-visao-maiores-juristas-seculo-xx/" }
      ],
      folheto: "imagens/capa-2024-06-30-catedra-juridica.jpg",
      folhetoLegenda: "Imagem de divulgação"
    },

    {
      titulo: "X Jornada Brasileira de Filosofia do Direito e Sociologia do Direito",
      palestrante: "",
      data: "2024-05-10",
      evento: "ABRAFI",
      descricao: "",
      programaTitulo: "Participações",
      programa: [
        {
          titulo: "Meritocracia e desigualdade",
          participante: "Conferência Plenária ministrada pelo prof. Ronaldo Porto Macedo Júnior",
          linkGravacao: "https://www.youtube.com/watch?v=3HsDiRZAL1Q"
        },
        {
          titulo: "30 anos do pós-escrito de H. L. A. Hart: estudos sobre o debate Hart-Dworkin",
          linkGravacao: "https://www.youtube.com/watch?v=vQWiKNMsNH4"
        }
      ],
      folheto: [
        "imagens/folheto-2024-05-10-x-jornada.jpg",
        "imagens/folheto-2024-05-10-x-jornada-conferencia.jpg"
      ]
    },

    {
      titulo: "Palestra no evento “O Supremo Tribunal Federal e a defesa da democracia no Brasil”",
      palestrante: "",
      data: "2023-09-11",
      evento: "Debate da Fundação FHC",
      descricao: "",
      link: "https://www.youtube.com/watch?v=a2O9peDmNWw",
      links: [
        { texto: "Página do debate na Fundação FHC", link: "https://fundacaofhc.org.br/debate/o-papel-do-stf-na-defesa-da-democracia/" }
      ],
      folheto: "imagens/capa-2023-09-11-debate-stf.jpg",
      folhetoLegenda: "Imagem de divulgação"
    },

    {
      titulo: "Instituto Ives Gandra Convida | Ronaldo Porto Macedo Júnior",
      palestrante: "",
      data: "2023-07-11",
      evento: "Entrevista",
      descricao: "",
      link: "https://www.youtube.com/watch?v=q450Nz2jhkM",
      folheto: "imagens/capa-2023-07-11-ives-gandra-convida.jpg",
      folhetoLegenda: "Imagem de divulgação"
    },

    {
      titulo: "Participação no lançamento do livro “O direito como prática”, de José Reinaldo de Lima Lopes",
      palestrante: "",
      data: "2022-05-30",
      evento: "",
      descricao: "",
      link: "https://www.youtube.com/watch?v=Gwm9b5I6zy4"
    },

    {
      titulo: "Entrevista com a professora Mia Caielli (Università di Torino)",
      palestrante: "",
      data: "2022-05-06",
      evento: "Série Global Law on Video, da FGV Direito SP",
      descricao: "",
      link: "https://www.youtube.com/watch?v=XFVQei_vO8k",
      folheto: "imagens/logo-2022-05-06-global-law-on-video.png",
      folhetoLegenda: "Logotipo da série"
    },

    {
      titulo: "A agenda contemporânea da teoria do direito",
      palestrante: "Com Flávia Holanda Gaeta",
      data: "2021-11-08",
      evento: "Transmissão ao vivo sobre o livro “Do xadrez à cortesia”",
      descricao: "",
      link: "https://www.youtube.com/watch?v=sR3A4JFm0ms",
      folheto: "imagens/folheto-2021-11-08-do-xadrez-a-cortesia.png"
    },

    {
      titulo: "Participação no “Seminar Series in Law and Philosophy: Hillary Nye”",
      palestrante: "",
      data: "2021-01-28",
      evento: "",
      descricao: "Debatedor da palestra “What is the ‘is’ in ‘What is Law?’ Eliminativism in Legal Philosophy”, de Hillary Nye (University of Alberta, Canadá).",
      link: "https://www.youtube.com/watch?v=BX5lxRVlC4o",
      folheto: "imagens/folheto-2021-01-28-seminar-series-hillary-nye.jpg"
    },

    {
      titulo: "O papel da filosofia e da sociologia em tempos de obscurantismos",
      palestrante: "",
      data: "2020-09-03",
      evento: "",
      descricao: "",
      link: "https://www.youtube.com/watch?v=0PNEWggrPrU"
    },

    {
      titulo: "Participação no webinar “O pensamento de Carl Schmitt”",
      palestrante: "",
      data: "2020-07-06",
      evento: "",
      descricao: "",
      link: "https://www.youtube.com/watch?v=dAr7fT8AMaw",
      folheto: "imagens/folheto-2020-07-06-schmitt.jpg"
    },

    {
      // O folder indica 2 de junho (antes constava 10 de junho de 2020).
      titulo: "Normatividade, normalidade e direito",
      palestrante: "",
      data: "2020-06-02",
      evento: "Webinar “Teoria do Direito em Tempos de Crise” (CCONS/UFPR)",
      descricao: "",
      link: "https://www.youtube.com/watch?v=PKX-eF2IPVk",
      folheto: "imagens/folheto-2020-06-02-normatividade.jpg"
    },

    {
      titulo: "Teorias contemporâneas sobre a fundamentação do direito",
      palestrante: "",
      data: "2019-09-09",
      evento: "",
      descricao: "",
      link: "https://www.youtube.com/watch?v=6w_OoIjLNcg"
    },

    {
      titulo: "Participação no II Colóquio de Crítica Hermenêutica do Direito",
      palestrante: "",
      data: "2017-06-29",
      evento: "Universidade do Vale do Rio dos Sinos (Unisinos)",
      descricao: "",
      link: "https://www.youtube.com/watch?v=QLpBLu0Xap4",
      folheto: "imagens/folheto-2017-06-29-coloquio-critica-hermeneutica.png"
    },

    {
      titulo: "Social Law, the Environment and Development",
      palestrante: "",
      data: "2016-09-15",
      evento: "",
      descricao: "",
      link: "https://www.youtube.com/watch?v=gNryDEAVY0Y"
    },

    {
      titulo: "Entrevista com Imer Flores, professor da Universidade Nacional Autônoma do México (UNAM)",
      palestrante: "",
      data: "2016-01-05",
      evento: "FGV Direito SP",
      descricao: "",
      link: "https://www.youtube.com/watch?v=T2O3rdJ65oY",
      folheto: "imagens/capa-2016-01-05-entrevista-imer-flores.png",
      folhetoLegenda: "Imagem de divulgação"
    },

    {
      titulo: "A justificação das decisões judiciais",
      palestrante: "",
      data: "2014-05-08",
      evento: "Seminário “Teoria da Decisão Judicial”",
      descricao: "",
      link: "https://www.youtube.com/watch?v=mbCG2x-XQE8",
      folheto: "imagens/capa-2014-05-08-teoria-da-decisao-judicial.png",
      folhetoLegenda: "Imagem de divulgação"
    },

    {
      // O link abre o vídeo no ponto indicado pelo grupo (39min38s).
      // A página da Faculdade de Direito da UBA indica sexta-feira, 26 de abril de 2013 (antes constava 23 de abril de 2013).
      titulo: "La influencia de la filosofía dworkiniana en América Latina",
      palestrante: "Com Roberto Gargarella e Marcelo Alegre",
      data: "2013-04-26",
      evento: "Encuentro 2013 do Instituto Latinoamericano de Democracia y Desarrollo (ILADD), na Faculdade de Direito da Universidade de Buenos Aires",
      descricao: "",
      link: "https://www.youtube.com/watch?v=eEVF6ZIoQLY&t=2378s",
      links: [
        { texto: "Página do evento na UBA", link: "https://www.derecho.uba.ar/institucional/deinteres/2013_la-influencia-de-la-filosofia-dworkiniana-en-america-latina.php" }
      ]
    },

    {
      // A página da FGV Direito SP indica 14 de maio de 2012 (antes constava 19 de junho de 2012).
      titulo: "Shakespeare, teoria política e direito",
      palestrante: "",
      data: "2012-05-14",
      evento: "FGV Direito SP",
      descricao: "",
      link: "https://www.youtube.com/watch?v=pS9Z7SiIlVw",
      links: [
        { texto: "Página do evento na FGV Direito SP", link: "https://direitosp.fgv.br/evento/shakespeare-teoria-politica-direito" }
      ]
    },

    {
      titulo: "Richard Posner: entre análise econômica do direito e pragmatismo",
      palestrante: "",
      data: "2021-04-19",
      evento: "Aula no curso de extensão “Temas de Direito e Economia”, da Escola Paulista da Magistratura (EPM)",
      descricao: "",
      link: "https://www.youtube.com/watch?v=vipJg5QEl3g",
      links: [
        { texto: "Notícia no site da EPM", link: "https://epm.tjsp.jus.br/Noticias/noticia/64864?pagina=7#gsc.tab=0" }
      ],
      folheto: "imagens/capa-2021-04-19-posner-epm.png",
      folhetoLegenda: "Imagem de divulgação"
    },

    {
      titulo: "Ronald Dworkin’s Theory of Law: Ethics and Interpretivism in the Age of Artificial Intelligence",
      palestrante: "",
      data: "2026-07-09",
      evento: "Palestra na University of Oxford (Reino Unido)",
      descricao: "",
      link: "",
      folheto: "imagens/folheto-2026-07-09-oxford.jpg"
    },

    {
      titulo: "Wittgenstein e o Direito: uma introdução",
      palestrante: "",
      data: "2025-03-13",
      evento: "Podcast Onze Supremos, com David Sobreira, episódio 231",
      descricao: "Conversa introdutória sobre a relevância do pensamento de Wittgenstein para a teoria do direito.",
      link: "https://www.youtube.com/watch?v=lc8ZkClJDsQ",
      links: [
        { texto: "Ouvir no Spotify", link: "https://open.spotify.com/episode/5MhCOUHXzCb9WDi8cG1Gp2" }
      ],
      folheto: "imagens/capa-2025-03-13-podcast-onze-supremos.png",
      folhetoLegenda: "Capa do episódio"
    },

    {
      titulo: "Entrevista ao Podcast Educação Jurídica",
      palestrante: "",
      data: "2023-08-29",
      dataFim: "2023-09-05",
      evento: "Com Fernando Aguillar",
      descricao: "",
      folheto: "imagens/capa-2023-08-29-podcast-educacao-juridica.png",
      folhetoLegenda: "Capa do podcast",
      programaTitulo: "Episódios",
      programa: [
        {
          titulo: "Parte 1 (episódio 14)",
          data: "2023-08-29",
          linkGravacao: "https://www.youtube.com/watch?v=kz12J-52dOo"
        },
        {
          titulo: "Parte 2 (episódio 15)",
          data: "2023-09-05",
          linkGravacao: "https://www.youtube.com/watch?v=vTulfRb4drc"
        }
      ]
    },

    {
      // O folder e a notícia do MP-GO indicam 3 de outubro de 2022 (antes constava 26 de setembro de 2022).
      titulo: "Coerência e integridade do direito no pensamento de Dworkin",
      palestrante: "",
      data: "2022-10-03",
      evento: "5º encontro do Ciclo de Palestras sobre Filosofia e Teoria do Direito",
      descricao: "",
      link: "https://www.youtube.com/watch?v=XgriecvNkbY",
      links: [
        { texto: "Notícia no site do MP-GO", link: "https://www.mpgo.mp.br/portal/noticia/coerencia-e-integridade-do-direito-no-pensamento-de-dworkin-sera-tema-do-5-encontro-do-ciclo-de-palestras-sobre-filosofia-e-teoria-do-direito-3-10-inscricoes-abertas" }
      ],
      folheto: "imagens/folheto-2022-10-03-coerencia-e-integridade.jpg"
    },

    {
      titulo: "Perspectivas para a filosofia do direito a partir do último Wittgenstein",
      palestrante: "",
      data: "2022-07-29",
      evento: "Workshop de Filosofia do Direito",
      descricao: "",
      link: "https://www.youtube.com/watch?v=nV5440J_g3s",
      folheto: "imagens/folheto-2022-07-29-wittgenstein.jpg"
    },

    {
      titulo: "Teoria do direito: a origem e o “fim” do positivismo jurídico",
      palestrante: "Com Flávia Holanda Gaeta",
      data: "2021-07-14",
      evento: "Transmissão ao vivo",
      descricao: "",
      link: "https://www.youtube.com/watch?v=M3RF8e4Z9WA",
      folheto: "imagens/folheto-2021-07-14-positivismo-juridico.jpg"
    },

    {
      titulo: "As vertentes e os excessos da ponderação",
      palestrante: "",
      data: "2021-03-11",
      evento: "Palestra promovida pelo PPGD/FMP",
      descricao: "",
      link: "https://www.youtube.com/watch?v=Zu6zT_lnzhs",
      linkInformacoes: "https://www.facebook.com/photo/?fbid=3741209379296460&set=a.565588662275902",
      folheto: "imagens/folheto-2021-03-11-ponderacao.jpg"
    },

    {
      titulo: "Liberdade de expressão e redes sociais",
      palestrante: "",
      data: "2021-01-12",
      evento: "Webinar “Diálogos em Direito & Filosofia”, com Conrado Kurtz e Leandro Cordioli",
      descricao: "Conversa sobre os limites e os horizontes da liberdade de expressão.",
      link: "https://www.youtube.com/watch?v=fyFubYnci38",
      folheto: "imagens/capa-2021-01-12-dialogos-em-direito-e-filosofia.jpg",
      folhetoLegenda: "Imagem de divulgação"
    },

    {
      titulo: "O Conceito de Direito, de H. L. A. Hart — aula 1",
      palestrante: "Com Andrea Faggion e Phillipe Almeida",
      data: "2021-08-09",
      evento: "II Minicurso de Teoria do Direito: 60 anos de “O Conceito de Direito”, de H. L. A. Hart",
      descricao: "",
      link: "https://www.youtube.com/watch?v=G424VQAMpYI",
      folheto: "imagens/folheto-2021-08-09-minicurso-hart.jpg"
    },

    {
      titulo: "Hard cases: Marmor × Dworkin",
      palestrante: "",
      data: "2020-10-22",
      evento: "Aula de curso",
      descricao: "Apresentação do debate entre Dworkin e Hart sobre a regra de reconhecimento.",
      link: "https://www.youtube.com/watch?v=RC6d71P7KD8"
    },

    {
      titulo: "O direito em desacordo",
      palestrante: "",
      data: "2017-08-22",
      evento: "IV Jornada de Teoria do Direito: Consequências Práticas da Teoria do Direito (Belém)",
      descricao: "",
      link: "https://www.youtube.com/watch?v=N4lX_UmH2zY",
      folheto: "imagens/capa-2017-08-22-iv-jornada-teoria-do-direito.png",
      folhetoLegenda: "Imagem de divulgação"
    },

    {
      titulo: "Carl Schmitt, una conversación con el Dr. Ronaldo Porto Macedo Jr.",
      palestrante: "",
      data: "2014-02-23",
      evento: "Entrevista, com apoio do Instituto de Investigaciones Jurídicas da UNAM (México)",
      descricao: "",
      link: "https://www.youtube.com/watch?v=lbpDyjTljfQ"
    }

  ],

  /* ------------------------------------------------------------------------
     6. MEMBROS
     ------------------------------------------------------------------------
     Os membros aparecem agrupados pelo campo “grupo”, na ordem em que os
     grupos surgem pela primeira vez nesta lista.

     Campos:
       nome     nome completo
       grupo    "Coordenação", "Pesquisadores", "Egressos"...
       vinculo  descrição curta: "Doutoranda — FD-USP", "Professor Titular"...
       resumo   resumo do currículo, em poucas linhas
       lattes   endereço do Currículo Lattes (opcional); aparece no site
                como o botão “Currículo Lattes”
       email    e-mail individual (opcional)
       foto     nome do arquivo colocado na pasta “imagens”,
                por exemplo "imagens/maria-silva.jpg" (opcional)

     CONFERIR: todos os resumos abaixo foram redigidos a partir de fontes
     públicas da internet e devem ser revistos por cada integrante.
     ------------------------------------------------------------------------ */
  membros: [

    {
      nome: "Ronaldo Porto Macedo Júnior",
      grupo: "Coordenação",
      vinculo: "Professor Titular — FD-USP",
      resumo: "Professor Titular do Departamento de Filosofia e Teoria Geral do Direito da Faculdade de Direito da USP e vice-diretor da Faculdade (gestão 2026–2030). Graduado em Direito e em Ciências Sociais, mestre em Filosofia, doutor em Direito e livre-docente pela USP. Coordena o Workshop Permanente de Filosofia do Direito, Política e Moral e é autor, entre outras obras, de “Do xadrez à cortesia: Dworkin e a teoria do direito contemporânea” e “Ronald Dworkin e a teoria do direito: o direito em desacordo”.",
      lattes: "https://busca-cv-lattes.cnpq.br/curriculo/7211343265073949",
      email: "",
      foto: "imagens/foto-ronaldo.jpg"
    },

    {
      nome: "Daniel Peixoto Murata",
      grupo: "Pesquisadores",
      vinculo: "Doutor em Filosofia do Direito — University of Surrey",
      resumo: "Doutor em Filosofia do Direito pela University of Surrey (Inglaterra), onde foi pesquisador do Surrey Centre for Law and Philosophy; mestre e bacharel em Direito pela Faculdade de Direito da USP. Realizou pós-doutorado na FD-USP, com bolsa da FAPESP, no projeto “Ação e Responsabilidade na Filosofia do Direito”. É autor de “Filosofia do direito: um breve manual” e coorganizador do “Curso de Filosofia do Direito Contemporânea”.",
      lattes: "https://busca-cv-lattes.cnpq.br/curriculo/8398402971932096",
      email: "",
      foto: "imagens/foto-daniel.jpg"
    },

    {
      nome: "Gilberto Morbach Júnior",
      grupo: "Pesquisadores",
      vinculo: "Pesquisador de pós-doutorado — FD-USP",
      resumo: "Pesquisador de pós-doutorado na Faculdade de Direito da USP. Doutor em Direito, summa cum laude, pela Universidade do Vale do Rio dos Sinos (Unisinos). Membro fundador do Núcleo Direito & Justiça e do Rule of Law Forum, é autor de “Entre positivismo e interpretativismo, a terceira via de Waldron”.",
      lattes: "https://busca-cv-lattes.cnpq.br/curriculo/7136420209962979",
      email: "",
      foto: "imagens/foto-gilberto.jpg"
    },

    {
      nome: "João Vitor Penna e Silva",
      grupo: "Pesquisadores",
      vinculo: "Doutorando em Direito — FD-USP",
      resumo: "Doutorando em Direito pela USP; mestre e bacharel em Direito pela Universidade Federal do Pará. Professor de Direito Civil e advogado, pesquisa responsabilidade civil e filosofia do direito privado. Integrou a coordenação executiva do seminário “O legado de Joseph Raz”, realizado na FD-USP.",
      lattes: "https://busca-cv-lattes.cnpq.br/curriculo/7222995294627660",
      email: "",
      foto: "imagens/foto-joao.jpg"
    },

    {
      nome: "Yago Mansilha da Costa Mina",
      grupo: "Pesquisadores",
      vinculo: "Mestre em Filosofia e Teoria Geral do Direito — FD-USP",
      resumo: "Mestre em Filosofia e Teoria Geral do Direito e bacharel em Direito pela Faculdade de Direito da USP, com dissertação sobre a moralidade interna do direito na obra de Lon Fuller. Advogado, foi assistente de pesquisa e ensino na USP, na FGV-SP e no Insper, nas áreas de teoria do direito, direito público e liberdade de expressão.",
      lattes: "https://busca-cv-lattes.cnpq.br/curriculo/8046405605215954",
      email: "",
      foto: "imagens/foto-yago.jpg"
    },

    {
      nome: "Martin Magnus Petiz",
      grupo: "Pesquisadores",
      vinculo: "Doutorando em Filosofia e Teoria Geral do Direito — FD-USP",
      resumo: "Doutorando e mestre em Filosofia e Teoria Geral do Direito pela Faculdade de Direito da USP, com a dissertação “Obrigação de obediência ao Direito e teoria da ação: a normatividade e o sentido do Direito como prática em Hart, Winch e Anscombe” (2024), aprovada com distinção e louvor. Bacharel em Direito pela Universidade Federal do Rio Grande do Sul, integra o Grupo de Pesquisa CNPq Direito & Justiça (USP-UFRGS).",
      lattes: "https://busca-cv-lattes.cnpq.br/curriculo/8930806127528827",
      email: "",
      foto: "imagens/foto-martin.jpg"
    },

    {
      nome: "Danilo Elias Pereira",
      grupo: "Pesquisadores",
      vinculo: "Doutorando em Filosofia e Teoria Geral do Direito — FD-USP",
      resumo: "Mestre em Filosofia e Teoria Geral do Direito pela USP, com a dissertação “Deferência judicial e Estado de Direito: a tese da abnegação do direito de Adrian Vermeule”, e bacharel em Direito pela Universidade Federal de Mato Grosso do Sul. Promotor de Justiça no Estado de Goiás. Ingressa no doutorado em 2027.",
      lattes: "https://busca-cv-lattes.cnpq.br/curriculo/9281526717160159",
      email: "",
      foto: "imagens/foto-danilo.jpg"
    },

    {
      nome: "Renato Loureiro de Carvalho Pavan",
      grupo: "Pesquisadores",
      vinculo: "Mestrando em Filosofia e Teoria Geral do Direito — FD-USP",
      resumo: "Mestrando em Filosofia e Teoria Geral do Direito pela Faculdade de Direito da USP. Graduado em Direito pela Universidade Anhanguera/Uniderp (2009), cursa especialização em Direito Processual Civil na Pontifícia Universidade Católica de São Paulo (PUC-SP).",
      lattes: "https://busca-cv-lattes.cnpq.br/curriculo/7320656887843300",
      email: "",
      foto: "imagens/foto-renato.jpg"
    }

  ]

};
