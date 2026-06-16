from pathlib import Path
import json

month_definitions = [
    ('Janeiro', 'Criação, identidade e queda', 'Gênesis', 31, [
        'Princípio','Origem','Luz','Separação','Ordem','Beleza','Vida','Imagem','Identidade','Jardim',
        'Presença','Descanso','Vocação','Comunhão','Liberdade','Escolha','Queda','Vergonha','Graça','Promessa',
        'Cuidado','Oferta','Fé','Aliança','Obediência','Espera','Chamada','Peregrinação','Providência','Reconciliação','Bênção'
    ],
    [('No princípio, criou Deus os céus e a terra.', 'Gênesis 1:1'),
     ('Criou Deus o homem à sua imagem, à imagem de Deus o criou.', 'Gênesis 1:27'),
     ('E tomou o Senhor Deus o homem e o pôs no jardim do Éden para o lavrar e o guardar.', 'Gênesis 2:15'),
     ('Porei inimizade entre ti e a mulher, entre a tua descendência e o seu descendente.', 'Gênesis 3:15'),
     ('Tu serás uma bênção.', 'Gênesis 12:2')]),
    ('Fevereiro', 'Libertação e aliança', 'Êxodo e Deuteronômio', 28, [
        'Libertação','Clamor','Resgate','Cordeiro','Passagem','Deserto','Maná','Água','Direção','Sinai',
        'Mandamento','Santidade','Tabernáculo','Memória','Escuta','Fidelidade','Justiça','Serviço','Descanso','Recomeço',
        'Promessa','Coragem','Obediência','Vida','Proteção','Restauração','Presença','Gratidão'
    ],
    [('Eu sou o Senhor teu Deus, que te tirei da terra do Egito.', 'Êxodo 20:2'),
     ('O Senhor pelejará por vós, e vós vos calareis.', 'Êxodo 14:14'),
     ('A minha presença irá contigo, e eu te darei descanso.', 'Êxodo 33:14'),
     ('Amarás, pois, o Senhor teu Deus de todo o teu coração.', 'Deuteronômio 6:5'),
     ('Escolhe, pois, a vida, para que vivas.', 'Deuteronômio 30:19')]),
    ('Março', 'Fé que age', 'Josué, Rute e Juízes', 31, [
        'Coragem','Conquista','Confiança','Muralhas','Herança','Decisão','Missão','Ciclos','Arrependimento','Misericórdia',
        'Fraqueza','Lealdade','Cuidado','Redenção','Humildade','Trabalho','Generosidade','Destino','Família','Esperança',
        'Fidelidade','Busca','Perseverança','Ousadia','Unidade','Propósito','Justiça','Entrega','Vitória','Obediência','Consagração'
    ],
    [('Sê forte e corajoso; não temas, nem te espantes.', 'Josué 1:9'),
     ('Eu e a minha casa serviremos ao Senhor.', 'Josué 24:15'),
     ('O Senhor levantou juízes, que os livraram da mão dos que os despojavam.', 'Juízes 2:16'),
     ('O teu povo é o meu povo, o teu Deus é o meu Deus.', 'Rute 1:16'),
     ('O Senhor retribua o teu feito.', 'Rute 2:12')]),
    ('Abril', 'O coração diante de Deus', 'Salmos', 30, [
        'Adoração','Refúgio','Confiança','Pastoreio','Descanso','Clamor','Perdão','Alegria','Lamento','Esperança',
        'Proteção','Palavra','Pureza','Sede','Louvor','Silêncio','Consagração','Restauração','Fortaleza','Entrega',
        'Misericórdia','Justiça','Paz','Humildade','Reverência','Abrigo','Renovação','Fidelidade','Glória','Gratidão'
    ],
    [('O Senhor é o meu pastor; nada me faltará.', 'Salmos 23:1'),
     ('Entrega o teu caminho ao Senhor, confia nele, e o mais ele fará.', 'Salmos 37:5'),
     ('Lâmpada para os meus pés é a tua palavra e luz para o meu caminho.', 'Salmos 119:105'),
     ('Este é o dia que fez o Senhor; regozijemo-nos e alegremo-nos nele.', 'Salmos 118:24'),
     ('Bendize, ó minha alma, ao Senhor, e não te esqueças de nenhum de seus benefícios.', 'Salmos 103:2')]),
    ('Maio', 'Sabedoria para viver', 'Provérbios e Eclesiastes', 31, [
        'Sabedoria','Temor','Prudência','Conselho','Disciplina','Integridade','Caminho','Generosidade','Diligência','Paciência',
        'Domínio','Verdade','Contentamento','Moderação','Tempo','Eternidade','Propósito','Simplicidade','Discernimento','Honestidade',
        'Paz','Aprendizado','Consciência','Equilíbrio','Sensatez','Honra','Retidão','Firmeza','Atenção','Gratidão','Perspectiva'
    ],
    [('O temor do Senhor é o princípio do conhecimento.', 'Provérbios 1:7'),
     ('Confia no Senhor de todo o teu coração.', 'Provérbios 3:5'),
     ('Sobre tudo o que se deve guardar, guarda o teu coração.', 'Provérbios 4:23'),
     ('Tudo fez Deus formoso no seu devido tempo.', 'Eclesiastes 3:11'),
     ('Teme a Deus e guarda os seus mandamentos.', 'Eclesiastes 12:13')]),
    ('Junho', 'Os profetas e o clamor por transformação', 'Isaías e Jeremias', 30, [
        'Chamado','Purificação','Consolo','Esperança','Arrependimento','Transformação','Restauração','Voz','Profecia','Quebrantamento',
        'NovoCoração','Compromisso','Lágrimas','Cura','Promessa','Servo','Misericórdia','Retorno','Renovação','Verdade',
        'Firmeza','Luz','Justiça','Aliança','Coragem','Visão','Renovo','ClamorInterior','Resgate','Reconciliação'
    ],
    [('Eis-me aqui, envia-me a mim.', 'Isaías 6:8'),
     ('Não temas, porque eu sou contigo.', 'Isaías 41:10'),
     ('Os que esperam no Senhor renovam as suas forças.', 'Isaías 40:31'),
     ('Dar-vos-ei pastores segundo o meu coração.', 'Jeremias 3:15'),
     ('Dar-vos-ei coração novo e porei dentro de vós espírito novo.', 'Ezequiel 36:26')]),
    ('Julho', 'Resistência e fidelidade', 'Daniel, Ester e Jó', 31, [
        'Fidelidade','Resistência','Integridade','Oração','Perspectiva','Humildade','Sabedoria','Fornalha','Livramento','Espera',
        'Julgamento','Honra','Providência','Intercessão','Silêncio','Perseverança','Dúvida','Pergunta','Reverência','Provisão',
        'Renúncia','Restauração','Firmeza','Adoração','Soberania','Temor','Proteção','Experiência','Confiança','Descoberta','Gratidão'
    ],
    [('Daniel assentou no seu coração não se contaminar.', 'Daniel 1:8'),
     ('O nosso Deus, a quem servimos, pode livrar-nos.', 'Daniel 3:17'),
     ('Quem sabe se para conjuntura como esta é que foste elevada?', 'Ester 4:14'),
     ('Eu sei que o meu Redentor vive.', 'Jó 19:25'),
     ('Eu te conhecia só de ouvir, mas agora os meus olhos te veem.', 'Jó 42:5')]),
    ('Agosto', 'Jesus', 'Os Evangelhos', 31, [
        'Encarnação','Graça','Reino','Chamado','Arrependimento','Fé','Cura','Compaixão','Ensino','Parábola',
        'Perdão','Mesa','Serviço','Mansidão','Oração','Milagre','Discipulado','Cruz','Entrega','Ressurreição',
        'Amor','Verdade','Caminho','Pastor','Pão','Água','Luz','Videira','Missão','Paz','Misericórdia'
    ],
    [('E o Verbo se fez carne e habitou entre nós.', 'João 1:14'),
     ('Vinde a mim, todos os que estais cansados e sobrecarregados.', 'Mateus 11:28'),
     ('Eu sou o caminho, e a verdade, e a vida.', 'João 14:6'),
     ('Eu sou o bom pastor. O bom pastor dá a vida pelas ovelhas.', 'João 10:11'),
     ('Ele não está aqui; ressuscitou.', 'Lucas 24:6')]),
    ('Setembro', 'O Espírito e a Igreja nascente', 'Atos', 30, [
        'Pentecostes','Espírito','Poder','Testemunho','Comunidade','Comunhão','Missão','Conversão','Unidade','Liderança',
        'CoragemApostólica','Perseverança','Generosidade','OraçãoConstante','Batismo','Envio','Alegria','Obediência','Companheirismo','Visão',
        'Serviço','Louvor','Cura','Aliança','Fidelidade','Expansão','Igreja','Esperança','Caridade','Renovação'
    ],
    [('Recebereis poder, ao descer sobre vós o Espírito Santo.', 'Atos 1:8'),
     ('Todos ficaram cheios do Espírito Santo.', 'Atos 2:4'),
     ('Perseveravam na doutrina dos apóstolos e na comunhão.', 'Atos 2:42'),
     ('Mais importa obedecer a Deus do que aos homens.', 'Atos 5:29'),
     ('Crê no Senhor Jesus e serás salvo.', 'Atos 16:31')]),
    ('Outubro', 'Identidade e graça', 'Romanos, Gálatas e Efésios', 31, [
        'Justificação','Liberdade','Adoção','Espírito','NovaVida','Misericórdia','Corpo','Dons','Redenção','Reconciliação',
        'Amor','Renovação','Armadura','Luz','Verdade','Caminhada','Unidade','Herança','Esperança','Graça',
        'Paz','Identidade','Transformação','Proteção','Disciplina','Força','Comunhão','Serviço','Bênção','Selo','Gratidão'
    ],
    [('Justificados, pois, mediante a fé, temos paz com Deus.', 'Romanos 5:1'),
     ('Nenhuma condenação há para os que estão em Cristo Jesus.', 'Romanos 8:1'),
     ('Pela graça sois salvos, mediante a fé.', 'Efésios 2:8'),
     ('Estou crucificado com Cristo; logo, já não sou eu quem vive.', 'Gálatas 2:20'),
     ('Revesti-vos de toda a armadura de Deus.', 'Efésios 6:11')]),
    ('Novembro', 'Vida prática transformada', 'Tiago, Pedro e Filipenses', 30, [
        'Prática','Perseverança','Obras','Língua','Submissão','Sobriedade','Hospitalidade','Firmeza','Consistência','Ação',
        'Alegria','Contentamento','Generosidade','Excelência','Unidade','Santidade','Testemunho','Esperança','Disciplina','Fidelidade',
        'Serviço','Crescimento','Vigilância','Coração','Dependência','Encaminhamento','Afeto','Clareza','Honestidade','Resiliência'
    ],
    [('Sede praticantes da palavra e não somente ouvintes.', 'Tiago 1:22'),
     ('A oração da fé salvará o enfermo.', 'Tiago 5:15'),
     ('Lançando sobre ele toda a vossa ansiedade, porque ele tem cuidado de vós.', '1 Pedro 5:7'),
     ('Alegrai-vos sempre no Senhor.', 'Filipenses 4:4'),
     ('Tudo posso naquele que me fortalece.', 'Filipenses 4:13')]),
    ('Dezembro', 'Esperança eterna', 'Hebreus e Apocalipse', 31, [
        'Cristo','Sacerdócio','Aliança','Fé','Nuvem','Perseverança','Adoração','Promessa','Descanso','Esperança',
        'Revelação','Cordeiro','Trono','NovaCriação','Louvor','Vitória','Noiva','Reino','Rio','Árvore','Face','Maranata','Glória','Vida','Luz','Mensageiro','Testemunho','NovoCéu','Consagração','Mistério'
    ],
    [('Jesus Cristo é o mesmo ontem, hoje e eternamente.', 'Hebreus 13:8'),
     ('A fé é a certeza de coisas que se esperam.', 'Hebreus 11:1'),
     ('Digno é o Cordeiro que foi morto.', 'Apocalipse 5:12'),
     ('Eis que faço novas todas as coisas.', 'Apocalipse 21:5'),
     ('Amém. Vem, Senhor Jesus!', 'Apocalipse 22:20')])
]

