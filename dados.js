/*
  ===================================================================
  DADOS DO PORTFÓLIO
  Para adicionar ou editar projetos/experiências, mexa só neste arquivo.

  Campos opcionais de um projeto:
    video:    { src, poster }        -> vídeo de apresentação
    galeria:  [ { src, alt }, ... ]  -> prints do app/site
    papel:    "texto"                -> seu papel quando for projeto em equipe
    links:    [ { rotulo, url } ]
  ===================================================================
*/

const PROJETOS = [
  {
    nome: "Rotly",
    icone: "midia/rotly/icone.png",
    tipo: "App mobile SaaS · Projeto independente",
    status: "Publicado na Google Play · 100+ downloads",
    destaque: true,
    resumo:
      "App Android para entregadores de marketplaces como Shopee e Mercado Livre. O entregador fotografa a etiqueta, importa uma planilha ou digita só o CEP, e o app calcula a ordem mais rápida entre as paradas. Criei o Rotly sozinho, do zero, a partir da minha experiência como entregador.",
    video: {
      src: "midia/rotly/rotly-anuncio.mp4",
      poster: "midia/rotly/poster.webp",
    },
    galeria: [
      { src: "midia/rotly/01-rota.webp", alt: "Mapa com 87 paradas na ordem otimizada e o resumo da rota: 4h28, 100 pacotes, 69 km" },
      { src: "midia/rotly/02-etiqueta.webp", alt: "Etiqueta fotografada com o CEP e o número lidos pelo app" },
      { src: "midia/rotly/03-planilha.webp", alt: "Importação de planilha com 100 pacotes em 87 paradas" },
      { src: "midia/rotly/04-cep.webp", alt: "Novo endereço: o CEP digitado preenche rua, bairro e cidade" },
      { src: "midia/rotly/05-entrega.webp", alt: "Modo de entrega: parada 12 de 87 com os pacotes e o botão Abrir navegação" },
      { src: "midia/rotly/06-tema.webp", alt: "A tela da rota nos temas claro e escuro" },
    ],
    funcionalidades: [
      "Leitura automática de etiquetas via OCR (Google ML Kit)",
      "Otimização de rotas de entrega com OpenRouteService",
      "Backend em Supabase: autenticação, PostgreSQL, Edge Functions em Deno e políticas RLS",
      "Assinaturas com Google Play Billing e verificação de compras no servidor",
      "Login com Google (OAuth), notificações push (FCM) e Crashlytics",
      "Overlay flutuante nativo em Kotlin (WindowManager via MethodChannel)",
      "Importação de rotas por planilha (.xlsx, .xls, .csv e Google Planilhas)",
      "Endereço pelo CEP com ViaCEP, AwesomeAPI e Nominatim como reservas quando um serviço cai",
      "Mapas com flutter_map, agrupamento de pacotes por endereço e temas claro e escuro",
      "Prevenção de abuso de período de teste por device ID",
    ],
    tecnologias: [
      "Flutter", "Dart", "Kotlin", "Supabase", "PostgreSQL",
      "Google Play Billing", "Firebase", "ML Kit", "OpenRouteService",
    ],
    links: [
      { rotulo: "Baixar na Play Store", url: "https://play.google.com/store/apps/details?id=com.rotly.app&referrer=utm_source%3Dportfolio%26utm_medium%3Dbotao%26utm_campaign%3Dportfolio", primario: true },
      { rotulo: "Site do Rotly", url: "https://rotly.web.app" },
      { rotulo: "Apresentação no GitHub", url: "https://github.com/zulla-ramos/rotly-app" },
    ],
  },
  {
    nome: "Brunao · Chatbot do TCC",
    tipo: "Inteligência Artificial · Disciplina de IA (FACOM/UFMS)",
    papel: "Trabalho em grupo de 3 pessoas. Fui o integrante com mais commits: defini as intenções e a persona, montei a base de conhecimento e o conjunto de teste, fiz a rodada de negativos difíceis, o aprofundamento e a avaliação final.",
    resumo:
      "Chatbot que tira dúvidas de alunos da UFMS sobre o TCC: como começar, orientador, prazos, banca, formatação e entrega. Dois classificadores treinados pelo grupo decidem se o bot deve responder e sobre qual tema; depois ele busca a resposta nos documentos oficiais (RAG) e um LLM redige o texto.",
    metricas: [
      { valor: "0,826", rotulo: "F1 macro ponta a ponta" },
      { valor: "0,907", rotulo: "F1 do classificador de tema" },
      { valor: "5,5%", rotulo: "falso aceite" },
      { valor: "185", rotulo: "frases humanas de teste" },
    ],
    funcionalidades: [
      "Classificação em cascata: escopo (responder, conversa social ou recusar) e tema (6 intenções)",
      "Regressão logística com TF-IDF de caracteres, escolhida após comparação com rede neural (MLP)",
      "Limiar de confiança: quando o bot não tem certeza, pergunta \"você quis dizer...?\"",
      "RAG sobre a Resolução 595-Cograd/UFMS e o manual de TCC da FACOM",
      "Fluxo orquestrado por grafo de estados com LangGraph e LLM via OpenRouter",
      "Teste com frases reais de 19 pessoas de fora do grupo, coletadas por formulário",
    ],
    tecnologias: [
      "Python", "scikit-learn", "LangGraph", "LLM", "RAG", "pandas", "Jupyter",
    ],
    links: [
      { rotulo: "Código no GitHub", url: "https://github.com/zulla-ramos/IA-2026-02-TP-Chatbot" },
      { rotulo: "Vídeo da apresentação", url: "https://drive.google.com/file/d/11lkUCApN5t_5wYjl-AnGTM3oxtnG5TQi/view?usp=sharing" },
    ],
  },
  {
    nome: "AutoParts",
    tipo: "Loja virtual de peças · Disciplina de Programação Web (UFMS)",
    galeriaFormato: "paisagem",
    galeria: [
      { src: "midia/autoparts/01-home.webp", alt: "Página inicial da AutoParts com busca e categorias" },
      { src: "midia/autoparts/02-catalogo.webp", alt: "Catálogo de peças com filtros por categoria, marca e preço" },
      { src: "midia/autoparts/04-painel-admin.webp", alt: "Painel administrativo com peças, pedidos, clientes e faturamento" },
      { src: "midia/autoparts/05-relatorios.webp", alt: "Relatórios de vendas por mês e por categoria, com exportação em CSV" },
      { src: "midia/autoparts/03-login.webp", alt: "Tela de login com opção de entrar com Google" },
    ],
    papel: "Projeto em equipe de 6 pessoas. Fui o integrante com mais commits: montei a arquitetura inicial, a autenticação e o painel administrativo.",
    resumo:
      "Loja on-line de compra e venda de peças automotivas, com catálogo por categoria, carrinho, pedidos e painel administrativo com relatórios.",
    funcionalidades: [
      "Arquitetura em camadas: controllers, services, repositories, entidades JPA e DTOs",
      "CRUD completo de peças com controle de acesso por papel (ADMIN/USER)",
      "Autenticação com Spring Security, tela de login própria e login com Google (OAuth2)",
      "Cadastro de clientes com DTO para proteção contra mass assignment",
      "Painel admin com tela de clientes e exportação de relatórios em CSV",
      "Envio de nota fiscal por e-mail e testes automatizados com banco H2 em memória",
    ],
    tecnologias: [
      "Java 17", "Spring Boot", "Spring Security", "OAuth2", "Spring Data JPA",
      "Thymeleaf", "H2", "HTML", "CSS", "JavaScript",
    ],
    links: [
      { rotulo: "Código no GitHub", url: "https://github.com/zulla-ramos/SitePecasCarro" },
    ],
  },
];

const EXPERIENCIAS = [
  {
    titulo: "Bolsista PET-Saúde Digital",
    papel: "Programa de Educação pelo Trabalho para a Saúde · Meio período · Presencial",
    periodo: "ago. 2025 – atual",
    descricao:
      "Bolsista em um grupo de pesquisa e extensão focado na aplicação de Inteligência Artificial na Odontologia. Desenvolvo atividades interdisciplinares voltadas à transformação digital e à inovação no Sistema Único de Saúde (SUS).",
  },
  {
    titulo: "Melhor Trabalho · Curso Introdutório de Arduino",
    papel: "Prêmio · PET Sistemas da UFMS",
    periodo: "2026",
    descricao:
      "Minha equipe, ASSEMBLYANOS, recebeu o prêmio de Melhor Trabalho no curso de Arduino para calouros. Foi uma oportunidade de aprofundar eletrônica e automação e de trabalhar em equipe na resolução de problemas.",
  },
  {
    titulo: "Seletiva da Mega Júnior",
    papel: "Processo seletivo · Empresa júnior de computação da UFMS",
    descricao:
      "Participação no processo seletivo com foco em desenvolvimento de software e práticas colaborativas em equipe.",
  },
];
