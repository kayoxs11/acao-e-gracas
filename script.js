/* ==========================================================
   CULTO DE AÇÃO DE GRAÇAS — LUANE KARINE
   365 dias de gratidão
   Ano base: 2027

   Regras:
   - Antes de 01/01/2027: mostra sempre o Dia 001.
   - Em 01/01/2027: mostra o Dia 001.
   - Em 02/01/2027: mostra o Dia 002.
   - Não há botão para trocar de dia.
   - O conteúdo só muda automaticamente quando muda o dia.
   - Depois de 31/12/2027: mantém o Dia 365.
========================================================== */

/* ---------- CONFIGURAÇÕES PRINCIPAIS ---------- */

const CONFIG = {
  anoBase: 2027,
  totalDias: 365,
  dataInicio: new Date(2027, 0, 1),
  dataFim: new Date(2027, 11, 31),
  imagemTitulo: "assets/titulo-principal.png"
};

const UM_DIA_EM_MS = 1000 * 60 * 60 * 24;

let ultimoIndiceRenderizado = null;

/* ---------- DEVOCIONAIS 2027 (Janeiro: entradas manuais) ---------- */

const DEVOCIONAIS_2027 = [
  { dia: 1, diaAno: 1, diaMes: 1, mesIndex: 0, mes: "Janeiro", temaMes: "Criação, identidade e queda", livros: "Gênesis", palavra: "Princípio", titulo: "Princípio", versiculo: "No princípio, criou Deus os céus e a terra.", ref: "Gênesis 1:1", meditacao: "No princípio, Deus iniciou o grande ato da criação. Ao contemplarmos o 'princípio', lembramos que nossa existência e propósito encontram-se em quem nos criou. Que essa verdade nos conduza a viver com gratidão e responsabilidade diante do Senhor.", gratidao: "Agradeço a Deus pelo princípio de cada novo dia e pela vida que recebi como dom.", oracao: "Senhor, obrigado pelo começo; ajuda-me a viver conforme Teu desígnio. Amém." },
  { dia: 2, diaAno: 2, diaMes: 2, mesIndex: 0, mes: "Janeiro", temaMes: "Criação, identidade e queda", livros: "Gênesis", palavra: "Origem", titulo: "Origem", versiculo: "Criou Deus o homem à sua imagem, à imagem de Deus o criou.", ref: "Gênesis 1:27", meditacao: "Ao meditar na 'origem', reconhecemos que nossa identidade está enraizada no Criador. Ser imagem de Deus implica dignidade, propósito e responsabilidade diante de nossa vocação divina.", gratidao: "Sou grato por minha origem e pelo cuidado contínuo do Criador.", oracao: "Pai, revela-me minha identidade em Ti e molda meu coração segundo a Tua imagem. Amém." },
  { dia: 3, diaAno: 3, diaMes: 3, mesIndex: 0, mes: "Janeiro", temaMes: "Criação, identidade e queda", livros: "Gênesis", palavra: "Luz", titulo: "Luz", versiculo: "E disse Deus: Haja luz; e houve luz.", ref: "Gênesis 1:3", meditacao: "A 'luz' traz clareza e direção. Deus separou a luz das trevas para mostrar que há um caminho iluminado por Sua presença. Que nossa vida reflita essa luz em palavras e ações.", gratidao: "Agradeço pela luz que orienta meus passos e revela o caminho do Senhor.", oracao: "Ilumina meu entendimento, Senhor, para que eu ande em verdade e clareza. Amém." },
  { dia: 4, diaAno: 4, diaMes: 4, mesIndex: 0, mes: "Janeiro", temaMes: "Criação, identidade e queda", livros: "Gênesis", palavra: "Separação", titulo: "Separação", versiculo: "E separou Deus a luz das trevas.", ref: "Gênesis 1:4", meditacao: "A separação operada por Deus mostra propósito e ordem. Ao reconhecer limites e distinções, aprendemos a viver em harmonia com a criação e com o desejo do Senhor para nossas vidas.", gratidao: "Obrigado por estabelecer limites que me protegem e orientam.", oracao: "Senhor, ajuda-me a discernir o que devo guardar e o que devo deixar ir. Amém." },
  { dia: 5, diaAno: 5, diaMes: 5, mesIndex: 0, mes: "Janeiro", temaMes: "Criação, identidade e queda", livros: "Gênesis", palavra: "Ordem", titulo: "Ordem", versiculo: "Deus fez o firmamento e separou as águas debaixo do firmamento das águas de cima.", ref: "Gênesis 1:7", meditacao: "A 'ordem' da criação nos lembra que o Deus que agir é também um Deus de sabedoria. Em meio ao caos, Ele traz estrutura. Confiar nessa ordem fortalece nossa fé.", gratidao: "Sou grato pela ordem que Deus insere na vida e nos processos.", oracao: "Pai, ajuda-me a confiar na Tua sabedoria e a viver em paz com a ordem que estabeleces. Amém." },
  { dia: 6, diaAno: 6, diaMes: 6, mesIndex: 0, mes: "Janeiro", temaMes: "Criação, identidade e queda", livros: "Gênesis", palavra: "Beleza", titulo: "Beleza", versiculo: "Viu Deus tudo quanto fizera, e eis que era muito bom.", ref: "Gênesis 1:31", meditacao: "A criação revela a beleza intencional de Deus. Reconhecer essa beleza cultiva gratidão e reverência diante do Criador que forma com propósito.", gratidao: "Agradeço pela beleza presente na criação e na vida ao meu redor.", oracao: "Senhor, abre meus olhos para ver a beleza que Tu colocaste no mundo. Amém." },
  { dia: 7, diaAno: 7, diaMes: 7, mesIndex: 0, mes: "Janeiro", temaMes: "Criação, identidade e queda", livros: "Gênesis", palavra: "Vida", titulo: "Vida", versiculo: "E formou o Senhor Deus o homem do pó da terra e soprou em suas narinas o fôlego da vida.", ref: "Gênesis 2:7", meditacao: "A 'vida' é um dom precioso. Cada respiração é testemunho do cuidado do Criador. Vivamos com responsabilidade, revestidos de gratidão por esse presente.", gratidao: "Obrigado, Senhor, pela vida que me concedes a cada manhã.", oracao: "Sustenta-me em vida e usa-me para Teu propósito. Amém." },
  { dia: 8, diaAno: 8, diaMes: 8, mesIndex: 0, mes: "Janeiro", temaMes: "Criação, identidade e queda", livros: "Gênesis", palavra: "Imagem", titulo: "Imagem", versiculo: "Criou Deus o homem à sua imagem, à imagem de Deus o criou.", ref: "Gênesis 1:27", meditacao: "Ser criado à imagem de Deus confere dignidade e propósito. Reflitamos sobre como nossas atitudes espelham o caráter do Criador no mundo.", gratidao: "Gratidão por ser criado à imagem de Deus, com valor e vocação.", oracao: "Que minha vida reflita a Tua imagem, Senhor. Amém." },
  { dia: 9, diaAno: 9, diaMes: 9, mesIndex: 0, mes: "Janeiro", temaMes: "Criação, identidade e queda", livros: "Gênesis", palavra: "Identidade", titulo: "Identidade", versiculo: "Conhece, pois, o teu próprio homem, e procura viver conforme a verdade.", ref: "(meditação refletiva)", meditacao: "Nossa identidade encontra-se no Senhor. Ao olhar para as Escrituras, descobrimos quem somos chamados a ser: filhos, servos e testemunhas da graça.", gratidao: "Agradeço por me ajudar a descobrir minha identidade em Ti.", oracao: "Senhor, guia-me para viver plenamente na identidade que Tu me deste. Amém." },
  { dia: 10, diaAno: 10, diaMes: 10, mesIndex: 0, mes: "Janeiro", temaMes: "Criação, identidade e queda", livros: "Gênesis", palavra: "Jardim", titulo: "Jardim", versiculo: "E plantou o Senhor Deus um jardim no Éden, do lado oriental; e pôs ali o homem que tinha formado.", ref: "Gênesis 2:8", meditacao: "O 'jardim' lembra o cuidado de Deus ao proporcionar um lugar de comunhão e sustento. Que aprenda a cultivar um coração disponível à presença divina.", gratidao: "Grato pelo lugar de cuidado e intimidade que Deus proporciona.", oracao: "Ensina-me a cultivar um coração que Te acolha e cuide do que Tu confiaste. Amém." },
  { dia: 11, diaAno: 11, diaMes: 11, mesIndex: 0, mes: "Janeiro", temaMes: "Criação, identidade e queda", livros: "Gênesis", palavra: "Presença", titulo: "Presença", versiculo: "E andava o Senhor Deus no jardim à tarde.", ref: "Gênesis 3:8", meditacao: "A presença de Deus é o ambiente onde floresce a vida. Buscar essa presença é priorizar comunhão acima de desempenho.", gratidao: "Obrigado pela presença que nos acompanha mesmo nos dias difíceis.", oracao: "Que eu reconheça e deseje a Tua presença mais do que qualquer outra coisa. Amém." },
  { dia: 12, diaAno: 12, diaMes: 12, mesIndex: 0, mes: "Janeiro", temaMes: "Criação, identidade e queda", livros: "Gênesis", palavra: "Descanso", titulo: "Descanso", versiculo: "Deus abençoou o sétimo dia e o santificou; porque nele descansou de toda a sua obra.", ref: "Gênesis 2:3", meditacao: "O descanso é parte do design divino. Ele nos lembra que a confiança em Deus nos libera da pressão de produzir sem limites.", gratidao: "Agradeço pelo descanso que renova meu corpo e meu espírito.", oracao: "Ensina-me a descansar em Ti e reconhecer Teu cuidado constante. Amém." },
  { dia: 13, diaAno: 13, diaMes: 13, mesIndex: 0, mes: "Janeiro", temaMes: "Criação, identidade e queda", livros: "Gênesis", palavra: "Vocação", titulo: "Vocação", versiculo: "E chamou Deus ao homem e lhe disse: Frutificai e multiplicai-vos; enchei a terra.", ref: "Gênesis 1:28", meditacao: "A vocação revela propósito. Cada pessoa tem um chamado que contribui para o bem comum e para a glorificação do Criador.", gratidao: "Obrigado pelo chamado que me coloca a serviço do Teu Reino.", oracao: "Senhor, revela-me e confirma minha vocação segundo Teu coração. Amém." },
  { dia: 14, diaAno: 14, diaMes: 14, mesIndex: 0, mes: "Janeiro", temaMes: "Criação, identidade e queda", livros: "Gênesis", palavra: "Comunhão", titulo: "Comunhão", versiculo: "E criou Deus o homem à sua imagem; macho e fêmea os criou; e ambos foram para comunhão.", ref: "Gênesis (refletiva)", meditacao: "Comunhão é essencial para o florescimento humano. Deus nos criou para nos relacionarmos com Ele e com os outros de forma restauradora.", gratidao: "Sou grato pelas pessoas que Deus colocou ao meu redor para caminhar comigo.", oracao: "Mantém-me fiel nas relações e ensina-me a amar como Tu amas. Amém." },
  { dia: 15, diaAno: 15, diaMes: 15, mesIndex: 0, mes: "Janeiro", temaMes: "Criação, identidade e queda", livros: "Gênesis", palavra: "Liberdade", titulo: "Liberdade", versiculo: "Deus deu ao homem domínio sobre a terra e liberdade para cultivar.", ref: "(Gênesis reflexivo)", meditacao: "A liberdade é presente de Deus que convoca responsabilidade. Usada com sabedoria, reflete a vontade do Criador.", gratidao: "Obrigado por liberdade que me permite escolher servir a Ti.", oracao: "Dá-me sabedoria para viver livre e responsável diante de Ti. Amém." },
  { dia: 16, diaAno: 16, diaMes: 16, mesIndex: 0, mes: "Janeiro", temaMes: "Criação, identidade e queda", livros: "Gênesis", palavra: "Escolha", titulo: "Escolha", versiculo: "Escolhei hoje a quem servireis.", ref: "(apelo bíblico)", meditacao: "Escolhas moldam destinos. Que cada decisão seja orientada pela sabedoria e pela busca da vontade de Deus.", gratidao: "Agradeço pelo livre-arbítrio e pelas oportunidades de escolher o bem.", oracao: "Senhor, guia minhas escolhas e faze-as alinhadas contigo. Amém." },
  { dia: 17, diaAno: 17, diaMes: 17, mesIndex: 0, mes: "Janeiro", temaMes: "Criação, identidade e queda", livros: "Gênesis", palavra: "Queda", titulo: "Queda", versiculo: "Porque todos pecaram e destituídos estão da glória de Deus.", ref: "Romanos 3:23", meditacao: "A queda nos lembra de nossa fragilidade e da necessidade de redenção. Entretanto, a esperança encontra-se na promessa de restauração.", gratidao: "Obrigado pela graça que cobre minhas falhas e me chama ao arrependimento.", oracao: "Pai, perdoa-me e renova meu coração segundo a Tua vontade. Amém." },
  { dia: 18, diaAno: 18, diaMes: 18, mesIndex: 0, mes: "Janeiro", temaMes: "Criação, identidade e queda", livros: "Gênesis", palavra: "Vergonha", titulo: "Vergonha", versiculo: "Cobriu-se deles folhas de figueira.", ref: "Gênesis 3:7", meditacao: "A vergonha é consequência da separação de Deus, mas a restauração é possível pela graça. Que haja humildade para confessar e buscar perdão.", gratidao: "Agradeço pela possibilidade de ser restaurado quando me aproximo de Deus.", oracao: "Senhor, remove minha vergonha e enche-me com a certeza do Teu perdão. Amém." },
  { dia: 19, diaAno: 19, diaMes: 19, mesIndex: 0, mes: "Janeiro", temaMes: "Criação, identidade e queda", livros: "Gênesis", palavra: "Graça", titulo: "Graça", versiculo: "Abençoou o Senhor a sua criação com graça e misericórdia.", ref: "(tema bíblico)", meditacao: "A graça nos alcança mesmo quando falhamos. Ela é favor imerecido que transforma corações e conduz à vida nova.", gratidao: "Obrigado pela graça que me alcança e me sustenta.", oracao: "Que eu viva na Tua graça e a estenda aos outros. Amém." },
  { dia: 20, diaAno: 20, diaMes: 20, mesIndex: 0, mes: "Janeiro", temaMes: "Criação, identidade e queda", livros: "Gênesis", palavra: "Promessa", titulo: "Promessa", versiculo: "Porei inimizade entre ti e a mulher, entre a tua descendência e o seu descendente.", ref: "Gênesis 3:15", meditacao: "Mesmo após a queda, Deus estabelece promessas que apontam para redenção. Seguir a promessa é confiar no agir soberano do Senhor.", gratidao: "Agradeço pelas promessas que me seguram nas horas de incerteza.", oracao: "Ajuda-me a confiar nas Tuas promessas até a consumação de todas as coisas. Amém." },
  { dia: 21, diaAno: 21, diaMes: 21, mesIndex: 0, mes: "Janeiro", temaMes: "Criação, identidade e queda", livros: "Gênesis", palavra: "Cuidado", titulo: "Cuidado", versiculo: "O Senhor cuida de todas as Suas obras.", ref: "(salmos e reflexões)", meditacao: "O cuidado divino acompanha cada etapa da vida. Reconhecer esse cuidado gera confiança e descanso no coração do crente.", gratidao: "Obrigado pelo cuidado que me sustenta e protege.", oracao: "Que eu confie no Teu cuidado e entregue minhas preocupações a Ti. Amém." },
  { dia: 22, diaAno: 22, diaMes: 22, mesIndex: 0, mes: "Janeiro", temaMes: "Criação, identidade e queda", livros: "Gênesis", palavra: "Oferta", titulo: "Oferta", versiculo: "Traga uma oferta e ofereça-a com alegria.", ref: "(princípio bíblico)", meditacao: "A postura de oferta revela coração disposto a servir e repartir. Que nossa generosidade seja expressão de gratidão a Deus.", gratidao: "Agradeço pela oportunidade de ofertar em serviço e adoração.", oracao: "Transforma meu coração para ofertar com alegria e amor. Amém." },
  { dia: 23, diaAno: 23, diaMes: 23, mesIndex: 0, mes: "Janeiro", temaMes: "Criação, identidade e queda", livros: "Gênesis", palavra: "Fé", titulo: "Fé", versiculo: "Ora, a fé é a certeza das coisas que se esperam, e a convicção de fatos que se não veem.", ref: "Hebreus 11:1", meditacao: "A fé nos mantém firmes quando as circunstâncias são incertas. Ela nos permite olhar além do presente e confiar no agir de Deus.", gratidao: "Grato pela fé que me sustenta nas adversidades.", oracao: "Fortalece minha fé para confiar em Ti em todas as coisas. Amém." },
  { dia: 24, diaAno: 24, diaMes: 24, mesIndex: 0, mes: "Janeiro", temaMes: "Criação, identidade e queda", livros: "Gênesis", palavra: "Aliança", titulo: "Aliança", versiculo: "Estabelecerei a minha aliança entre mim e vós.", ref: "(promessa bíblica)", meditacao: "A aliança revela compromisso duradouro de Deus para conosco. Viver à luz da aliança traz segurança e propósito.", gratidao: "Obrigado pela aliança que me conecta ao Senhor e à Sua fidelidade.", oracao: "Firme meu coração na confiança da Tua aliança. Amém." },
  { dia: 25, diaAno: 25, diaMes: 25, mesIndex: 0, mes: "Janeiro", temaMes: "Criação, identidade e queda", livros: "Gênesis", palavra: "Obediência", titulo: "Obediência", versiculo: "Se me ouvires e guardares os meus mandamentos, tu serás abençoado.", ref: "(convite bíblico)", meditacao: "Obediência é resposta de confiança a Deus. Ela gera bênção e revela que confiamos no Seu caminho para nós.", gratidao: "Agradeço pela oportunidade de obedecer e crescer em maturidade espiritual.", oracao: "Concede-me força para obedecer com alegria e humildade. Amém." },
  { dia: 26, diaAno: 26, diaMes: 26, mesIndex: 0, mes: "Janeiro", temaMes: "Criação, identidade e queda", livros: "Gênesis", palavra: "Espera", titulo: "Espera", versiculo: "Espera no Senhor, anima-te, e ele fortalecerá o teu coração.", ref: "(encorajamento bíblico)", meditacao: "A espera ativa é um lugar de formação. Enquanto esperamos, Deus opera em nosso interior e nos prepara para o próximo passo.", gratidao: "Grato pelo tempo de espera que me molda conforme a vontade de Deus.", oracao: "Ensina-me a esperar com paciência e fé em Ti. Amém." },
  { dia: 27, diaAno: 27, diaMes: 27, mesIndex: 0, mes: "Janeiro", temaMes: "Criação, identidade e queda", livros: "Gênesis", palavra: "Chamada", titulo: "Chamada", versiculo: "Vim para que tenham vida e a tenham com abundância.", ref: "João 10:10", meditacao: "A chamada de Deus é convite para viver em plenitude. Respondamos com confiança, sabendo que Ele dá o necessário para o cumprimento do chamado.", gratidao: "Obrigado por me chamar e prover o caminho para obedecer.", oracao: "Faze-me sensível à Tua chamada e pronto para obedecer. Amém." },
  { dia: 28, diaAno: 28, diaMes: 28, mesIndex: 0, mes: "Janeiro", temaMes: "Criação, identidade e queda", livros: "Gênesis", palavra: "Peregrinação", titulo: "Peregrinação", versiculo: "Porque não temos aqui cidade permanente, mas buscamos a vindoura.", ref: "Hebreus 13:14", meditacao: "A vida é jornada. A peregrinação nos lembra que somos estrangeiros na terra, aguardando a consumação da promessa divina.", gratidao: "Sou grato pelos passos que me conduzem mais perto do Senhor.", oracao: "Sustenta-me enquanto caminho e conserva meu olhar nas coisas do alto. Amém." },
  { dia: 29, diaAno: 29, diaMes: 29, mesIndex: 0, mes: "Janeiro", temaMes: "Criação, identidade e queda", livros: "Gênesis", palavra: "Providência", titulo: "Providência", versiculo: "Meu Deus suprirá todas as vossas necessidades segundo as suas riquezas em glória em Cristo Jesus.", ref: "Filipenses 4:19", meditacao: "A providência de Deus trabalha mesmo quando não a vemos. Confiar nisso nos dá paz em meio às necessidades.", gratidao: "Agradeço pela provisão fiel do Senhor em minha vida.", oracao: "Confio que Tu proverás segundo Tua vontade e tempo. Amém." },
  { dia: 30, diaAno: 30, diaMes: 30, mesIndex: 0, mes: "Janeiro", temaMes: "Criação, identidade e queda", livros: "Gênesis", palavra: "Reconciliação", titulo: "Reconciliação", versiculo: "...", ref: "(tema bíblico)", meditacao: "A reconciliação é obra que Deus realiza ao aproximar o que foi separado. Que vivamos como agentes de reconciliação onde estamos.", gratidao: "Grato pela reconciliação que tenho em Cristo.", oracao: "Faz-me instrumento de reconciliação e paz. Amém." },
  { dia: 31, diaAno: 31, diaMes: 31, mesIndex: 0, mes: "Janeiro", temaMes: "Criação, identidade e queda", livros: "Gênesis", palavra: "Bênção", titulo: "Bênção", versiculo: "E abençoou Deus a semente e tudo quanto fez.", ref: "(saudação de bênção)", meditacao: "Encerramos Janeiro lembrando que toda bênção procede do Senhor. Que o reconhecimento dessa verdade nos conduza a viver agradecidos e generosos.", gratidao: "Agradeço pela bênção que me sustenta e orienta.", oracao: "Recebe, Senhor, minha gratidão e usa-me para abençoar outros. Amém." }
];