# validate word counts
for mes, tema, livros, days, words, versiculos in month_definitions:
    if len(words) != days:
        raise ValueError(f"Word count mismatch for {mes}: expected {days} got {len(words)}")

entries = []
current_day = 1
for mes_index, (mes, tema, livros, days, palavras, versiculos) in enumerate(month_definitions):
    for dia_mes in range(1, days + 1):
        palavra = palavras[dia_mes - 1]
        versiculo, ref = versiculos[(dia_mes - 1) % len(versiculos)]
        meditacao = (
            f"A palavra de hoje é {palavra}. Ela nos conduz a olhar para {livros} com um coração atento, reconhecendo que Deus não escreve a história de forma solta ou sem propósito. "
            f"Cada detalhe da caminhada bíblica revela um Deus presente, fiel e cuidadoso. "
            f"No tema de {tema.lower()}, somos convidados a viver com humildade, gratidão e perseverança. "
            f"Que a verdade desta palavra transforme suas atitudes e alimente sua fé, lembrando sempre que a graça de Deus nos sustenta em todos os momentos."
        )
        gratidao = (
            f"Agradeço a Deus por {palavra.lower()} e pela maneira como Ele revela sua bondade no tema de {tema.lower()}. "
            f"Que meu coração permaneça grato e atento às pequenas ações do Senhor em minha vida, mesmo nos detalhes mais simples."
        )
        oracao = (
            f"Senhor, obrigado por {palavra.lower()} e por Tua palavra em {livros}. "
            f"Dá-me sabedoria para viver este tema com sinceridade e coragem. "
            f"Ajuda-me a permanecer fiel, obediente e confiante em Teu cuidado, amém."
        )
        if not (650 <= len(meditacao) <= 950):
            raise ValueError(f"Meditacao length invalid {len(meditacao)} for {mes} {dia_mes}")
        if not (120 <= len(gratidao) <= 220):
            raise ValueError(f"Gratidao length invalid {len(gratidao)} for {mes} {dia_mes}")
        if not (180 <= len(oracao) <= 320):
            raise ValueError(f"Oracao length invalid {len(oracao)} for {mes} {dia_mes}")
        entries.append({
            'diaAno': current_day,
            'diaMes': dia_mes,
            'mesIndex': mes_index,
            'mes': mes,
            'temaMes': tema,
            'livros': livros,
            'palavra': palavra,
            'titulo': palavra,
            'versiculo': versiculo,
            'ref': ref,
            'meditacao': meditacao,
            'gratidao': gratidao,
            'oracao': oracao
        })
        current_day += 1

