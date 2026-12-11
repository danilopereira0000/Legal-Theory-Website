/* ==========================================================================
   Legal Theory — funcionamento do site
   Este arquivo lê o conteúdo de “conteudo.js” e monta as páginas.
   Não é preciso alterá-lo para atualizar eventos, publicações, palestras ou membros.
   ========================================================================== */
(function () {
  "use strict";

  // Informa o idioma ao navegador, caso a página não o declare.
  if (!document.documentElement.lang) document.documentElement.lang = "pt-BR";

  var dados = window.CONTEUDO;

  if (!dados || !dados.grupo) {
    var aviso = document.createElement("p");
    aviso.className = "aviso";
    aviso.innerHTML =
      "<strong>Não foi possível carregar o conteúdo do site.</strong><br>" +
      "Há algum erro de digitação no arquivo <code>conteudo.js</code> — em geral, uma vírgula " +
      "ou uma aspa faltando no último trecho alterado.";
    document.querySelector("main").prepend(aviso);
    return;
  }

  var grupo = dados.grupo;
  var MAXIMO_REALIZADOS = 20;

  // No celular, as listas começam mais curtas (o botão “Ver todos” mostra o restante)
  // e cada item aparece resumido, com um botão “Ver detalhes”.
  var MAXIMO_REALIZADOS_CELULAR = 4;
  var MAXIMO_PUBLICACOES_CELULAR = 4;
  var MAXIMO_PALESTRAS_CELULAR = 4;
  var telaDeCelular = Boolean(window.matchMedia && window.matchMedia("(max-width: 720px)").matches);
  function limiteInicial(noComputador, noCelular) {
    return telaDeCelular ? noCelular : noComputador;
  }

  /* ---------- Utilitários -------------------------------------------------- */

  function el(tag, classe, texto) {
    var no = document.createElement(tag);
    if (classe) no.className = classe;
    if (texto !== undefined && texto !== null) no.textContent = texto;
    return no;
  }

  function texto(valor) {
    return typeof valor === "string" ? valor.trim() : valor ? String(valor) : "";
  }

  function lista(valor) {
    return Array.isArray(valor) ? valor : [];
  }

  // Só aceita endereços http(s); qualquer outra coisa é ignorada.
  function endereco(valor) {
    var v = texto(valor);
    return /^https?:\/\//i.test(v) ? v : "";
  }

  // Aceita endereços http(s) ou o nome de um arquivo do próprio site (ex.: "imagens/folheto.jpg").
  function arquivo(valor) {
    var v = texto(valor);
    return endereco(v) || (/^[^:]+$/.test(v) ? v : "");
  }

  var ICONES = {
    tocar: '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2.5v11l9-5.5z"/></svg>',
    sair: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5"/></svg>',
    seta: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 6 8 10.5 12.5 6"/></svg>'
  };

  // Botão “Ver detalhes”, usado só no celular. Ele abre e fecha as “partes”
  // (descrição, botões, folhetos…) do item em que está. No computador o botão
  // fica oculto e as partes aparecem sempre — a regra está no “estilo.css”.
  var numeroDeDetalhes = 0;
  function alternador(item, partes, rotuloAbrir, rotuloFechar, comecaAberto) {
    var b = el("button", "alternar");
    b.type = "button";
    var rotulo = el("span");
    b.appendChild(rotulo);
    b.insertAdjacentHTML("beforeend", ICONES.seta);
    var ids = [];
    partes.forEach(function (parte) {
      if (!parte) return;
      numeroDeDetalhes += 1;
      parte.id = "detalhes-" + numeroDeDetalhes;
      ids.push(parte.id);
    });
    b.setAttribute("aria-controls", ids.join(" "));
    function aplicar(aberto) {
      if (aberto) item.classList.add("aberto");
      else item.classList.remove("aberto");
      b.setAttribute("aria-expanded", aberto ? "true" : "false");
      rotulo.textContent = aberto ? rotuloFechar : rotuloAbrir;
    }
    b.addEventListener("click", function () { aplicar(!item.classList.contains("aberto")); });
    aplicar(Boolean(comecaAberto));
    return b;
  }

  function botao(rotulo, href, opcoes) {
    opcoes = opcoes || {};
    var a = el("a", "botao" + (opcoes.contorno ? " botao--contorno" : ""));
    a.href = href;
    if (/^https?:/i.test(href)) {
      a.target = "_blank";
      a.rel = "noopener";
    }
    if (opcoes.icone && opcoes.iconeAntes) a.insertAdjacentHTML("beforeend", ICONES[opcoes.icone]);
    a.appendChild(el("span", "", rotulo));
    if (opcoes.icone && !opcoes.iconeAntes) a.insertAdjacentHTML("beforeend", ICONES[opcoes.icone]);
    return a;
  }

  /* ---------- Datas -------------------------------------------------------- */

  // Aceita "AAAA-MM-DD", "AAAA-MM" ou "AAAA" e devolve o período correspondente.
  function lerData(valor) {
    var m = /^(\d{4})(?:-(\d{1,2})(?:-(\d{1,2}))?)?$/.exec(texto(valor));
    if (!m) return null;
    var ano = Number(m[1]);
    var periodo;
    if (m[3]) {
      var d = new Date(ano, Number(m[2]) - 1, Number(m[3]));
      periodo = { inicio: d, fim: d, precisao: "dia" };
    } else if (m[2]) {
      periodo = { inicio: new Date(ano, Number(m[2]) - 1, 1), fim: new Date(ano, Number(m[2]), 0), precisao: "mes" };
    } else {
      periodo = { inicio: new Date(ano, 0, 1), fim: new Date(ano, 11, 31), precisao: "ano" };
    }
    return isNaN(periodo.inicio.getTime()) ? null : periodo;
  }

  var MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho",
               "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  var MESES_CURTOS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

  function dia(d) { return d.getDate() === 1 ? "1º" : String(d.getDate()); }

  function dataPorExtenso(inicio, fim) {
    if (!fim || fim.getTime() === inicio.getTime()) {
      return dia(inicio) + " de " + MESES[inicio.getMonth()] + " de " + inicio.getFullYear();
    }
    var mesmoAno = inicio.getFullYear() === fim.getFullYear();
    var mesmoMes = mesmoAno && inicio.getMonth() === fim.getMonth();
    if (mesmoMes) {
      var liga = fim.getDate() - inicio.getDate() === 1 ? " e " : " a ";
      return dia(inicio) + liga + dia(fim) + " de " + MESES[fim.getMonth()] + " de " + fim.getFullYear();
    }
    return dia(inicio) + " de " + MESES[inicio.getMonth()] + (mesmoAno ? "" : " de " + inicio.getFullYear()) +
           " a " + dia(fim) + " de " + MESES[fim.getMonth()] + " de " + fim.getFullYear();
  }

  function dataCurta(inicio, fim) {
    var base = inicio.getDate() + " " + MESES_CURTOS[inicio.getMonth()];
    if (!fim || fim.getTime() === inicio.getTime()) return base;
    // Período que atravessa a virada do ano: mostra os dois anos.
    if (inicio.getFullYear() !== fim.getFullYear()) {
      return base + " " + inicio.getFullYear() + " – " + fim.getDate() + " " +
             MESES_CURTOS[fim.getMonth()] + " " + fim.getFullYear();
    }
    if (inicio.getMonth() === fim.getMonth()) {
      return inicio.getDate() + "–" + fim.getDate() + " " + MESES_CURTOS[fim.getMonth()];
    }
    return base + " – " + fim.getDate() + " " + MESES_CURTOS[fim.getMonth()];
  }

  function quandoPorExtenso(ev) {
    if (ev.precisao === "ano") return String(ev.inicio.getFullYear());
    if (ev.precisao === "mes") return MESES[ev.inicio.getMonth()] + " de " + ev.inicio.getFullYear();
    return dataPorExtenso(ev.inicio, ev.variosDias ? ev.fim : null);
  }

  function quandoCurto(ev) {
    if (ev.precisao === "ano") return String(ev.inicio.getFullYear());
    if (ev.precisao === "mes") return MESES_CURTOS[ev.inicio.getMonth()];
    return dataCurta(ev.inicio, ev.variosDias ? ev.fim : null);
  }

  var agora = new Date();
  var hoje = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate());

  /* ---------- Identidade do grupo ------------------------------------------ */

  var nome = texto(grupo.nome) || "Legal Theory";
  var corte = nome.indexOf(" ");
  var nome1 = corte === -1 ? nome : nome.slice(0, corte);
  var nome2 = corte === -1 ? "" : nome.slice(corte + 1);

  document.querySelectorAll('[data-campo="nome-1"]').forEach(function (no) { no.textContent = nome1; });
  document.querySelectorAll('[data-campo="nome-2"]').forEach(function (no) { no.textContent = nome2; });

  document.getElementById("abertura-descricao").textContent = texto(grupo.descricao);
  document.getElementById("abertura-apresentacao").textContent = texto(grupo.apresentacao);
  document.getElementById("abertura-instituicao").textContent = texto(grupo.instituicao);
  document.getElementById("rodape-nome").textContent = nome;
  document.getElementById("rodape-instituicao").textContent = texto(grupo.instituicao);
  document.querySelector(".marca").setAttribute("aria-label", nome + " — início");

  if (grupo.rascunho === true) document.getElementById("faixa-rascunho").hidden = false;

  // Brasão da instituição, ao lado do nome dela na abertura (opcional).
  (function () {
    var img = document.getElementById("abertura-logo");
    var origem = arquivo(grupo.logoInstituicao);
    if (!img || !origem) return;
    img.src = origem;
    img.hidden = false;
  })();

  var sobre = document.getElementById("sobre-texto");
  lista(grupo.sobre).forEach(function (paragrafo) {
    if (texto(paragrafo)) sobre.appendChild(el("p", "", texto(paragrafo)));
  });

  /* ---------- Eventos ------------------------------------------------------ */

  // Separa uma lista de eventos em próximos e realizados, pela data de cada um.
  // Vale para os eventos do grupo e para os eventos em parceria.
  function separarEventos(itens) {
    var semData = [];
    var comData = lista(itens)
      .map(function (e) {
        if (!e || !texto(e.titulo)) return null;
        var comeco = lerData(e.data);
        if (!comeco) {
          semData.push({ dados: e, semData: true });
          return null;
        }
        var termino = lerData(e.dataFim);
        var fim = termino && termino.fim >= comeco.inicio ? termino.fim : comeco.fim;
        return {
          dados: e,
          inicio: comeco.inicio,
          fim: fim,
          precisao: comeco.precisao,
          variosDias: comeco.precisao === "dia" && fim.getTime() !== comeco.inicio.getTime()
        };
      })
      .filter(Boolean);
    return {
      proximos: comData
        .filter(function (e) { return e.fim >= hoje; })
        .sort(function (a, b) { return a.inicio - b.inicio; }),
      // Eventos sem data conhecida ficam ao final, no grupo “Data a confirmar”.
      realizados: comData
        .filter(function (e) { return e.fim < hoje; })
        .sort(function (a, b) { return b.inicio - a.inicio; })
        .concat(semData)
    };
  }

  var doGrupo = separarEventos(dados.eventos);
  var proximos = doGrupo.proximos;
  var realizados = doGrupo.realizados;

  // Junta “linkGravacao” (um vídeo) e “gravacoes” (vários vídeos) em uma só lista.
  function gravacoesDoEvento(e) {
    var itens = [];
    var unico = endereco(e.linkGravacao);
    if (unico) itens.push({ texto: "Assistir à gravação", link: unico });
    lista(e.gravacoes).forEach(function (g, i) {
      var link = endereco(g && g.link);
      if (link) itens.push({ texto: texto(g.texto) || "Gravação — parte " + (i + 1), link: link });
    });
    return itens;
  }

  function primeiraGravacao(e) {
    var doEvento = gravacoesDoEvento(e);
    if (doEvento.length) return doEvento[0].link;
    var doPrograma = lista(e.programa)
      .map(function (p) { return endereco(p && p.linkGravacao); })
      .filter(Boolean);
    return doPrograma[0] || "";
  }

  function rotuloDoLink(link) {
    if (/\/\/(www\.)?direito\.usp\.br\/noticia\//i.test(link)) return "Notícia no site da FD-USP";
    if (/\/\/(www\.)?direito\.usp\.br\//i.test(link)) return "Página do evento na FD-USP";
    if (/\/\/([\w-]+\.)?facebook\.com\//i.test(link)) return "Divulgação no Facebook";
    if (/\/\/([\w-]+\.)?instagram\.com\//i.test(link)) return "Divulgação no Instagram";
    if (/\/\/([\w-]+\.)?spotify\.com\//i.test(link)) return "Ouvir no Spotify";
    return "Mais informações";
  }

  // Junta “linkInformacoes” (uma página) e “links” (várias páginas) em uma só lista.
  function linksDoEvento(e) {
    var itens = [];
    var unico = endereco(e.linkInformacoes);
    if (unico) itens.push({ texto: rotuloDoLink(unico), link: unico });
    lista(e.links).forEach(function (l) {
      var link = endereco(l && l.link);
      if (link) itens.push({ texto: texto(l.texto) || rotuloDoLink(link), link: link });
    });
    return itens;
  }

  function acoesDoEvento(e, futuro) {
    var acoes = el("div", "acoes");
    var gravacoes = gravacoesDoEvento(e);
    // Com muitos vídeos no mesmo evento, os botões ficam só com contorno, mais leves.
    var muitas = gravacoes.length > 4;
    gravacoes.forEach(function (g) {
      acoes.appendChild(botao(g.texto, g.link, { icone: "tocar", iconeAntes: true, contorno: muitas }));
    });
    var inscricao = endereco(e.linkInscricao);
    if (futuro && inscricao) acoes.appendChild(botao("Inscrição e transmissão", inscricao, { icone: "sair" }));
    linksDoEvento(e).forEach(function (l) {
      acoes.appendChild(botao(l.texto, l.link, { contorno: true, icone: "sair" }));
    });
    arquivosDoFolheto(e)
      .filter(function (f) { return !EH_IMAGEM.test(f); })
      .forEach(function (f) { acoes.appendChild(botao("Ver folheto", f, { contorno: true, icone: "sair" })); });
    return acoes.children.length ? acoes : null;
  }

  function serieDoEvento(e) {
    var linha = [texto(e.serie), texto(e.edicao)].filter(Boolean).join(" · ");
    return linha ? el("p", "evento__serie", linha) : null;
  }

  // Lista das palestras de um evento. Cada palestra pode ter data, horário,
  // palestrante e gravação próprios; um item com “secao” abre um novo bloco
  // (por exemplo, “1º dia”), com numeração própria.
  // Em um ciclo em andamento (“emAndamento”), as sessões já ocorridas ficam
  // marcadas como realizadas. Uma data só com mês ("AAAA-MM") indica sessão
  // com dia ainda a definir.
  function programaDoEvento(e, emAndamento) {
    var itens = lista(e.programa).filter(function (p) { return p && (texto(p.titulo) || texto(p.secao)); });
    if (!itens.some(function (p) { return texto(p.titulo); })) return null;
    var bloco = el("div", "programa");
    bloco.appendChild(el("p", "programa__rotulo", texto(e.programaTitulo) || "Palestras"));
    var ol = null;
    itens.forEach(function (p) {
      if (texto(p.secao)) {
        bloco.appendChild(el("p", "programa__secao", texto(p.secao)));
        ol = null;
      }
      if (!texto(p.titulo)) return;
      if (!ol) {
        ol = el("ol", "programa__lista");
        bloco.appendChild(ol);
      }
      var li = el("li", "programa__item");
      var bloquinho = el("div", "programa__texto");
      bloquinho.appendChild(el("span", "programa__titulo", texto(p.titulo)));
      var quando = lerData(p.data);
      var passada = Boolean(emAndamento && quando && quando.fim < hoje);
      if (passada) li.classList.add("programa__item--realizada");
      var dataDaSessao = "";
      if (quando && quando.precisao === "dia") {
        dataDaSessao = (passada ? "Realizada em " : "") + dataPorExtenso(quando.inicio);
      } else if (quando && quando.precisao === "mes") {
        var mesEAno = MESES[quando.inicio.getMonth()] + " de " + quando.inicio.getFullYear();
        var comMaiuscula = mesEAno.charAt(0).toUpperCase() + mesEAno.slice(1);
        if (quando.fim >= hoje) dataDaSessao = comMaiuscula + " (data a definir)";
        else dataDaSessao = passada ? "Realizada em " + mesEAno : comMaiuscula;
      }
      var detalhes = linhaMeta([
        dataDaSessao,
        p.horario,
        p.local,
        p.participante
      ]);
      if (detalhes) bloquinho.appendChild(el("span", "programa__quem", detalhes));
      li.appendChild(bloquinho);
      var link = endereco(p.linkGravacao);
      if (link) {
        var a = el("a", "programa__link");
        a.href = link;
        a.target = "_blank";
        a.rel = "noopener";
        a.setAttribute("aria-label", "Assistir à gravação: " + texto(p.titulo));
        a.insertAdjacentHTML("beforeend", ICONES.tocar);
        a.appendChild(el("span", "", "Assistir"));
        li.appendChild(a);
      }
      ol.appendChild(li);
    });
    return bloco;
  }

  // “folheto” aceita um arquivo ("imagens/a.jpg") ou vários (["imagens/a.jpg", "imagens/b.jpg"]).
  var EH_IMAGEM = /\.(jpe?g|png|webp|gif|avif)$/i;

  function arquivosDoFolheto(e) {
    var valores = Array.isArray(e.folheto) ? e.folheto : [e.folheto];
    return valores.map(arquivo).filter(Boolean);
  }

  // Janela que mostra o folheto em tamanho grande (fecha com Esc, com o botão ou clicando fora).
  var ampliacao = null;
  function ampliar(src, descricao) {
    if (!ampliacao) {
      ampliacao = el("dialog", "ampliacao");
      var conteudo = el("div", "ampliacao__conteudo");
      var barra = el("div", "ampliacao__barra");
      var fechar = el("button", "botao botao--contorno", "Fechar");
      fechar.type = "button";
      fechar.addEventListener("click", function () { ampliacao.close(); });
      barra.appendChild(fechar);
      conteudo.appendChild(barra);
      conteudo.appendChild(el("img", "ampliacao__imagem"));
      ampliacao.appendChild(conteudo);
      ampliacao.addEventListener("click", function (ev) {
        if (ev.target === ampliacao) ampliacao.close();
      });
      document.body.appendChild(ampliacao);
    }
    var img = ampliacao.querySelector("img");
    img.src = src;
    img.alt = descricao;
    if (typeof ampliacao.showModal === "function") {
      ampliacao.showModal();
      ampliacao.scrollTop = 0;
    } else {
      window.open(src, "_blank", "noopener");
    }
  }

  // Miniaturas dos folhetos em imagem; um clique abre a imagem ampliada.
  function folhetosDoEvento(e) {
    var imagens = arquivosDoFolheto(e).filter(function (f) { return EH_IMAGEM.test(f); });
    if (!imagens.length) return null;
    var figura = el("figure", "evento__folhetos");
    // “folhetoLegenda” troca a legenda padrão (por exemplo, "Capa do episódio").
    var legenda = texto(e.folhetoLegenda);
    imagens.forEach(function (f, i) {
      var descricao = (legenda || "Folheto de divulgação") +
        (imagens.length > 1 ? " (" + (i + 1) + " de " + imagens.length + ")" : "") +
        ": " + texto(e.titulo);
      var miniatura = el("button", "folheto");
      miniatura.type = "button";
      miniatura.setAttribute("aria-label", legenda ? "Ampliar a imagem. " + descricao
        : "Ampliar o folheto de divulgação" +
          (imagens.length > 1 ? " (" + (i + 1) + " de " + imagens.length + ")" : "") +
          ": " + texto(e.titulo));
      var img = el("img");
      img.src = f;
      img.alt = "";
      img.loading = "lazy";
      miniatura.appendChild(img);
      miniatura.addEventListener("click", function () { ampliar(f, descricao); });
      figura.appendChild(miniatura);
    });
    figura.appendChild(el("figcaption", "evento__folhetos-legenda",
      legenda || (imagens.length > 1 ? "Folhetos de divulgação" : "Folheto de divulgação")));
    return figura;
  }

  function linhaMeta(partes) {
    return partes.map(texto).filter(Boolean).join(" · ");
  }

  // Parte comum aos dois tipos de cartão: organização, descrição, palestras e botões.
  // Tudo fica em um bloco de “detalhes”, que no celular só aparece quando o
  // visitante toca em “Ver detalhes”. “antes” é um trecho opcional que abre o bloco.
  function complementos(e, futuro, antes) {
    var detalhes = el("div", "evento__detalhes");
    if (antes) detalhes.appendChild(antes);
    if (texto(e.organizacao)) {
      var org = el("p", "evento__meta evento__organizacao");
      org.appendChild(el("span", "", "Organização: "));
      org.appendChild(document.createTextNode(texto(e.organizacao)));
      detalhes.appendChild(org);
    }
    if (texto(e.descricao)) detalhes.appendChild(el("p", "evento__descricao", texto(e.descricao)));
    var programa = programaDoEvento(e, futuro);
    if (programa) detalhes.appendChild(programa);
    var acoes = acoesDoEvento(e, futuro);
    if (acoes) detalhes.appendChild(acoes);
    return detalhes.children.length ? detalhes : null;
  }

  // Quantas gravações o evento tem (botões do evento e das palestras do programa).
  function quantasGravacoes(e) {
    return gravacoesDoEvento(e).length +
      lista(e.programa).filter(function (p) { return endereco(p && p.linkGravacao); }).length;
  }

  // Conclui o cartão: botão “Ver detalhes” (só no celular), detalhes e folhetos.
  function concluirCartao(artigo, corpo, e, detalhes, comecaAberto) {
    var folhetos = folhetosDoEvento(e);
    if (detalhes || folhetos) {
      var gravacoes = quantasGravacoes(e);
      var rotulo = gravacoes > 1 ? "Ver detalhes e gravações"
        : gravacoes === 1 ? "Ver detalhes e gravação" : "Ver detalhes";
      corpo.appendChild(alternador(artigo, [detalhes, folhetos], rotulo, "Ocultar detalhes", comecaAberto));
    }
    if (detalhes) corpo.appendChild(detalhes);
    artigo.appendChild(corpo);
    if (folhetos) {
      artigo.classList.add("evento--com-folheto");
      artigo.appendChild(folhetos);
    }
  }

  // Em um ciclo com várias sessões datadas que já começou, devolve a próxima
  // sessão (a primeira ainda não ocorrida); nos demais casos, nada.
  function proximaSessao(ev) {
    if (ev.inicio >= hoje) return null;
    var futuras = lista(ev.dados.programa)
      .map(function (p) { return p && texto(p.titulo) ? lerData(p.data) : null; })
      .filter(function (q) { return q && q.precisao !== "ano" && q.fim >= hoje; })
      .sort(function (a, b) { return a.inicio - b.inicio; });
    return futuras[0] || null;
  }

  // “comecaAberto”: no celular, o cartão já aparece com os detalhes à mostra.
  function cartaoProximo(ev, comecaAberto) {
    var e = ev.dados;
    var artigo = el("article", "evento");

    var data = el("div", "evento__data");
    var sessao = proximaSessao(ev);
    var destaque = sessao || ev;
    if (destaque.precisao === "dia") {
      data.appendChild(el("span", "evento__dia", String(destaque.inicio.getDate())));
      data.appendChild(el("span", "evento__mes", MESES_CURTOS[destaque.inicio.getMonth()]));
      data.appendChild(el("span", "evento__ano", String(destaque.inicio.getFullYear())));
    } else if (destaque.precisao === "mes") {
      data.appendChild(el("span", "evento__dia", MESES_CURTOS[destaque.inicio.getMonth()]));
      data.appendChild(el("span", "evento__ano", String(destaque.inicio.getFullYear())));
    } else {
      data.appendChild(el("span", "evento__dia", String(destaque.inicio.getFullYear())));
    }
    if (sessao) data.appendChild(el("span", "evento__proxima", "Próxima sessão"));
    data.setAttribute("aria-hidden", "true");
    artigo.appendChild(data);

    var corpo = el("div", "evento__corpo");
    var serie = serieDoEvento(e);
    if (serie) corpo.appendChild(serie);
    else if (texto(e.formato)) corpo.appendChild(el("span", "etiqueta", texto(e.formato)));
    corpo.appendChild(el("h4", "evento__titulo", texto(e.titulo)));
    if (texto(e.participantes)) corpo.appendChild(el("p", "evento__participantes", texto(e.participantes)));
    corpo.appendChild(el("p", "evento__meta", linhaMeta([quandoPorExtenso(ev), e.horario, e.local])));
    concluirCartao(artigo, corpo, e, complementos(e, true), comecaAberto);
    return artigo;
  }

  function cartaoRealizado(ev) {
    var e = ev.dados;
    var artigo = el("article", "evento evento--realizado");
    artigo.appendChild(el("p", "evento__quando", ev.semData ? "" : quandoCurto(ev)));

    var corpo = el("div", "evento__corpo");
    var serie = serieDoEvento(e);
    if (serie) corpo.appendChild(serie);
    corpo.appendChild(el("h4", "evento__titulo", texto(e.titulo)));
    if (texto(e.participantes)) corpo.appendChild(el("p", "evento__participantes", texto(e.participantes)));
    var meta = linhaMeta([e.formato, e.horario, e.local]);
    concluirCartao(artigo, corpo, e,
      complementos(e, false, meta ? el("p", "evento__meta", meta) : null), false);
    return artigo;
  }

  // Preenche uma agenda: os próximos eventos e, por ano, os realizados.
  // Usada na seção “Eventos” e na seção “Parcerias”.
  function montarAgenda(agenda, ids, textos) {
    var areaProximos = document.getElementById(ids.proximos);
    var areaRealizados = document.getElementById(ids.realizados);
    if (!areaProximos || !areaRealizados) return;

    if (agenda.proximos.length) {
      agenda.proximos.forEach(function (ev) {
        areaProximos.appendChild(cartaoProximo(ev, textos.proximosAbertos));
      });
    } else {
      areaProximos.appendChild(el("p", "vazio", textos.semProximos));
    }

    function mostrarRealizados(limite) {
      var feitos = agenda.realizados;
      areaRealizados.textContent = "";
      if (!feitos.length) {
        areaRealizados.appendChild(el("p", "vazio", textos.semRealizados));
        return;
      }
      var visiveis = limite ? feitos.slice(0, limite) : feitos;
      var grupoAtual = null;
      var bloco = null;
      visiveis.forEach(function (ev) {
        var grupo = ev.semData ? "Data a confirmar" : String(ev.inicio.getFullYear());
        if (grupo !== grupoAtual) {
          grupoAtual = grupo;
          bloco = el("section", "ano-grupo");
          bloco.appendChild(el("h4", "ano-grupo__titulo", grupo));
          areaRealizados.appendChild(bloco);
        }
        bloco.appendChild(cartaoRealizado(ev));
      });
      if (limite && feitos.length > limite) {
        var mais = el("button", "botao botao--contorno ver-todos",
          "Ver todos os " + feitos.length + " " + textos.todos);
        mais.type = "button";
        mais.addEventListener("click", function () { mostrarRealizados(0); });
        areaRealizados.appendChild(mais);
      }
    }
    mostrarRealizados(limiteInicial(MAXIMO_REALIZADOS, MAXIMO_REALIZADOS_CELULAR));
  }

  montarAgenda(doGrupo, { proximos: "eventos-proximos", realizados: "eventos-realizados" }, {
    // Os próximos eventos do grupo já aparecem com os detalhes abertos no celular.
    proximosAbertos: true,
    semProximos: "Não há eventos agendados no momento. As próximas datas serão divulgadas aqui.",
    semRealizados: "Os eventos realizados pelo grupo aparecerão aqui, com as gravações disponíveis.",
    todos: "eventos realizados"
  });

  /* ---------- Parcerias ----------------------------------------------------- */

  (function () {
    var secao = document.getElementById("parcerias");
    if (!secao) return;
    var parcerias = separarEventos(dados.parcerias);
    // Sem eventos em parceria cadastrados, a seção e o item do menu não aparecem.
    if (!parcerias.proximos.length && !parcerias.realizados.length) {
      secao.hidden = true;
      var itemDoMenu = document.querySelector('.menu a[href="#parcerias"]');
      if (itemDoMenu) itemDoMenu.hidden = true;
      return;
    }
    montarAgenda(parcerias, { proximos: "parcerias-proximos", realizados: "parcerias-realizados" }, {
      semProximos: "Não há eventos de instituições e grupos parceiros agendados no momento. As indicações serão divulgadas aqui.",
      semRealizados: "Os eventos realizados em parceria com outros grupos e instituições aparecerão aqui.",
      todos: "eventos realizados em parceria"
    });
  })();

  /* ---------- Destaque da abertura ----------------------------------------- */

  (function () {
    var caixa = document.getElementById("destaque");
    var ev = proximos[0];
    var futuro = Boolean(ev);
    if (!ev) ev = realizados.filter(function (r) { return !r.semData && primeiraGravacao(r.dados); })[0];
    if (!ev) return;
    var e = ev.dados;
    caixa.appendChild(el("p", "sobrelinha", futuro ? "Próximo evento" : "Gravação mais recente"));
    caixa.appendChild(el("p", "destaque__data", linhaMeta([quandoPorExtenso(ev), futuro ? e.horario : ""])));
    caixa.appendChild(el("h2", "destaque__titulo", texto(e.titulo)));
    if (texto(e.participantes)) caixa.appendChild(el("p", "destaque__meta", texto(e.participantes)));
    var acoes = el("div", "acoes");
    if (futuro) {
      acoes.appendChild(botao("Ver detalhes", "#eventos"));
    } else {
      acoes.appendChild(botao("Assistir à gravação", primeiraGravacao(e), { icone: "tocar", iconeAntes: true }));
    }
    caixa.appendChild(acoes);
  })();

  /* ---------- Publicações -------------------------------------------------- */

  var MAXIMO_PUBLICACOES = 12;
  var MAXIMO_PALESTRAS = 8;

  var PLURAIS = {
    "Livro": "Livros",
    "Obra organizada": "Obras organizadas",
    "Artigo": "Artigos",
    "Capítulo de livro": "Capítulos de livro",
    "Tradução": "Traduções",
    "Tese": "Teses",
    "Dissertação": "Dissertações"
  };

  // Ordem dos tipos nos filtros e dentro de cada ano; os demais vêm depois.
  var ORDEM_DOS_TIPOS = ["Livro", "Obra organizada", "Capítulo de livro", "Artigo", "Tradução", "Tese", "Dissertação"];
  function posicaoDoTipo(tipo) {
    var i = ORDEM_DOS_TIPOS.indexOf(texto(tipo));
    return i === -1 ? 99 : i;
  }

  var obras = lista(dados.publicacoes)
    .filter(function (o) { return o && texto(o.titulo); })
    .map(function (o, i) { return { dados: o, ordem: i, ano: Number(o.ano) || 0, tipo: posicaoDoTipo(o.tipo) }; })
    .sort(function (a, b) { return b.ano - a.ano || a.tipo - b.tipo || a.ordem - b.ordem; });

  var listaObras = document.getElementById("publicacoes-lista");
  var areaFiltros = document.getElementById("publicacoes-filtros");
  var areaMaisObras = document.getElementById("publicacoes-mais");
  var filtroObras = { tipo: "", autor: "" };
  var obrasAbertas = false;

  // Item de lista usado em “Publicações” e em “Palestras”.
  // “rotuloDosDetalhes” é o texto do botão que, no celular, abre os detalhes do item.
  function itemDeLista(ano, titulo, autores, etiqueta, referencia, descricao, acao, folhetos, programa, rotuloDosDetalhes) {
    var li = el("li", "obra");
    li.appendChild(el("p", "obra__ano", ano ? String(ano) : ""));
    var corpo = el("div", "obra__corpo");
    corpo.appendChild(el("h3", "obra__titulo", texto(titulo)));
    if (texto(autores)) corpo.appendChild(el("p", "obra__autores", texto(autores)));
    var ref = el("p", "obra__referencia");
    if (texto(etiqueta)) ref.appendChild(el("span", "etiqueta", texto(etiqueta)));
    if (texto(referencia)) ref.appendChild(document.createTextNode(texto(referencia)));
    if (ref.childNodes.length) corpo.appendChild(ref);
    // Descrição, programa e botões formam os “detalhes” do item.
    var detalhes = el("div", "obra__detalhes");
    if (texto(descricao)) detalhes.appendChild(el("p", "obra__descricao", texto(descricao)));
    if (programa) detalhes.appendChild(programa);
    // “acao” pode ser um botão ou uma lista de botões.
    var botoes = (Array.isArray(acao) ? acao : [acao]).filter(Boolean);
    if (botoes.length) {
      var acoes = el("div", "acoes");
      botoes.forEach(function (b) { acoes.appendChild(b); });
      detalhes.appendChild(acoes);
    }
    if (!detalhes.children.length) detalhes = null;
    if (detalhes || folhetos) {
      corpo.appendChild(alternador(li, [detalhes, folhetos],
        texto(rotuloDosDetalhes) || "Ver detalhes", "Ocultar detalhes", false));
    }
    if (detalhes) corpo.appendChild(detalhes);
    li.appendChild(corpo);
    if (folhetos) {
      li.classList.add("obra--com-folheto");
      li.appendChild(folhetos);
    }
    return li;
  }

  function botaoVerTodos(area, rotulo, aoClicar) {
    var mais = el("button", "botao botao--contorno ver-todos", rotulo);
    mais.type = "button";
    mais.addEventListener("click", aoClicar);
    area.appendChild(mais);
  }

  function mostrarObras() {
    listaObras.textContent = "";
    if (areaMaisObras) areaMaisObras.textContent = "";
    var visiveis = obras.filter(function (o) {
      return (!filtroObras.tipo || texto(o.dados.tipo) === filtroObras.tipo) &&
             (!filtroObras.autor || texto(o.dados.autores).indexOf(filtroObras.autor) !== -1);
    });
    if (!visiveis.length) {
      listaObras.appendChild(el("li", "vazio", obras.length
        ? "Nenhuma publicação corresponde aos filtros escolhidos."
        : "As publicações do grupo aparecerão aqui."));
      return;
    }
    var limite = obrasAbertas ? 0 : limiteInicial(MAXIMO_PUBLICACOES, MAXIMO_PUBLICACOES_CELULAR);
    (limite ? visiveis.slice(0, limite) : visiveis).forEach(function (item) {
      var o = item.dados;
      var link = endereco(o.link);
      listaObras.appendChild(itemDeLista(item.ano, o.titulo, o.autores, o.tipo, o.referencia, o.descricao,
        link ? botao(texto(o.textoDoLink) || "Acessar a obra", link, { contorno: true, icone: "sair" }) : null));
    });
    if (limite && visiveis.length > limite && areaMaisObras) {
      botaoVerTodos(areaMaisObras, "Ver todas as " + visiveis.length + " publicações", function () {
        obrasAbertas = true;
        mostrarObras();
      });
    }
  }

  // Cria uma linha de filtros (“Tipo” ou “Autor”); a primeira opção mostra tudo.
  function linhaDeFiltros(rotulo, opcoes, aoEscolher) {
    var linha = el("div", "filtros__linha");
    linha.setAttribute("role", "group");
    linha.setAttribute("aria-label", "Filtrar publicações por " + rotulo.toLowerCase());
    linha.appendChild(el("span", "filtros__rotulo", rotulo));
    var botoes = el("div", "filtros__opcoes");
    opcoes.forEach(function (opcao, i) {
      var b = el("button", "filtro", opcao.texto);
      b.type = "button";
      b.setAttribute("aria-pressed", i === 0 ? "true" : "false");
      b.addEventListener("click", function () {
        botoes.querySelectorAll(".filtro").forEach(function (outro) {
          outro.setAttribute("aria-pressed", outro === b ? "true" : "false");
        });
        aoEscolher(opcao.valor);
        mostrarObras();
      });
      botoes.appendChild(b);
    });
    linha.appendChild(botoes);
    return linha;
  }

  (function () {
    // Sem obras cadastradas, a seção e o item do menu continuam ocultos.
    if (!obras.length) return;
    var secaoObras = document.getElementById("publicacoes");
    var itemObras = document.querySelector('.menu a[href="#publicacoes"]');
    if (secaoObras) secaoObras.hidden = false;
    if (itemObras) itemObras.hidden = false;

    var tipos = [];
    obras.forEach(function (o) {
      var t = texto(o.dados.tipo);
      if (t && tipos.indexOf(t) === -1) tipos.push(t);
    });
    tipos.sort(function (a, b) { return posicaoDoTipo(a) - posicaoDoTipo(b); });
    if (tipos.length > 1) {
      areaFiltros.appendChild(linhaDeFiltros("Tipo",
        [{ texto: "Todas", valor: "" }].concat(tipos.map(function (t) { return { texto: PLURAIS[t] || t, valor: t }; })),
        function (valor) { filtroObras.tipo = valor; }));
    }

    // Autores: integrantes do grupo cujo nome aparece no campo “autores” de alguma obra.
    var autores = lista(dados.membros)
      .map(function (m) { return texto(m && m.nome); })
      .filter(function (nome) {
        return nome && obras.some(function (o) { return texto(o.dados.autores).indexOf(nome) !== -1; });
      });
    if (autores.length > 1) {
      areaFiltros.appendChild(linhaDeFiltros("Autor",
        [{ texto: "Todos", valor: "" }].concat(autores.map(function (n) { return { texto: n, valor: n }; })),
        function (valor) { filtroObras.autor = valor; }));
    }
    mostrarObras();
  })();

  /* ---------- Palestras ---------------------------------------------------- */

  (function () {
    var secao = document.getElementById("palestras");
    var area = document.getElementById("palestras-lista");
    var areaMais = document.getElementById("palestras-mais");
    if (!secao || !area) return;

    var palestras = lista(dados.palestras)
      .filter(function (p) { return p && texto(p.titulo); })
      .map(function (p, i) {
        var d = lerData(p.data);
        // “dataFim” marca o último dia de um ciclo com vários encontros.
        var f = d && d.precisao === "dia" ? lerData(p.dataFim) : null;
        var fim = f && f.precisao === "dia" && f.fim > d.inicio ? f.fim : (d ? d.fim : null);
        return {
          dados: p, ordem: i,
          quando: d ? fim.getTime() : -Infinity,
          ano: d ? fim.getFullYear() : 0,
          dia: d && d.precisao === "dia" ? dataPorExtenso(d.inicio, fim) : ""
        };
      })
      .sort(function (a, b) { return b.quando - a.quando || a.ordem - b.ordem; });

    // Sem palestras cadastradas, a seção e o item do menu não aparecem.
    if (!palestras.length) {
      secao.hidden = true;
      var itemDoMenu = document.querySelector('.menu a[href="#palestras"]');
      if (itemDoMenu) itemDoMenu.hidden = true;
      return;
    }

    function mostrar(limite) {
      area.textContent = "";
      if (areaMais) areaMais.textContent = "";
      (limite ? palestras.slice(0, limite) : palestras).forEach(function (item) {
        var p = item.dados;
        var link = endereco(p.link);
        var video = /youtu\.?be|vimeo/i.test(link);
        var acao = !link ? []
          : video ? [botao(texto(p.textoDoLink) || "Assistir", link, { contorno: true, icone: "tocar", iconeAntes: true })]
          : [botao(texto(p.textoDoLink) || "Mais informações", link, { contorno: true, icone: "sair" })];
        var videos = link && video ? 1 : 0;
        // “videos” reúne várias gravações na mesma entrada, um botão para cada.
        lista(p.videos).forEach(function (v, n) {
          var endVideo = endereco(v && v.link);
          if (!endVideo) return;
          videos += 1;
          acao.push(botao(texto(v.rotulo) || "Vídeo " + (n + 1), endVideo, { contorno: true, icone: "tocar", iconeAntes: true }));
        });
        // “linkInformacoes” e “links”: páginas sobre a palestra (notícia, divulgação), como nos eventos.
        linksDoEvento(p).forEach(function (l) {
          acao.push(botao(l.texto, l.link, { contorno: true, icone: "sair" }));
        });
        // Com o dia informado, a data completa aparece antes do nome do evento.
        var quando = [item.dia, texto(p.evento)].filter(Boolean).join(" · ");
        // “programa” discrimina as participações de um mesmo evento, como nos eventos do grupo.
        area.appendChild(itemDeLista(item.ano, p.titulo, p.palestrante, "", quando, p.descricao, acao,
          p.folheto ? folhetosDoEvento(p) : null, programaDoEvento(p),
          videos > 1 ? "Ver detalhes e vídeos" : videos === 1 ? "Ver detalhes e vídeo" : "Ver detalhes"));
      });
      if (limite && palestras.length > limite && areaMais) {
        botaoVerTodos(areaMais, "Ver todas as " + palestras.length + " palestras", function () { mostrar(0); });
      }
    }
    mostrar(limiteInicial(MAXIMO_PALESTRAS, MAXIMO_PALESTRAS_CELULAR));
  })();

  /* ---------- Membros ------------------------------------------------------ */

  function iniciais(nomeCompleto) {
    var ignorar = /^(de|da|do|das|dos|e|d'|júnior|junior|jr\.?|filho|neto|sobrinho)$/i;
    var partes = texto(nomeCompleto).split(/\s+/).filter(function (p) { return p && !ignorar.test(p); });
    if (!partes.length) return "";
    var primeira = partes[0].charAt(0);
    var ultima = partes.length > 1 ? partes[partes.length - 1].charAt(0) : "";
    return (primeira + ultima).toUpperCase();
  }

  (function () {
    var area = document.getElementById("membros-lista");
    var membros = lista(dados.membros).filter(function (m) { return m && texto(m.nome); });
    if (!membros.length) {
      area.appendChild(el("p", "vazio", "A relação de membros do grupo aparecerá aqui."));
      return;
    }

    var ordem = [];
    var porGrupo = {};
    membros.forEach(function (m) {
      var g = texto(m.grupo) || "Membros";
      if (!porGrupo[g]) { porGrupo[g] = []; ordem.push(g); }
      porGrupo[g].push(m);
    });

    ordem.forEach(function (g) {
      var secao = el("section", "membros-grupo");
      secao.appendChild(el("h3", "subtitulo", g));
      var grade = el("div", "membros-grade");
      var destaque = /^coordena/i.test(g);

      porGrupo[g].forEach(function (m) {
        var cartao = el("article", "membro" + (destaque ? " membro--destaque" : ""));

        var foto = texto(m.foto);
        if (foto) {
          var img = el("img", "membro__foto");
          img.src = foto;
          img.alt = "Foto de " + texto(m.nome);
          img.loading = "lazy";
          img.width = destaque ? 112 : 64;
          img.height = destaque ? 112 : 64;
          cartao.appendChild(img);
        } else {
          var marca = el("div", "membro__iniciais", iniciais(m.nome));
          marca.setAttribute("aria-hidden", "true");
          cartao.appendChild(marca);
        }

        var corpo = el("div", "membro__corpo");
        corpo.appendChild(el("h4", "membro__nome", texto(m.nome)));
        if (texto(m.vinculo)) corpo.appendChild(el("p", "membro__vinculo", texto(m.vinculo)));
        // Resumo e links formam o “perfil”, que no celular abre com um toque.
        var perfil = el("div", "membro__detalhes");
        if (texto(m.resumo)) perfil.appendChild(el("p", "membro__resumo", texto(m.resumo)));

        var links = el("div", "membro__links");
        var lattes = endereco(m.lattes);
        if (lattes) {
          var a1 = botao("Currículo Lattes", lattes, { contorno: true, icone: "sair" });
          a1.setAttribute("aria-label", "Currículo Lattes de " + texto(m.nome));
          links.appendChild(a1);
        }
        var email = texto(m.email);
        if (email && email.indexOf("@") > 0) {
          var a2 = el("a", "", email);
          a2.href = "mailto:" + email;
          links.appendChild(a2);
        }
        if (links.children.length) perfil.appendChild(links);
        if (perfil.children.length) {
          corpo.appendChild(alternador(cartao, [perfil], "Ver perfil", "Ocultar perfil", false));
          corpo.appendChild(perfil);
        }

        cartao.appendChild(corpo);
        grade.appendChild(cartao);
      });

      secao.appendChild(grade);
      area.appendChild(secao);
    });
  })();

  /* ---------- Contato ------------------------------------------------------ */

  (function () {
    var email = texto(grupo.email);
    var link = document.getElementById("contato-email");
    if (email && email.indexOf("@") > 0) {
      link.textContent = email;
      link.href = "mailto:" + email;
    } else {
      link.parentNode.hidden = true;
      document.querySelector(".contato__chamada").hidden = true;
    }

    var dl = document.getElementById("contato-dados");
    function item(termo, conteudo) {
      var bloco = el("div");
      bloco.appendChild(el("dt", "", termo));
      var dd = el("dd");
      dd.appendChild(conteudo);
      bloco.appendChild(dd);
      dl.appendChild(bloco);
    }
    if (texto(grupo.instituicao)) item("Instituição", document.createTextNode(texto(grupo.instituicao)));
    if (texto(grupo.endereco)) item("Endereço", document.createTextNode(texto(grupo.endereco)));
    var yt = endereco(grupo.youtube);
    if (yt) {
      var a = el("a", "", texto(grupo.youtubeTexto) || "Canal no YouTube");
      a.href = yt; a.target = "_blank"; a.rel = "noopener";
      item("Vídeos", a);
    }
  })();

  /* ---------- Voltar ao topo ----------------------------------------------- */

  // O link do rodapé leva ao começo exato da página. O destino não pode ser o
  // cabeçalho: como ele acompanha a rolagem, o navegador o considera já visível
  // e a tela quase não se move.
  (function () {
    var link = document.getElementById("voltar-ao-topo");
    if (!link) return;
    link.addEventListener("click", function (evento) {
      evento.preventDefault();
      window.scrollTo(0, 0);
    });
  })();

  /* ---------- Menu (celular) e seção ativa --------------------------------- */

  (function () {
    var botaoMenu = document.getElementById("menu-botao");
    var menu = document.getElementById("menu");

    function fechar() {
      menu.classList.remove("aberto");
      botaoMenu.setAttribute("aria-expanded", "false");
    }
    botaoMenu.addEventListener("click", function () {
      var aberto = menu.classList.toggle("aberto");
      botaoMenu.setAttribute("aria-expanded", aberto ? "true" : "false");
    });
    menu.addEventListener("click", function (evento) {
      if (evento.target.tagName === "A") fechar();
    });
    document.addEventListener("keydown", function (evento) {
      if (evento.key === "Escape") fechar();
    });

    if (!("IntersectionObserver" in window)) return;
    var links = {};
    menu.querySelectorAll("a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        var a = links[entrada.target.id];
        if (a && entrada.isIntersecting) {
          Object.keys(links).forEach(function (id) { links[id].classList.remove("ativo"); });
          a.classList.add("ativo");
        }
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    Object.keys(links).forEach(function (id) {
      var secao = document.getElementById(id);
      if (secao) observador.observe(secao);
    });
  })();
})();