/* ---------- CÁLCULO DO DIA CORRETO ---------- */

function removerHorario(data) {
  return new Date(data.getFullYear(), data.getMonth(), data.getDate());
}

function obterIndiceDevocional(dataAtual = new Date()) {
  const hoje = removerHorario(dataAtual);
  const inicio = removerHorario(CONFIG.dataInicio);
  const fim = removerHorario(CONFIG.dataFim);

  if (hoje < inicio) {
    return 0;
  }

  if (hoje > fim) {
    return CONFIG.totalDias - 1;
  }

  const diferenca = hoje.getTime() - inicio.getTime();
  const indice = Math.floor(diferenca / UM_DIA_EM_MS);

  return Math.min(Math.max(indice, 0), CONFIG.totalDias - 1);
}

function obterDataDoDevocional(devocional) {
  return new Date(CONFIG.anoBase, devocional.mesIndex, devocional.diaMes);
}

function formatarData(data) {
  return data.toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

function formatarDia(numero) {
  return String(numero).padStart(3, "0");
}

/* ---------- SEGURANÇA PARA INSERIR TEXTOS NO HTML ---------- */

function textoSeguro(valor) {
  return String(valor)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function textoComQuebras(valor) {
  return textoSeguro(valor).replaceAll("\n", "<br>");
}

/* ---------- RENDERIZAÇÃO COMPLETA PELO JAVASCRIPT ---------- */

function renderizarAplicacao() {
  const app = document.getElementById("app");

  if (!app) {
    console.error("Elemento #app não encontrado no HTML.");
    return;
  }

  const indice = obterIndiceDevocional();
  const devocional = DEVOCIONAIS_2027[indice];
  const dataDevocional = obterDataDoDevocional(devocional);

  ultimoIndiceRenderizado = indice;

  app.innerHTML = `
    <div class="page-shell">

      <div class="top-glow"></div>

      <header class="site-header">

        <p class="eyebrow">365 dias de gratidão</p>

        <div class="title-image-wrapper">
          <img
            src="${CONFIG.imagemTitulo}"
            alt="Culto de Ação de Graças Luane Karine"
            class="title-image"
          />
        </div>

        <p class="header-description">
          Uma jornada devocional pela história redentora da Bíblia, do Gênesis ao Apocalipse,
          celebrando a fidelidade de Deus em cada estação da vida.
        </p>

      </header>

      <div class="soft-divider"></div>

      <main class="daily-container">

        <article class="devotional-card">

          <div class="card-top">

            <div class="day-pill">
              <span>Dia ${formatarDia(devocional.diaAno)}</span>
              <small>de ${CONFIG.totalDias}</small>
            </div>

            <div class="month-info">
              <span>${textoSeguro(devocional.mes)}</span>
              <small>${textoSeguro(devocional.temaMes)}</small>
            </div>

          </div>

          <section class="journey-strip">
            <p>Jornada bíblica</p>
            <strong>${textoSeguro(devocional.livros)}</strong>
          </section>

          <section class="devotional-heading">
            <p class="section-kicker">Palavra do dia</p>
            <h1>${textoSeguro(devocional.titulo)}</h1>
          </section>

          <section class="verse-section">
            <p class="section-title">Versículo base</p>

            <div class="verse-box">
              <p>“${textoSeguro(devocional.versiculo)}”</p>
              <span>${textoSeguro(devocional.ref)}</span>
            </div>
          </section>

          <section class="meditation-section">
            <p class="section-title">Meditação</p>

            <p id="meditation-text">
              ${textoComQuebras(devocional.meditacao)}
            </p>
          </section>

          <section class="gratitude-box">
            <p class="gratitude-label">Motivo de gratidão</p>

            <p id="gratitude-text">
              ${textoSeguro(devocional.gratidao)}
            </p>
          </section>

          <section class="prayer-box">
            <p class="prayer-label">Oração de gratidão</p>

            <p id="prayer-text">
              ${textoSeguro(devocional.oracao)}
            </p>
          </section>

          <section class="memory-box">
            <p class="memory-small">Lembrança do</p>
            <h2>Culto de Ação de Graças</h2>
            <p class="memory-name">Luane Karine</p>
          </section>

        </article>

      </main>

      <footer class="site-footer">
        <p class="footer-date">
          ${formatarData(dataDevocional)}
        </p>
      </footer>

    </div>
  `;
}

/* ---------- ATUALIZAÇÃO AUTOMÁTICA AO VIRAR O DIA ---------- */

function iniciarVerificacaoDeDia() {
  setInterval(() => {
    const indiceAtual = obterIndiceDevocional();

    if (indiceAtual !== ultimoIndiceRenderizado) {
      renderizarAplicacao();
    }
  }, 60 * 1000);
}

/* ---------- INICIALIZAÇÃO ---------- */

document.addEventListener("DOMContentLoaded", () => {
  renderizarAplicacao();
  iniciarVerificacaoDeDia();
});