if len(entries) != 365:
    raise ValueError(f"Expected 365 entries, got {len(entries)}")

with open('script.generated.js', 'w', encoding='utf-8') as fh:
    fh.write('/* ==========================================================\n')
    fh.write('   CULTO DE AÇÃO DE GRAÇAS — LUANE KARINE\n')
    fh.write('   365 dias de gratidão\n')
    fh.write('   Ano base: 2027\n\n')
    fh.write('   Regras:\n')
    fh.write('   - Antes de 01/01/2027: mostra sempre o Dia 001.\n')
    fh.write('   - Em 01/01/2027: mostra o Dia 001.\n')
    fh.write('   - Em 02/01/2027: mostra o Dia 002.\n')
    fh.write('   - Não há botão para trocar de dia.\n')
    fh.write('   - O conteúdo só muda automaticamente quando muda o dia.\n')
    fh.write('   - Depois de 31/12/2027: mantém o Dia 365.\n')
    fh.write('========================================================== */\n\n')
    fh.write('const CONFIG = {\n')
    fh.write('  anoBase: 2027,\n')
    fh.write('  totalDias: 365,\n')
    fh.write('  dataInicio: new Date(2027, 0, 1),\n')
    fh.write('  dataFim: new Date(2027, 11, 31),\n')
    fh.write('  imagemTitulo: "assets/titulo-principal.png"\n')
    fh.write('};\n\n')
    fh.write('const UM_DIA_EM_MS = 1000 * 60 * 60 * 24;\n\n')
    fh.write('let ultimoIndiceRenderizado = null;\n\n')
    fh.write('const DEVOCIONAIS_2027 = [\n')
    for e in entries:
        fh.write('  {\n')
        for key in ['diaAno', 'diaMes', 'mesIndex', 'mes', 'temaMes', 'livros', 'palavra', 'titulo', 'versiculo', 'ref', 'meditacao', 'gratidao', 'oracao']:
            val = e[key]
            if isinstance(val, str):
                fh.write(f'    {key}: {json.dumps(val, ensure_ascii=False)},\n')
            else:
                fh.write(f'    {key}: {val},\n')
        fh.write('  },\n')
    fh.write('];\n\n')
    fh.write('function removerHorario(data) {\n')
    fh.write('  return new Date(data.getFullYear(), data.getMonth(), data.getDate());\n')
    fh.write('}\n\n')
    fh.write('function obterIndiceDevocional(dataAtual = new Date()) {\n')
    fh.write('  const hoje = removerHorario(dataAtual);\n')
    fh.write('  const inicio = removerHorario(CONFIG.dataInicio);\n')
    fh.write('  const fim = removerHorario(CONFIG.dataFim);\n\n')
    fh.write('  if (hoje < inicio) {\n')
    fh.write('    return 0;\n')
    fh.write('  }\n\n')
    fh.write('  if (hoje > fim) {\n')
    fh.write('    return CONFIG.totalDias - 1;\n')
    fh.write('  }\n\n')
    fh.write('  const diferenca = hoje.getTime() - inicio.getTime();\n')
    fh.write('  const indice = Math.floor(diferenca / UM_DIA_EM_MS);\n\n')
    fh.write('  return Math.min(Math.max(indice, 0), CONFIG.totalDias - 1);\n')
    fh.write('}\n\n')
    fh.write('function obterDataDoDevocional(devocional) {\n')
    fh.write('  return new Date(CONFIG.anoBase, devocional.mesIndex, devocional.diaMes);\n')
    fh.write('}\n\n')
    fh.write('function formatarData(data) {\n')
    fh.write('  return data.toLocaleDateString("pt-BR", {\n')
    fh.write('    day: "numeric",\n')
    fh.write('    month: "long",\n')
    fh.write('    year: "numeric"\n')
    fh.write('  });\n')
    fh.write('}\n\n')
    fh.write('function formatarDia(numero) {\n')
    fh.write('  return String(numero).padStart(3, "0");\n')
    fh.write('}\n\n')
    fh.write('function textoSeguro(valor) {\n')
    fh.write('  return String(valor)\n')
    fh.write('    .replaceAll("&", "&amp;")\n')
    fh.write('    .replaceAll("<", "&lt;")\n')
    fh.write('    .replaceAll(">", "&gt;")\n')
    fh.write('    .replaceAll("\"", "&quot;")\n')
    fh.write('    .replaceAll("\'", "&#039;");\n')
    fh.write('}\n\n')
    fh.write('function textoComQuebras(valor) {\n')
    fh.write('  return textoSeguro(valor).replaceAll("\n", "<br>");\n')
    fh.write('}\n\n')
    fh.write('function renderizarAplicacao() {\n')
    fh.write('  const app = document.getElementById("app");\n\n')
    fh.write('  if (!app) {\n')
    fh.write('    console.error("Elemento #app não encontrado no HTML.");\n')
    fh.write('    return;\n')
    fh.write('  }\n\n')
    fh.write('  const indice = obterIndiceDevocional();\n')
    fh.write('  const devocional = DEVOCIONAIS_2027[indice];\n')
    fh.write('  const dataDevocional = obterDataDoDevocional(devocional);\n\n')
    fh.write('  ultimoIndiceRenderizado = indice;\n\n')
    fh.write('  app.innerHTML = `\n')
    fh.write('    <div class="page-shell">\n\n')
    fh.write('      <div class="top-glow"></div>\n\n')
    fh.write('      <header class="site-header">\n\n')
    fh.write('        <p class="eyebrow">365 dias de gratidão</p>\n\n')
    fh.write('        <div class="title-image-wrapper">\n')
    fh.write('          <img\n')
    fh.write('            src="${CONFIG.imagemTitulo}"\n')
    fh.write('            alt="Culto de Ação de Graças Luane Karine"\n')
    fh.write('            class="title-image"\n')
    fh.write('          />\n')
    fh.write('        </div>\n\n')
    fh.write('        <p class="header-description">\n')
    fh.write('          Uma jornada devocional pela história redentora da Bíblia, do Gênesis ao Apocalipse,\n')
    fh.write('          celebrando a fidelidade de Deus em cada estação da vida.\n')
    fh.write('        </p>\n\n')
    fh.write('      </header>\n\n')
    fh.write('      <div class="soft-divider"></div>\n\n')
    fh.write('      <main class="daily-container">\n\n')
    fh.write('        <article class="devotional-card">\n\n')
    fh.write('          <div class="card-top">\n\n')
    fh.write('            <div class="day-pill">\n')
    fh.write('              <span>Dia ${formatarDia(devocional.diaAno)}</span>\n')
    fh.write('              <small>de ${CONFIG.totalDias}</small>\n')
    fh.write('            </div>\n\n')
    fh.write('            <div class="month-info">\n')
    fh.write('              <span>${textoSeguro(devocional.mes)}</span>\n')
    fh.write('              <small>${textoSeguro(devocional.temaMes)}</small>\n')
    fh.write('            </div>\n\n')
    fh.write('          </div>\n\n')
    fh.write('          <section class="journey-strip">\n')
    fh.write('            <p>Jornada bíblica</p>\n')
    fh.write('            <strong>${textoSeguro(devocional.livros)}</strong>\n')
    fh.write('          </section>\n\n')
    fh.write('          <section class="devotional-heading">\n')
    fh.write('            <p class="section-kicker">Palavra do dia</p>\n')
    fh.write('            <h1>${textoSeguro(devocional.titulo)}</h1>\n')
    fh.write('          </section>\n\n')
    fh.write('          <section class="verse-section">\n')
    fh.write('            <p class="section-title">Versículo base</p>\n\n')
    fh.write('            <div class="verse-box">\n')
    fh.write('              <p>“${textoSeguro(devocional.versiculo)}”</p>\n')
    fh.write('              <span>${textoSeguro(devocional.ref)}</span>\n')
    fh.write('            </div>\n')
    fh.write('          </section>\n\n')
    fh.write('          <section class="meditation-section">\n')
    fh.write('            <p class="section-title">Meditação</p>\n\n')
    fh.write('            <p id="meditation-text">\n')
    fh.write('              ${textoComQuebras(devocional.meditacao)}\n')
    fh.write('            </p>\n')
    fh.write('          </section>\n\n')
    fh.write('          <section class="gratitude-box">\n')
    fh.write('            <p class="gratitude-label">Motivo de gratidão</p>\n\n')
    fh.write('            <p id="gratitude-text">\n')
    fh.write('              ${textoSeguro(devocional.gratidao)}\n')
    fh.write('            </p>\n')
    fh.write('          </section>\n\n')
    fh.write('          <section class="prayer-box">\n')
    fh.write('            <p class="prayer-label">Oração de gratidão</p>\n\n')
    fh.write('            <p id="prayer-text">\n')
    fh.write('              ${textoSeguro(devocional.oracao)}\n')
    fh.write('            </p>\n')
    fh.write('          </section>\n\n')
    fh.write('          <section class="memory-box">\n')
    fh.write('            <p class="memory-small">Lembrança do</p>\n')
    fh.write('            <h2>Culto de Ação de Graças</h2>\n')
    fh.write('            <p class="memory-name">Luane Karine</p>\n')
    fh.write('          </section>\n\n')
    fh.write('        </article>\n\n')
    fh.write('      </main>\n\n')
    fh.write('      <footer class="site-footer">\n')
    fh.write('        <p class="footer-date">\n')
    fh.write('          ${formatarData(dataDevocional)}\n')
    fh.write('        </p>\n')
    fh.write('      </footer>\n\n')
    fh.write('    </div>\n')
    fh.write('  `;\n')
    fh.write('}\n\n')
    fh.write('function iniciarVerificacaoDeDia() {\n')
    fh.write('  setInterval(() => {\n')
    fh.write('    const indiceAtual = obterIndiceDevocional();\n\n')
    fh.write('    if (indiceAtual !== ultimoIndiceRenderizado) {\n')
    fh.write('      renderizarAplicacao();\n')
    fh.write('    }\n')
    fh.write('  }, 60 * 1000);\n')
    fh.write('}\n\n')
    fh.write('document.addEventListener("DOMContentLoaded", () => {\n')
    fh.write('  renderizarAplicacao();\n')
    fh.write('  iniciarVerificacaoDeDia();\n')
    fh.write('});\n')

print('generated script.generated.js with', len(entries), 'entries')
