import type { LocalizedGuideData } from "../../_components/LocalizedGuideView";
import type { CashCowSlug } from "./hreflang";

export const PT_BR_GUIDES: Record<CashCowSlug, LocalizedGuideData> = {
  "save-tiktok-gifs-to-imessage": {
    slug: "save-tiktok-gifs-to-imessage",
    href: "/blog/pt-BR/save-tiktok-gifs-to-imessage",
    lang: "pt-BR",
    homeLabel: "Início",
    guidesLabel: "Guias",
    breadcrumbLabel: "Figurinhas do TikTok no iMessage",
    updatedLabel: "Atualizado em 2026-12-03",
    updatedDate: "2026-12-03",
    publishedDate: "2026-12-03",
    h1: "Como salvar figurinhas e GIFs do TikTok no iMessage (iPhone, 2026)",
    headlineLd: "Como salvar figurinhas e GIFs de comentários do TikTok no iMessage no iPhone",
    descriptionLd:
      "Salve qualquer figurinha de comentário ou GIF do TikTok no iMessage em 10 segundos no iPhone — imagem inteira sem recorte automático, até 50 fps e sem marca d'água.",
    imagePath: "/img/full-meme.webp",
    directAnswerBadge: "Resposta rápida / Em 10 segundos",
    directAnswerLead:
      "O TikTok não tem botão para enviar figurinhas ao iMessage e o recurso nativo do iPhone recorta o texto dos memes. O jeito mais rápido de salvar figurinhas e GIFs do TikTok no teclado do iMessage (e também exportar para o WhatsApp) é usando o MemePouch:",
    directAnswerBullets: [
      {
        label: "Figurinha estática de comentário no TikTok",
        text: "Tire print → toque na miniatura → corte o quadro → Compartilhar → MemePouch → Apagar Captura. Fica inteira no iMessage sem lotar sua galeria.",
      },
      {
        label: "Figurinha animada ou GIF sem marca d'água",
        text: "Faça uma gravação de tela → abra em Fotos → Compartilhar → MemePouch → corte até 10s com Smart Loop (até 50 fps) e envie sempre pelo iMessage.",
      },
    ],
    ctaPrimary: "Baixar MemePouch — Teste grátis",
    ctaMeta: "iPhone e iPad · iOS 16+ · Sem marca d'água · Sem recorte automático",
    stepsHeading: "Passo a passo para levar figurinhas do TikTok ao iMessage",
    steps: [
      {
        name: "Capture a figurinha ou grave a tela",
        text: "Para figurinhas fixas nos comentários do TikTok, tire uma captura de tela e recorte na pré-visualização. Para GIFs animados sem a marca d'água do TikTok, use a Gravação de Tela na Central de Controle.",
      },
      {
        name: "Compartilhe direto no MemePouch",
        text: "Toque em Compartilhar e escolha MemePouch. Prints são importados inteiros sem recorte automático da Apple (e você já pode apagar o print); vídeos abrem direto no editor de GIF.",
      },
      {
        name: "Ajuste o loop em até 50 fps (GIFs)",
        text: "Escolha o trecho de até 10 segundos (2–4s fica mais ágil). Deixe o Smart Loop ligado para alinhar o começo e o fim sem travadinhas.",
      },
      {
        name: "Envie no iMessage — ou exporte para o WhatsApp grátis",
        text: "Abra o Mensagens, toque no MemePouch e escolha sua figurinha. Quando quiser usar no WhatsApp, selecione de 3 a 30 figurinhas (estáticas ou animadas) e exporte grátis em um toque.",
      },
    ],
    whyHeading: "Por que o recurso nativo do iOS estraga memes do TikTok",
    whyParagraphs: [
      "Ao segurar uma foto no app Fotos do iPhone, o iOS roda automaticamente a extração de assunto (VisionKit) sem opção para desligar — cortando legendas, bordas e o contexto que dá graça ao meme.",
      "Além disso, o sistema só aceita Live Photos para figurinhas animadas, ignorando vídeos comuns. O MemePouch preserva o quadro inteiro, converte vídeos em GIFs até 50 fps dentro do limite de 10 MB do iMessage e permite busca com IA 100% offline.",
    ],
    checkerPromo: "Quer checar se uma figurinha ou GIF passa nos limites de 500 KB / 10 MB do iMessage?",
    checkerLinkLabel: "Testar no verificador gratuito no navegador",
    faqHeading: "Perguntas frequentes",
    faqs: [
      {
        q: "Consigo usar as figurinhas salvas no WhatsApp também?",
        a: "Sim. O MemePouch foi feito primeiro para o iMessage, mas traz exportação gratuita de pacotes de figurinhas para o WhatsApp (estáticas e animadas em WebP, sem marca d'água).",
      },
      {
        q: "O MemePouch tem anúncios ou exige conta?",
        a: "Não. Zero anúncios, zero conta obrigatória e teste grátis. Para biblioteca ilimitada você pode escolher desbloqueio único ou assinatura mensal/anual.",
      },
    ],
    bottomTitle: "Guarde todas as suas figurinhas do TikTok em um só lugar.",
    bottomSubtitle: "Teste grátis no iPhone · iMessage + WhatsApp · Sem anúncios",
    bottomCta: "Baixar MemePouch",
  },

  "save-stickers-to-camera-roll": {
    slug: "save-stickers-to-camera-roll",
    href: "/blog/pt-BR/save-stickers-to-camera-roll",
    lang: "pt-BR",
    homeLabel: "Início",
    guidesLabel: "Guias",
    breadcrumbLabel: "Salvar figurinhas na galeria",
    updatedLabel: "Atualizado em 2026-12-03",
    updatedDate: "2026-12-03",
    publishedDate: "2026-12-03",
    h1: "Como salvar figurinhas do TikTok na galeria do iPhone (Fotos e GIF)",
    headlineLd: "Como salvar figurinhas e GIFs do TikTok na galeria (Rolo da Câmera) do iPhone",
    descriptionLd:
      "O TikTok não tem botão para baixar figurinhas. Veja como salvar figurinhas fixas e GIFs animados de verdade no Rolo da Câmera do iPhone sem marca d'água.",
    imagePath: "/img/full-meme.webp",
    directAnswerBadge: "Resposta rápida / Imagem fixa vs GIF real",
    directAnswerLead:
      "O TikTok não oferece botão de download para figurinhas de comentários. Prints congelam animações e gravações viram arquivos .MOV pesados. Com o MemePouch você transforma o trecho em GIF real até 50 fps e exporta direto para o Rolo da Câmera (ou mantém organizado no iMessage):",
    directAnswerBullets: [
      {
        label: "Figurinha estática",
        text: "Tire print → corte na pré-visualização → Compartilhar → MemePouch (e toque em Salvar em Fotos sempre que quiser uma cópia limpa na galeria).",
      },
      {
        label: "Figurinha animada (arquivo .GIF real em Fotos)",
        text: "Grave a tela no TikTok → Compartilhar → MemePouch → crie o GIF em loop até 50 fps → pressione e segure no MemePouch → Salvar em Fotos.",
      },
    ],
    ctaPrimary: "Baixar MemePouch grátis",
    ctaMeta: "GIF real no Rolo da Câmera · Até 50 fps · Sem marca d'água",
    stepsHeading: "Passo a passo para salvar GIFs do TikTok no Rolo da Câmera",
    steps: [
      {
        name: "Grave a tela da figurinha animada",
        text: "Puxe a Central de Controle e grave 3 a 5 segundos do comentário no TikTok. Se quiser remover as bordas da interface, corte o vídeo rapidamente no app Fotos.",
      },
      {
        name: "Converta em GIF real com Smart Loop",
        text: "Toque em Compartilhar → MemePouch. Recorte até 10 segundos e deixe o Smart Loop encontrar o melhor ponto de repetição, sem marca d'água.",
      },
      {
        name: "Exporte para o Rolo da Câmera em um toque",
        text: "No app MemePouch, mantenha o GIF pressionado e toque em Salvar em Fotos (Save to Photos). O arquivo GIF animado real aparece na sua galeria pronto para qualquer rede social.",
      },
    ],
    whyHeading: "Galeria organizada + acesso instantâneo no teclado",
    whyParagraphs: [
      "Salvar centenas de memes soltos no Rolo da Câmera mistura figurinhas com fotos de família e viagens. O MemePouch funciona como um cofre privado separado com busca por IA 100% offline, até 30 categorias e exportação para Fotos sempre que precisar.",
      "E se um amigo enviar uma figurinha animada pelo iMessage e o botão Salvar da Apple travar, basta arrastar a figurinha direto para dentro da gaveta do MemePouch e depois exportar para Fotos mantendo a animação original.",
    ],
    checkerPromo: "Quer conferir tamanho, resolução e FPS exato de um GIF no navegador?",
    checkerLinkLabel: "Abrir verificador gratuito de GIF e figurinhas",
    faqHeading: "Perguntas frequentes",
    faqs: [
      {
        q: "Por que gravar a tela em vez de baixar o vídeo pelo TikTok?",
        a: "Gravar a tela funciona até quando o criador bloqueia downloads e elimina a marca d'água saltando com o nome de usuário do TikTok.",
      },
      {
        q: "O GIF salvo em Fotos funciona no Instagram e no Discord?",
        a: "Sim. O MemePouch exporta um arquivo .GIF padrão em loop contínuo compatível com Fotos, Discord, Slack, X e iMessage.",
      },
    ],
    bottomTitle: "Salve figurinhas animadas na galeria e no iMessage sem dor de cabeça.",
    bottomSubtitle: "Teste grátis · Sem anúncios · Desbloqueio único ou assinatura",
    bottomCta: "Baixar MemePouch",
  },

  "trim-video-into-looping-gif-sticker": {
    slug: "trim-video-into-looping-gif-sticker",
    href: "/blog/pt-BR/trim-video-into-looping-gif-sticker",
    lang: "pt-BR",
    homeLabel: "Início",
    guidesLabel: "Guias",
    breadcrumbLabel: "Vídeo para GIF sem marca d'água",
    updatedLabel: "Atualizado em 2026-12-03",
    updatedDate: "2026-12-03",
    publishedDate: "2026-12-03",
    h1: "Transformar vídeo em GIF no iPhone sem marca d'água (até 50 fps)",
    headlineLd: "Como transformar vídeo ou gravação de tela em GIF fluido no iPhone sem marca d'água",
    descriptionLd:
      "Converta vídeos, gravações de tela e Live Photos em GIFs perfeitos de até 50 fps no iPhone sem marca d'água, com Smart Loop e envio direto no iMessage.",
    imagePath: "/img/video-trim-gif.webp",
    directAnswerBadge: "Resposta rápida / Até 50 fps 100% local",
    directAnswerLead:
      "Sites online exigem enviar seus vídeos privados para servidores externos e o app Atalhos da Apple não alinha o corte do loop. Com o MemePouch no iPhone você cria GIFs até 50 fps sem marca d'água direto no aparelho:",
    directAnswerBullets: [
      {
        label: "Smart Loop + Boomerang",
        text: "Analisa os quadros ao redor do corte via dHash para achar a emenda mais suave automaticamente — ou alterna para Boomerang quando o vídeo não tem ciclo natural.",
      },
      {
        label: "Ajuste automático abaixo de 10 MB",
        text: "Escada de 7 níveis (50 fps / 600 px até 10 fps / 200 px) garantindo a melhor nitidez que cabe no limite de anexos do iMessage.",
      },
    ],
    ctaPrimary: "Criar GIF sem marca d'água — Teste grátis",
    ctaMeta: "100% no iPhone · Até 50 fps · iMessage + WhatsApp",
    stepsHeading: "Como fazer um GIF em loop suave no iPhone",
    steps: [
      {
        name: "Escolha um vídeo ou Live Photo",
        text: "Abra o MemePouch e importe do Fotos — ou toque em Compartilhar → MemePouch direto de uma gravação de tela. Suporte nativo a vídeos HEVC sem espera longa.",
      },
      {
        name: "Recorte até 10 segundos",
        text: "Deslize os marcadores de início e fim para pegar o momento certo (2–4 segundos rendem ótimas reações) ou toque em Usar clipe inteiro.",
      },
      {
        name: "Selecione o modo de repetição",
        text: "Mantenha o Smart Loop ativado para um loop contínuo sem tranco, ou escolha Boomerang para efeito vai-e-volta.",
      },
      {
        name: "Envie no iMessage, WhatsApp ou salve em Fotos",
        text: "Toque em Criar GIF. Ele entra na hora na gaveta do iMessage, pode ir para pacotes animados do WhatsApp grátis ou ser salvo no Rolo da Câmera.",
      },
    ],
    whyHeading: "Privacidade total sem upload para sites de terceiros",
    whyParagraphs: [
      "Muitos conversores online comprimem demais o GIF, colocam marca d'água ou falham no Safari do iPhone em gravações 4K. Além disso, o arquivo fica preso na pasta Downloads.",
      "O MemePouch processa tudo localmente no iPhone (sem servidor próprio recebendo seus vídeos), entrega até 50 fps reais e mantém sua biblioteca sincronizada apenas no seu iCloud privado.",
    ],
    checkerPromo: "Quer verificar FPS, quadros e tamanho exato de um GIF pronto?",
    checkerLinkLabel: "Usar verificador gratuito de GIF no navegador",
    faqHeading: "Perguntas frequentes",
    faqs: [
      {
        q: "O MemePouch coloca marca d'água nos GIFs?",
        a: "Não — nem no teste grátis nem na versão completa. Nenhum anúncio e nenhuma marca d'água.",
      },
      {
        q: "Funciona com Live Photos do iPhone?",
        a: "Sim. O MemePouch lê o vídeo embutido das Live Photos (inclusive as que estão só no iCloud) e converte em GIF completo sem o recorte automático da Apple.",
      },
    ],
    bottomTitle: "Faça GIFs até 50 fps sem marca d'água no seu iPhone.",
    bottomSubtitle: "Teste grátis · 100% offline · Desbloqueio único ou assinatura",
    bottomCta: "Baixar MemePouch",
  },

  "turn-screenshots-into-imessage-stickers": {
    slug: "turn-screenshots-into-imessage-stickers",
    href: "/blog/pt-BR/turn-screenshots-into-imessage-stickers",
    lang: "pt-BR",
    homeLabel: "Início",
    guidesLabel: "Guias",
    breadcrumbLabel: "Prints em figurinhas no iMessage",
    updatedLabel: "Atualizado em 2026-12-14",
    updatedDate: "2026-12-14",
    publishedDate: "2026-12-14",
    h1: "Como transformar print em figurinha no iMessage em 10 segundos",
    headlineLd: "Como transformar capturas de tela do iPhone em figurinhas de iMessage sem lotar a galeria",
    descriptionLd:
      "Transforme prints de conversas, memes, tweets ou comentários em figurinhas de iMessage no iPhone e iPad em 10 segundos sem entupir o rolo da câmera.",
    imagePath: "/img/screenshot-crop-vault.webp",
    directAnswerBadge: "Resposta rápida / Zero bagunça na galeria",
    directAnswerLead:
      "O jeito mais rápido de transformar qualquer print do iPhone ou iPad (frases de chat, tweets, memes com legenda ou comentários) em figurinha de iMessage sem lotar o app Fotos é usar o MemePouch direto pela prévia do print: tire o print, toque na miniatura, recorte o quadro, toque em Compartilhar → MemePouch e depois em Apagar Captura. Se o print tiver só um rosto ou pet isolado e você quiser fundo transparente, o recurso nativo «Adicionar Figurinha» do Fotos também funciona sem app extra.",
    directAnswerBullets: [
      {
        label: "Galeria sempre limpa",
        text: "Você compartilha o print antes mesmo de ele ir para o rolo da câmera e apaga a captura na hora — a figurinha fica salva direto no teclado do iMessage.",
      },
      {
        label: "Textos e balões preservados",
        text: "Mantém a imagem retangular inteira com legendas, prints de conversa e contexto que o recorte automático da Apple costuma cortar.",
      },
    ],
    ctaPrimary: "Baixar MemePouch — Teste grátis",
    ctaMeta: "iPhone e iPad · iOS 16+ · Sem anúncios · Compra única ou assinatura",
    stepsHeading: "Passo a passo: print para figurinha em 10 segundos",
    steps: [
      {
        name: "Tire o print e toque na miniatura no canto inferior esquerdo",
        text: "Pressione botão lateral + aumentar volume e toque logo na prévia flutuante. Puxe as bordas para enquadrar exatamente o meme ou trecho da conversa.",
      },
      {
        name: "Compartilhe no MemePouch e apague o print",
        text: "Toque em Compartilhar no topo direito, escolha MemePouch e toque em OK → Apagar Captura. A figurinha entra inteira no seu cofre privado sem sujar suas fotos pessoais.",
      },
      {
        name: "Envie ou cole em cima das mensagens no iMessage",
        text: "Abra qualquer chat no Mensagens, toque no MemePouch na barra de apps e clique na figurinha para mandar — figurinhas estáticas também podem ser arrastadas sobre balões de texto.",
      },
    ],
    whyHeading: "Por que prints costumam falhar no recurso nativo do iPhone",
    whyParagraphs: [
      "O «Adicionar Figurinha» do Fotos só aparece quando o VisionKit identifica um objeto principal claro (como uma pessoa ou animal). Prints com texto, diálogos engraçados ou memes em quadrinhos frequentemente não ativam o botão — ou cortam metade da piada.",
      "E se você já tem dezenas de prints perdidos na galeria, o MemePouch importa até 30 de uma vez (com opção de mover os originais para Apagados com 30 dias de segurança) e sincroniza tudo pelo seu iCloud privado entre iPhone e iPad.",
    ],
    checkerPromo: "Quer checar se seu print ou figurinha está dentro do limite de 500 KB do iMessage?",
    checkerLinkLabel: "Testar no verificador gratuito do navegador",
    faqHeading: "Perguntas frequentes",
    faqs: [
      {
        q: "Por que não consigo fazer figurinha de print com texto no iPhone?",
        a: "O recurso nativo da Apple depende de detecção de objeto em primeiro plano e falha com prints de texto ou conversas. Compartilhando da prévia do print para o MemePouch, qualquer recorte vira figurinha de iMessage na hora.",
      },
      {
        q: "A figurinha feita de print ainda cola nos balões do iMessage?",
        a: "Sim. Figurinhas estáticas no MemePouch usam a API oficial MSSticker (comprimidas automaticamente abaixo de 500 KB), então você pode arrastar e colar em qualquer mensagem.",
      },
      {
        q: "Também dá para mandar essas figurinhas para o WhatsApp?",
        a: "Sim! O MemePouch é focado em iMessage no iPhone e iPad, mas exporta pacotes de 3 a 30 figurinhas (estáticas ou animadas) para o WhatsApp de graça.",
      },
    ],
    bottomTitle: "Transforme seu próximo print em figurinha em 10 segundos.",
    bottomSubtitle: "Teste grátis no iPhone e iPad · Sem anúncios · Galeria limpa",
    bottomCta: "Baixar MemePouch",
  },

  "imessage-stickers-without-auto-cutout": {
    slug: "imessage-stickers-without-auto-cutout",
    href: "/blog/pt-BR/imessage-stickers-without-auto-cutout",
    lang: "pt-BR",
    homeLabel: "Início",
    guidesLabel: "Guias",
    breadcrumbLabel: "Figurinhas sem recorte automático",
    updatedLabel: "Atualizado em 2026-12-14",
    updatedDate: "2026-12-14",
    publishedDate: "2026-12-14",
    h1: "Como criar figurinha no iPhone mantendo a foto inteira (sem recorte automático)",
    headlineLd: "Como fazer figurinhas no iPhone e iPad sem a Apple cortar o fundo ou o texto do meme",
    descriptionLd:
      "A Apple não tem botão para desligar o recorte automático nas figurinhas do Fotos. Veja como manter a imagem inteira no iMessage sem borda branca nem cortes.",
    imagePath: "/img/full-meme.webp",
    directAnswerBadge: "Resposta rápida / Imagem inteira sem cortes",
    directAnswerLead:
      "Quando você quer criar uma figurinha no iPhone ou iPad preservando a foto inteira, legendas e fundo sem o recorte automático da Apple nem borda branca, o MemePouch (cofre privado de figurinhas e GIFs para iMessage) resolve direto: ele importa a imagem ou GIF completo via API oficial MSSticker sem passar pelo recorte do VisionKit. Já para recortes rápidos de pets ou selfies com fundo transparente, o «Adicionar Figurinha» nativo do app Fotos é grátis e dispensa apps extras.",
    directAnswerBullets: [
      {
        label: "Sem opção nativa para desligar",
        text: "O app Fotos sempre recorta o assunto principal, e o seletor dentro do Mensagens costuma pôr borda branca ou falhar em memes baixados e GIFs.",
      },
      {
        label: "Quadro completo 100% no dispositivo",
        text: "Preserva legendas, memes com duas pessoas, bordas originais e GIFs animados de até 50 fps sem enviar nada para servidores externos.",
      },
    ],
    ctaPrimary: "Baixar MemePouch — Teste grátis",
    ctaMeta: "iPhone e iPad · Quadro inteiro · Sem recorte automático · Sem anúncios",
    stepsHeading: "Como fazer uma figurinha inteira em 15 segundos",
    steps: [
      {
        name: "Importe a foto ou meme inteiro no MemePouch",
        text: "Abra o MemePouch e toque em Importar de Fotos (até 30 por vez) ou use Compartilhar → MemePouch direto da sua galeria. A imagem inteira é salva e otimizada abaixo de 500 KB sem cortar texto nem fundo.",
      },
      {
        name: "Encontre qualquer meme offline",
        text: "Organize em até 30 categorias ou busque por texto na imagem e expressão usando a busca AI 100% offline no iPhone e iPad.",
      },
      {
        name: "Envie ou cole no iMessage",
        text: "No app Mensagens, toque no MemePouch na barra inferior e mande com um toque — ou segure e arraste figurinhas estáticas direto sobre uma mensagem.",
      },
    ],
    whyHeading: "Por que a Apple corta seus memes (e por que gambiarras não funcionam)",
    whyParagraphs: [
      "O «Adicionar Figurinha» usa o framework Vision da Apple, treinado para isolar um único rosto ou objeto. Em memes com legenda no topo, duas pessoas ou contexto de fundo, o sistema trata o texto e metade da cena como ruído e apaga tudo.",
      "Colocar borda transparente no Canva ou tentar pelo app Atalhos não resolve: o VisionKit analisa contraste semântico ignorando transparência, e o app Atalhos não consegue gravar figurinhas interativas na gaveta do iMessage. Só um app com extensão nativa MSSticker mantém o quadro original intacto.",
    ],
    checkerPromo: "Quer conferir o tamanho (500 KB / 10 MB), transparência PNG ou FPS antes de enviar?",
    checkerLinkLabel: "Abrir verificador gratuito de figurinhas",
    faqHeading: "Perguntas frequentes",
    faqs: [
      {
        q: "Dá para desativar o recorte automático de figurinhas nos Ajustes do iPhone?",
        a: "Não existe ajuste no iOS para desligar o recorte automático do app Fotos. Para manter a foto inteira sem borda branca (inclusive GIFs), use uma extensão de iMessage como o MemePouch.",
      },
      {
        q: "Figurinhas inteiras ainda podem ser coladas em cima de mensagens no iMessage?",
        a: "Sim — figurinhas estáticas criadas no MemePouch são objetos MSSticker oficiais e colam em qualquer balão do iMessage.",
      },
      {
        q: "Quanto custa o MemePouch?",
        a: "É grátis para testar no iPhone e iPad, sem anúncios e sem marca d'água. Para liberar stickers ilimitados, você escolhe entre compra única vitalícia ($29.99) ou assinatura mensal/anual.",
      },
    ],
    bottomTitle: "Chega de deixar o iPhone cortar seus memes pela metade.",
    bottomSubtitle: "Teste grátis no iPhone e iPad · Foto inteira · Compra única ou assinatura",
    bottomCta: "Baixar MemePouch",
  },
};
