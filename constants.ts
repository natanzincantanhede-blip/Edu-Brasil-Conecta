import { Course, Category } from './types';

export const PROVIDERS = [
  "Escola Virtual Gov (EV.G)",
  "Fundação Bradesco",
  "SEBRAE",
  "SENAI",
  "SENAC",
  "Microsoft Learn",
  "Google",
  "AWS",
  "Cisco",
  "IBM",
  "Salesforce",
  "Curso em Vídeo",
  "Institutos Federais",
  "CIEE",
  "Veduca",
  "Embrapa",
  "Harvard",
  "MIT",
  "B3 Educação",
  "Banco Central",
  "UNA-SUS",
  "Fiocruz",
  "SENAR",
  "SEST SENAT",
  "HubSpot"
];

export const MOCK_COURSES: Course[] = [
  // --- DESTAQUES BRASILEIROS (NOVOS) ---
  {
    id: 'tech-guanabara',
    title: 'Curso em Vídeo',
    provider: 'Gustavo Guanabara',
    description: 'O maior canal de ensino de tecnologia do Brasil. Algoritmos, Python, Java, HTML/CSS e Hardware.',
    category: Category.TI,
    url: 'https://www.cursoemvideo.com/',
    imageUrl: 'https://picsum.photos/seed/guanabara/400/250',
    duration: '40h - 120h',
    strengths: 'A melhor didática para iniciantes absolutos. Praticamente obrigatório para quem começa em TI.',
    benefits: [
      'Didática extremamente divertida',
      'Certificados gratuitos',
      'Exercícios práticos',
      'Comunidade gigante'
    ]
  },
  {
    id: 'acad-lumina',
    title: 'Lúmina UFRGS',
    provider: 'UFRGS',
    description: 'Plataforma de cursos online abertos da Universidade Federal do Rio Grande do Sul.',
    category: Category.OTHER,
    url: 'https://lumina.ufrgs.br/',
    imageUrl: 'https://picsum.photos/seed/lumina/400/250',
    duration: 'Curta/Média',
    strengths: 'Conteúdo acadêmico de uma das melhores federais do país, com certificado gratuito.',
    benefits: [
      'Ciências Exatas e Humanas',
      'Artes e Literatura',
      'Certificado de universidade federal',
      'Sem pré-requisitos'
    ]
  },
  {
    id: 'acad-poca',
    title: 'PoCA UFSCar',
    provider: 'UFSCar',
    description: 'Portal de Cursos Abertos da Universidade Federal de São Carlos. Tecnologia, Educação e Inclusão.',
    category: Category.OTHER,
    url: 'https://poca.ufscar.br/',
    imageUrl: 'https://picsum.photos/seed/poca/400/250',
    duration: '10h - 60h',
    strengths: 'Forte foco em tecnologia educacional, produção de vídeo e inclusão social.',
    benefits: [
      'Certificado UFSCar',
      'Moodle intuitivo',
      'Materiais para professores',
      'Licenças Creative Commons'
    ]
  },
  {
    id: 'acad-usp',
    title: 'e-Aulas USP',
    provider: 'USP',
    description: 'Portal de videoaulas da Universidade de São Paulo. Acesso livre a disciplinas de graduação e pós.',
    category: Category.OTHER,
    url: 'https://eaulas.usp.br/portal/home',
    imageUrl: 'https://picsum.photos/seed/usp/400/250',
    duration: 'Livre',
    strengths: 'Acesso direto ao que é ensinado nas salas de aula da USP.',
    benefits: [
      'Matemática, Física e Engenharia',
      'Humanidades e Biológicas',
      'Professores titulares da USP',
      'Acervo gigantesco'
    ]
  },

  // --- TECNOLOGIA AVANÇADA (NOVOS) ---
  {
    id: 'tech-ibm',
    title: 'IBM SkillsBuild',
    provider: 'IBM',
    description: 'Plataforma global da IBM para capacitação em Inteligência Artificial, Cybersegurança e Data Science.',
    category: Category.TI,
    url: 'https://skillsbuild.org/pt-br/learners',
    imageUrl: 'https://picsum.photos/seed/ibm/400/250',
    duration: 'Trilhas',
    strengths: 'Foco pesado em tecnologias corporativas emergentes e empregabilidade.',
    benefits: [
      'Badges Digitais IBM',
      'Foco em IA e Segurança',
      'Design Thinking',
      'Mentoria profissional'
    ]
  },
  {
    id: 'tech-salesforce',
    title: 'Salesforce Trailhead',
    provider: 'Salesforce',
    description: 'Aprenda a usar o CRM nº 1 do mundo. Habilidades de negócios, vendas e desenvolvimento.',
    category: Category.BUSINESS,
    url: 'https://trailhead.salesforce.com/pt-BR',
    imageUrl: 'https://picsum.photos/seed/salesforce/400/250',
    duration: 'Gamificado',
    strengths: 'A plataforma mais divertida e gamificada do mercado corporativo. Alta demanda de emprego.',
    benefits: [
      'Gamificação viciante (Ranks)',
      'Alta empregabilidade',
      'Aprenda gestão de clientes',
      'Totalmente gratuito'
    ]
  },
  {
    id: 'tech-samsung',
    title: 'Samsung Ocean',
    provider: 'Samsung',
    description: 'Cursos e workshops sobre desenvolvimento Mobile, Android, IoT e Wearables.',
    category: Category.TI,
    url: 'https://www.oceanbrasil.com/',
    imageUrl: 'https://picsum.photos/seed/samsung/400/250',
    duration: 'Workshops',
    strengths: 'Interação direta com especialistas da indústria mobile.',
    benefits: [
      'Certificados de participação',
      'Foco em Android e IoT',
      'Aulas ao vivo frequentes',
      'Parceria com universidades'
    ]
  },
  {
    id: 'tech-intel',
    title: 'Intel Digital Readiness',
    provider: 'Intel',
    description: 'Cursos sobre Hardware, Inteligência Artificial para Juventude e Cloud.',
    category: Category.TI,
    url: 'https://www.intel.com.br/content/www/br/pt/education/intel-education.html',
    imageUrl: 'https://picsum.photos/seed/intel/400/250',
    duration: 'Variável',
    strengths: 'Entenda o "ferro" (hardware) que roda a IA e a Nuvem.',
    benefits: [
      'Foco em Hardware e IA',
      'Conteúdo técnico profundo',
      'Recursos para educadores',
      'Gratuito'
    ]
  },
  {
    id: 'tech-unity',
    title: 'Unity Learn',
    provider: 'Unity',
    description: 'Aprenda a criar jogos 2D, 3D e Realidade Virtual com a engine mais usada do mundo.',
    category: Category.TI,
    url: 'https://learn.unity.com/',
    imageUrl: 'https://picsum.photos/seed/unity/400/250',
    duration: 'Trilhas Longas',
    strengths: 'O caminho padrão para entrar na indústria de Games.',
    benefits: [
      'Tutoriais passo a passo',
      'Projetos prontos para editar',
      'C# para programação',
      'Certificações (algumas pagas)'
    ]
  },
  {
    id: 'tech-unreal',
    title: 'Unreal Engine Learning',
    provider: 'Epic Games',
    description: 'Cursos oficiais para criar jogos AAA e cenários virtuais para cinema (Mandalorian style).',
    category: Category.TI,
    url: 'https://dev.epicgames.com/community/learning',
    imageUrl: 'https://picsum.photos/seed/unreal/400/250',
    duration: 'Longo',
    strengths: 'Foco em gráficos de altíssima fidelidade e arquitetura virtual.',
    benefits: [
      'Blueprints (programe sem código)',
      'Qualidade cinematográfica',
      'Metahuman Creator',
      'Totalmente free'
    ]
  },

  // --- SAÚDE E CIÊNCIA (NOVOS) ---
  {
    id: 'health-unasus',
    title: 'UNA-SUS',
    provider: 'Governo Federal',
    description: 'O gigante da educação em saúde. Milhões de matrículas, foco em atenção básica e especialidades.',
    category: Category.HEALTH,
    url: 'https://www.unasus.gov.br/cursos/',
    imageUrl: 'https://picsum.photos/seed/unasus/400/250',
    duration: 'Curta/Média',
    strengths: 'O maior acervo de cursos de saúde pública do Brasil.',
    benefits: [
      'Certificados de Universidades Federais',
      'Temas de epidemias a gestão',
      'Para médicos, enfermeiros e agentes',
      'Odontologia inclusa'
    ]
  },
  {
    id: 'health-fiocruz',
    title: 'Campus Virtual Fiocruz',
    provider: 'Fiocruz',
    description: 'Cursos da maior instituição de ciência e tecnologia em saúde da América Latina.',
    category: Category.HEALTH,
    url: 'https://campusvirtual.fiocruz.br/portal/',
    imageUrl: 'https://picsum.photos/seed/fiocruz/400/250',
    duration: 'Variável',
    strengths: 'Excelência científica em vacinas, virologia e saúde coletiva.',
    benefits: [
      'Rigor científico altíssimo',
      'Saúde Pública e Pesquisa',
      'Biossegurança',
      'Gratuito e certificado'
    ]
  },

  // --- AGRONEGÓCIO E TRANSPORTE (SISTEMA S - FALTANTES) ---
  {
    id: 'agro-senar',
    title: 'SENAR EAD',
    provider: 'SENAR',
    description: 'Serviço Nacional de Aprendizagem Rural. Cursos para o homem do campo e negócios rurais.',
    category: Category.INDUSTRY,
    url: 'https://ead.senar.org.br/',
    imageUrl: 'https://picsum.photos/seed/senar/400/250',
    duration: 'Curta/Média',
    strengths: 'Essencial para o agronegócio, desde manejo até gestão da propriedade.',
    benefits: [
      'Gestão de Fazendas',
      'Agricultura de Precisão',
      'Sustentabilidade Rural',
      'Certificado reconhecido no agro'
    ]
  },
  {
    id: 'transp-sest',
    title: 'SEST SENAT',
    provider: 'SEST SENAT',
    description: 'Focado no setor de transporte: Caminhoneiros, Taxistas, Logística e Gestão de Frotas.',
    category: Category.INDUSTRY,
    url: 'https://ead.sestsenat.org.br/',
    imageUrl: 'https://picsum.photos/seed/sest/400/250',
    duration: 'Curta',
    strengths: 'Obrigatório para quem trabalha com logística e transporte no Brasil.',
    benefits: [
      'Segurança no Trânsito',
      'Mecânica Básica',
      'Saúde do Motorista',
      'Logística Integrada'
    ]
  },
  {
    id: 'coop-sescoop',
    title: 'CapacitaCoop',
    provider: 'SESCOOP',
    description: 'Plataforma de ensino do Cooperativismo Brasileiro. Gestão, Liderança e Governança.',
    category: Category.BUSINESS,
    url: 'https://capacita.coop.br/',
    imageUrl: 'https://picsum.photos/seed/sescoop/400/250',
    duration: 'Curta',
    strengths: 'Entenda o modelo de negócios que mais cresce no interior do Brasil.',
    benefits: [
      'Governança Cooperativa',
      'Educação Financeira',
      'Gestão de Pessoas',
      'Certificado do Sistema OCB'
    ]
  },

  // --- NEGÓCIOS E MARKETING (NOVOS) ---
  {
    id: 'mkt-hubspot',
    title: 'HubSpot Academy',
    provider: 'HubSpot',
    description: 'Referência mundial em Inbound Marketing, Vendas e Atendimento ao Cliente.',
    category: Category.BUSINESS,
    url: 'https://academy.hubspot.com/courses',
    imageUrl: 'https://picsum.photos/seed/hubspot/400/250',
    duration: 'Curta/Média',
    strengths: 'Certificações altamente valorizadas por agências e startups.',
    benefits: [
      'Certificações de Mercado',
      'Inbound Marketing',
      'Social Media Strategy',
      'Email Marketing'
    ]
  },
  {
    id: 'mkt-rd',
    title: 'RD University',
    provider: 'RD Station',
    description: 'A universidade da maior empresa de marketing digital do Brasil. Vendas e Marketing.',
    category: Category.BUSINESS,
    url: 'https://rduniversity.com.br/',
    imageUrl: 'https://picsum.photos/seed/rd/400/250',
    duration: 'Curta',
    strengths: 'Foco na realidade do mercado brasileiro de marketing digital.',
    benefits: [
      'Marketing Introdutório Grátis',
      'Vendas B2B',
      'Customer Success',
      'Certificado RD'
    ]
  },
  {
    id: 'biz-omie',
    title: 'Omie Academy',
    provider: 'Omie',
    description: 'Educação empreendedora, contabilidade e gestão para PMEs.',
    category: Category.BUSINESS,
    url: 'https://www.omie.com.br/omie-academy',
    imageUrl: 'https://picsum.photos/seed/omie/400/250',
    duration: 'Curta',
    strengths: 'Ótimo para contadores e pequenos empresários entenderem gestão.',
    benefits: [
      'Liderança e Vendas',
      'Contabilidade Digital',
      'Empreendedorismo',
      'Gratuito'
    ]
  },
  {
    id: 'biz-endeavor',
    title: 'Endeavor Brasil',
    provider: 'Endeavor',
    description: 'Conteúdo para empreendedores de alto impacto. Scale-ups, investimentos e estratégia.',
    category: Category.BUSINESS,
    url: 'https://endeavor.org.br/',
    imageUrl: 'https://picsum.photos/seed/endeavor/400/250',
    duration: 'Artigos/Vídeos',
    strengths: 'Mentoria passiva com os maiores empreendedores do país.',
    benefits: [
      'Casos reais de sucesso',
      'Finanças para crescimento',
      'Gestão de gente',
      'Estratégia de expansão'
    ]
  },

  // --- OUTROS E ESPECÍFICOS (NOVOS) ---
  {
    id: 'gov-cnj',
    title: 'CEAJUD (CNJ)',
    provider: 'Conselho Nacional de Justiça',
    description: 'Cursos voltados para o poder judiciário, mediação, conciliação e gestão de tribunais.',
    category: Category.ADMIN,
    url: 'https://www.cnj.jus.br/formacao-e-capacitacao/ceajud/',
    imageUrl: 'https://picsum.photos/seed/cnj/400/250',
    duration: 'Variável',
    strengths: 'Fundamental para servidores da justiça e advogados.',
    benefits: [
      'Gestão Judiciária',
      'Mediação de Conflitos',
      'Ética no Serviço Público',
      'Oficial do CNJ'
    ]
  },
  {
    id: 'gov-turismo',
    title: 'Gestor de Turismo',
    provider: 'Min. do Turismo',
    description: 'Qualificação para o setor de turismo. Atendimento, Inglês instrumental e Gestão.',
    category: Category.OTHER,
    url: 'https://bityli.com/gestor-turismo-mtur', // Link genérico pois muda muito, mas o portal existe
    imageUrl: 'https://picsum.photos/seed/turismo/400/250',
    duration: 'Curta',
    strengths: 'Apoio ao setor que mais emprega no Brasil.',
    benefits: [
      'Atendimento ao Turista',
      'Gestão de Agências',
      'Segurança Sanitária',
      'Gratuito'
    ]
  },
  {
    id: 'math-impa',
    title: 'IMPA (Matemática)',
    provider: 'IMPA',
    description: 'Instituto de Matemática Pura e Aplicada. O nível mais alto da matemática no Brasil.',
    category: Category.OTHER,
    url: 'https://impa.br/ensino/',
    imageUrl: 'https://picsum.photos/seed/impa/400/250',
    duration: 'Aulas',
    strengths: 'Para quem ama matemática de verdade. Olimpíadas e Pós-Graduação.',
    benefits: [
      'Portal da Matemática (OBMEP)',
      'Aulas de Mestrado/Doutorado',
      'Divulgação Científica',
      'Excelência mundial'
    ]
  },
  {
    id: 'data-escola',
    title: 'Escola de Dados',
    provider: 'Open Knowledge',
    description: 'Aprenda a lidar com dados abertos, jornalismo de dados e transparência.',
    category: Category.TI,
    url: 'https://escoladedados.org/',
    imageUrl: 'https://picsum.photos/seed/data/400/250',
    duration: 'Tutoriais',
    strengths: 'Foco em dados para impacto social e jornalismo.',
    benefits: [
      'Python para dados',
      'Limpeza de dados',
      'Visualização de dados',
      'Comunidade aberta'
    ]
  },
  {
    id: 'lang-duolingo',
    title: 'Duolingo Web',
    provider: 'Duolingo',
    description: 'A maneira mais popular do mundo de aprender idiomas de graça. Inglês, Espanhol, Francês e mais.',
    category: Category.LANGUAGES,
    url: 'https://pt.duolingo.com/',
    imageUrl: 'https://picsum.photos/seed/duo/400/250',
    duration: 'Livre',
    strengths: 'Gamificação que cria o hábito de estudar todo dia.',
    benefits: [
      'Totalmente gratuito',
      'Aprenda brincando',
      'Inglês, Espanhol, Alemão',
      'Teste de proficiência (pago, curso free)'
    ]
  },
  {
    id: 'lang-bbc',
    title: 'BBC Learning English',
    provider: 'BBC',
    description: 'Recursos fantásticos para aprender inglês com notícias e cultura britânica.',
    category: Category.LANGUAGES,
    url: 'https://www.bbc.co.uk/learningenglish/',
    imageUrl: 'https://picsum.photos/seed/bbc/400/250',
    duration: 'Livre',
    strengths: 'Inglês real, usado no dia a dia e nas notícias.',
    benefits: [
      'Gramática, Vocabulário, Notícias',
      'Inglês para Negócios',
      'Pronúncia Britânica',
      'Qualidade BBC'
    ]
  },
  {
    id: 'plat-coursera',
    title: 'Coursera (Cursos Grátis)',
    provider: 'Várias Universidades',
    description: 'Acesso a cursos de Stanford, Yale, Google e IBM. Muitos permitem assistir aulas de graça ("Audit").',
    category: Category.OTHER,
    url: 'https://www.coursera.org/courses?query=free',
    imageUrl: 'https://picsum.photos/seed/coursera/400/250',
    duration: 'Variável',
    strengths: 'A maior plataforma de MOOCs do mundo.',
    benefits: [
      'Universidades de elite mundial',
      'Opção "Audit" (Ouvinte) grátis',
      'Legendas em português (maioria)',
      'Tecnologia, Negócios, Artes'
    ]
  },
  {
    id: 'plat-edx',
    title: 'edX (Free Courses)',
    provider: 'Harvard & MIT',
    description: 'Fundada por Harvard e MIT. Cursos de nível universitário gratuitos (certificado pago).',
    category: Category.OTHER,
    url: 'https://www.edx.org/',
    imageUrl: 'https://picsum.photos/seed/edx/400/250',
    duration: 'Variável',
    strengths: 'Rigor acadêmico e cursos de Computer Science renomados.',
    benefits: [
      'Acesso gratuito ao conteúdo',
      'Harvard, MIT, Berkeley',
      'CS50 original',
      'Cursos de longa duração'
    ]
  },
  {
    id: 'plat-udemy',
    title: 'Udemy (Seção Gratuita)',
    provider: 'Instrutores Diversos',
    description: 'Milhares de cursos gratuitos criados por instrutores independentes. Qualidade variável, mas muito conteúdo.',
    category: Category.OTHER,
    url: 'https://www.udemy.com/courses/free/',
    imageUrl: 'https://picsum.photos/seed/udemy/400/250',
    duration: 'Curta',
    strengths: 'Quantidade massiva de tutoriais rápidos sobre ferramentas específicas.',
    benefits: [
      'Tutoriais de software',
      'Marketing rápido',
      'Produtividade',
      'Sempre tem algo novo'
    ]
  },
  {
    id: 'inst-tim',
    title: 'Instituto TIM',
    provider: 'TIM',
    description: 'Cursos livres focados em ciência, tecnologia e matemática para professores e alunos.',
    category: Category.TI,
    url: 'https://mooc.institutotim.org.br/',
    imageUrl: 'https://picsum.photos/seed/tim/400/250',
    duration: 'Curta',
    strengths: 'Focado em formação de professores e programação criativa.',
    benefits: [
      'Programação para crianças',
      'Formação docente',
      'Software livre',
      'Plataforma MOOC própria'
    ]
  },

  // --- GOVERNO E ADMINISTRAÇÃO PÚBLICA (ORIGINAIS MANTIDOS) ---
  {
    id: 'gov-1',
    title: 'Escola Virtual Gov (EV.G)',
    provider: 'Governo Federal',
    description: 'O maior portal de cursos do governo. Oferece capacitação em gestão pública, dados, ética e inovação.',
    category: Category.ADMIN,
    url: 'https://www.escolavirtual.gov.br/catalogo-cursos',
    imageUrl: 'https://picsum.photos/seed/evg/400/250',
    duration: '10h - 80h',
    strengths: 'Certificação aceita na maioria dos concursos públicos e processos seletivos do governo.',
    benefits: [
      'Certificado Gratuito e Validado',
      'Aceito para progressão de carreira pública',
      'Conteúdo produzido por especialistas da ENAP',
      'Totalmente Online'
    ]
  },
  {
    id: 'gov-2',
    title: 'Saberes - Senado Federal',
    provider: 'Senado Federal',
    description: 'Cursos de excelência sobre processo legislativo, política, direito e administração pública.',
    category: Category.ADMIN,
    url: 'https://saberes.senado.leg.br/',
    imageUrl: 'https://picsum.photos/seed/senado/400/250',
    duration: 'Variável',
    strengths: 'Melhor fonte para entender Direito Constitucional e Processo Legislativo no Brasil.',
    benefits: [
      'Sem tutoria (faça no seu tempo)',
      'Certificado de alta credibilidade',
      'Foco em Cidadania e Direito',
      'Material didático rico em PDF'
    ]
  },
  {
    id: 'gov-3',
    title: 'Escola da Câmara',
    provider: 'Câmara dos Deputados',
    description: 'Educação para democracia. Cursos sobre papel do legislativo, orçamento público e gestão.',
    category: Category.ADMIN,
    url: 'https://aprender.camara.leg.br/',
    imageUrl: 'https://picsum.photos/seed/camara/400/250',
    duration: 'Variável',
    strengths: 'Profundidade técnica sobre como funcionam as leis e o orçamento brasileiro.',
    benefits: [
      'Cursos sobre Orçamento Público',
      'Processo Legislativo Passo a Passo',
      'Certificação Gratuita',
      'Conteúdo Cidadão'
    ]
  },
  {
    id: 'gov-4',
    title: 'Escola do Trabalhador 4.0',
    provider: 'Gov Federal + Microsoft',
    description: 'Parceria focada em empregabilidade digital. Cursos de TI, produtividade e busca de emprego.',
    category: Category.TI,
    url: 'https://www.escoladotrabalhador40.com.br/',
    imageUrl: 'https://picsum.photos/seed/trab40/400/250',
    duration: '10h - 40h',
    strengths: 'Foco total em conseguir emprego e desenvolver habilidades digitais modernas.',
    benefits: [
      'Parceria oficial com a Microsoft',
      'Trilhas de carreira completas',
      'Acesso a ferramentas Office',
      'Focado no mercado de trabalho atual'
    ]
  },
  {
    id: 'gov-tcu',
    title: 'Instituto Serzedello (TCU)',
    provider: 'Tribunal de Contas da União',
    description: 'Cursos voltados para controle externo, licitações, contratos e auditoria governamental.',
    category: Category.ADMIN,
    url: 'https://isc.tcu.gov.br/',
    imageUrl: 'https://picsum.photos/seed/tcu/400/250',
    duration: 'Curta e Média',
    strengths: 'A maior referência nacional em Licitações e Contratos Administrativos.',
    benefits: [
      'Essencial para quem lida com dinheiro público',
      'Atualizado com a Nova Lei de Licitações',
      'Certificado de peso curricular',
      'Conteúdo técnico rigoroso'
    ]
  },
  {
    id: 'gov-ipea',
    title: 'IPEA Capacitação',
    provider: 'IPEA',
    description: 'Cursos focados em Políticas Públicas, Economia e Desenvolvimento do Brasil.',
    category: Category.ADMIN,
    url: 'https://www.ipea.gov.br/portal/cursos',
    imageUrl: 'https://picsum.photos/seed/ipea/400/250',
    duration: 'Média',
    strengths: 'Conteúdo de elite sobre economia aplicada e planejamento governamental.',
    benefits: [
      'Baseado em pesquisas oficiais',
      'Ideal para gestores públicos',
      'Análise de dados econômicos',
      'Certificação Federal'
    ]
  },

  // --- FINANÇAS E ECONOMIA (ORIGINAIS) ---
  {
    id: 'fin-b3',
    title: 'B3 Educação',
    provider: 'B3 (Bolsa do Brasil)',
    description: 'Aprenda sobre investimentos, ações, tesouro direto e finanças pessoais com a Bolsa de Valores oficial.',
    category: Category.BUSINESS,
    url: 'https://edu.b3.com.br/',
    imageUrl: 'https://picsum.photos/seed/b3/400/250',
    duration: 'Curta',
    strengths: 'A fonte mais segura para começar a investir na Bolsa de Valores.',
    benefits: [
      'Conteúdo oficial do mercado financeiro',
      'Desde o básico até derivativos',
      'Certificado da B3',
      'Simuladores de investimento'
    ]
  },
  {
    id: 'fin-bcb',
    title: 'Cidadania Financeira',
    provider: 'Banco Central do Brasil',
    description: 'Gestão de finanças pessoais e compreensão do sistema financeiro nacional.',
    category: Category.BUSINESS,
    url: 'https://cidadaniafinanceira.bcb.gov.br/treinamento/',
    imageUrl: 'https://picsum.photos/seed/bcb/400/250',
    duration: 'Curta',
    strengths: 'Educação financeira imparcial e focada na saúde do seu bolso.',
    benefits: [
      'Aprenda a sair das dívidas',
      'Entenda juros e inflação',
      'Conteúdo oficial do BC',
      'Linguagem simples'
    ]
  },

  // --- TECNOLOGIA ORIGINAIS ---
  {
    id: 'tech-1',
    title: 'Microsoft Learn',
    provider: 'Microsoft',
    description: 'Plataforma oficial da Microsoft. Aprenda Azure, .NET, AI, Dados e Power BI do zero ao avançado.',
    category: Category.TI,
    url: 'https://learn.microsoft.com/pt-br/training/',
    imageUrl: 'https://picsum.photos/seed/mslearn/400/250',
    duration: 'Trilhas Completas',
    strengths: 'Conteúdo técnico mais atualizado sobre tecnologias Microsoft e Nuvem (Azure).',
    benefits: [
      'Laboratórios práticos (Sandbox) grátis',
      'Preparação para Certificações Oficiais',
      'Gamificação (pontos e troféus)',
      'Trilhas do iniciante ao arquiteto'
    ]
  },
  {
    id: 'tech-2',
    title: 'Google Ateliê Digital',
    provider: 'Google',
    description: 'Cursos gratuitos de marketing digital, dados, IA e desenvolvimento de carreira.',
    category: Category.TI,
    url: 'https://grow.google/intl/pt-BR_br/',
    imageUrl: 'https://picsum.photos/seed/google/400/250',
    duration: 'Variável',
    strengths: 'Excelente para quem quer empreender ou trabalhar com Marketing Digital.',
    benefits: [
      'Certificado do Google',
      'Foco em Marketing e Dados',
      'Vídeos curtos e diretos',
      'Ferramentas práticas para negócios'
    ]
  },
  {
    id: 'tech-3',
    title: 'AWS Educate / Skill Builder',
    provider: 'Amazon AWS',
    description: 'Aprenda Computação em Nuvem (Cloud) com a líder de mercado. Cursos gratuitos para iniciantes.',
    category: Category.TI,
    url: 'https://explore.skillbuilder.aws/learn',
    imageUrl: 'https://picsum.photos/seed/aws/400/250',
    duration: 'Variável',
    strengths: 'A porta de entrada para uma das carreiras mais bem pagas de TI (Cloud Computing).',
    benefits: [
      'Badges digitais para LinkedIn',
      'Treinamento oficial da Amazon',
      'Jogos educativos (Cloud Quest)',
      'Conteúdo em Português disponível'
    ]
  },
  {
    id: 'tech-cisco',
    title: 'Cisco Networking Academy',
    provider: 'Cisco',
    description: 'Padrão ouro em cursos de Redes de Computadores, Cibersegurança e Internet das Coisas (IoT).',
    category: Category.TI,
    url: 'https://www.netacad.com/portal/web/pt-br/courses/all-courses',
    imageUrl: 'https://picsum.photos/seed/cisco/400/250',
    duration: 'Longa',
    strengths: 'O curso de "Packet Tracer" e "Cybersecurity" são essenciais para infraestrutura de TI.',
    benefits: [
      'Simulador de redes profissional (Packet Tracer)',
      'Reconhecimento global',
      'Badges digitais valiosos',
      'Comunidade global de alunos'
    ]
  },
  {
    id: 'tech-oracle',
    title: 'Oracle University',
    provider: 'Oracle',
    description: 'Treinamentos gratuitos em Java, Banco de Dados SQL e Oracle Cloud Infrastructure (OCI).',
    category: Category.TI,
    url: 'https://education.oracle.com/pt_BR/free_training',
    imageUrl: 'https://picsum.photos/seed/oracle/400/250',
    duration: 'Longo prazo',
    strengths: 'Referência mundial em Banco de Dados e linguagem Java.',
    benefits: [
      'Treinamento direto do fabricante',
      'Alta demanda corporativa',
      'Cursos profundos e técnicos',
      'Preparatório para certificação'
    ]
  },
  {
    id: 'tech-fiap',
    title: 'FIAP ON (Nano Courses)',
    provider: 'FIAP',
    description: 'Cursos rápidos (Nano) de uma das melhores faculdades de tecnologia do Brasil. Python, DevOps e Cloud.',
    category: Category.TI,
    url: 'https://on.fiap.com.br/',
    imageUrl: 'https://picsum.photos/seed/fiap/400/250',
    duration: '40h - 60h',
    strengths: 'Qualidade acadêmica de ponta em formatos curtos e diretos.',
    benefits: [
      'Certificado FIAP',
      'Conteúdo muito atualizado',
      'Foco em tendências (Big Data, IoT)',
      'Totalmente gratuito'
    ]
  },
  {
    id: 'tech-fcc',
    title: 'FreeCodeCamp',
    provider: 'FreeCodeCamp.org',
    description: 'Uma das maiores comunidades de aprendizado de programação do mundo. Aprenda Web, Python e Dados.',
    category: Category.TI,
    url: 'https://www.freecodecamp.org/portuguese/',
    imageUrl: 'https://picsum.photos/seed/fcc/400/250',
    duration: '300h (Certificações)',
    strengths: 'Aprenda fazendo: você escreve código no navegador desde a primeira aula.',
    benefits: [
      'Certificações robustas (300 horas cada)',
      'Projetos práticos para portfólio',
      'Completamente gratuito (sem paywall)',
      'Versão em Português disponível'
    ]
  },
  {
    id: 'tech-rocket',
    title: 'Rocketseat Discover',
    provider: 'Rocketseat',
    description: 'Curso introdutório completo para quem quer se tornar programador Web (HTML, CSS, JS).',
    category: Category.TI,
    url: 'https://www.rocketseat.com.br/discover',
    imageUrl: 'https://picsum.photos/seed/rocket/400/250',
    duration: '5h - 10h',
    strengths: 'Didática jovem, moderna e direto ao ponto. Ótimo para o primeiro contato com código.',
    benefits: [
      'Comunidade ativa no Discord',
      'Foco em tecnologias modernas',
      'Plataforma gamificada',
      'Excelente UI/UX'
    ]
  },

  // --- NEGÓCIOS E MARKETING (ORIGINAIS) ---
  {
    id: 'biz-rock',
    title: 'Rock University',
    provider: 'Rock Content',
    description: 'A maior referência do Brasil em Marketing de Conteúdo, Inbound Marketing e SEO.',
    category: Category.BUSINESS,
    url: 'https://university.rockcontent.com/cursos',
    imageUrl: 'https://picsum.photos/seed/rock/400/250',
    duration: 'Curta',
    strengths: 'Obrigatório para quem quer trabalhar com Marketing Digital no Brasil.',
    benefits: [
      'Certificações reconhecidas no mercado',
      'Foco total em Marketing Digital',
      'Professores referência na área',
      'Vários cursos gratuitos'
    ]
  },
  {
    id: 'edu-veduca',
    title: 'Veduca',
    provider: 'Veduca (USP/FIA)',
    description: 'Plataforma que democratiza o conteúdo de grandes universidades como USP e professores da FIA.',
    category: Category.BUSINESS,
    url: 'https://veduca.org/collections/cursos-gratuitos',
    imageUrl: 'https://picsum.photos/seed/veduca/400/250',
    duration: 'Média duração',
    strengths: 'Aulas com professores renomados da USP e do mercado executivo.',
    benefits: [
      'Conteúdo universitário de ponta',
      'Foco em Gestão e Engenharia',
      'Aulas em vídeo de alta qualidade',
      'Certificado (alguns pagos, conteúdo grátis)'
    ]
  },
  {
    id: 'edu-3',
    title: 'SEBRAE EAD',
    provider: 'SEBRAE',
    description: 'A referência para quem quer abrir ou gerir um negócio. Marketing, Finanças, MEI e Inovação.',
    category: Category.BUSINESS,
    url: 'https://www.sebrae.com.br/sites/PortalSebrae/cursosonline',
    imageUrl: 'https://picsum.photos/seed/sebrae/400/250',
    duration: 'Variável',
    strengths: 'Indispensável para microempreendedores (MEI) e donos de pequenos negócios.',
    benefits: [
      'Focado em gerar renda',
      'Jogos e ferramentas de gestão',
      'Linguagem simples e acessível',
      'Whatsapp para dúvidas em alguns cursos'
    ]
  },
  {
    id: 'edu-5',
    title: 'FGV Online Gratuitos',
    provider: 'Fundação Getúlio Vargas',
    description: 'Cursos de alto nível acadêmico em Direito, Economia, Gestão e Relações Internacionais.',
    category: Category.BUSINESS,
    url: 'https://educacao-executiva.fgv.br/cursos/gratuitos',
    imageUrl: 'https://picsum.photos/seed/fgv/400/250',
    duration: '5h - 30h',
    strengths: 'Peso acadêmico de uma das melhores faculdades de negócios do mundo.',
    benefits: [
      'Conteúdo universitário',
      'Ideal para horas complementares',
      'Professores renomados',
      'Foco em teoria e estratégia'
    ]
  },

  // --- INDÚSTRIA, COMÉRCIO E SERVIÇOS (ORIGINAIS) ---
  {
    id: 'edu-senac',
    title: 'SENAC EAD Gratuito',
    provider: 'SENAC',
    description: 'Excelência em Comércio, Turismo, Gastronomia e Serviços. Programa Senac Gratuidade (PSG).',
    category: Category.OTHER,
    url: 'https://www.ead.senac.br/gratuito/',
    imageUrl: 'https://picsum.photos/seed/senac/400/250',
    duration: 'Variável',
    strengths: 'Líder absoluto na formação para o comércio e serviços no Brasil.',
    benefits: [
      'Forte empregabilidade no comércio',
      'Cursos profissionalizantes',
      'Qualidade Senac',
      'Grande variedade de áreas'
    ]
  },
  {
    id: 'edu-2',
    title: 'Mundo SENAI',
    provider: 'SENAI',
    description: 'Cursos autoinstrucionais para indústria: Mecânica, TI, Logística, Finanças e Empreendedorismo.',
    category: Category.INDUSTRY,
    url: 'https://www.mundosenai.com.br/cursos/gratuitos/',
    imageUrl: 'https://picsum.photos/seed/senai/400/250',
    duration: '14h - 40h',
    strengths: 'O nome mais forte da indústria brasileira no seu currículo.',
    benefits: [
      'Foco prático e industrial',
      'Reconhecimento nacional',
      'Cursos rápidos e objetivos',
      'Simuladores e conteúdo interativo'
    ]
  },
  {
    id: 'agro-embrapa',
    title: 'Embrapa e-Campo',
    provider: 'Embrapa',
    description: 'Vitrine de capacitações online da maior empresa de pesquisa agropecuária dos trópicos.',
    category: Category.INDUSTRY,
    url: 'https://www.embrapa.br/e-campo',
    imageUrl: 'https://picsum.photos/seed/embrapa/400/250',
    duration: 'Variável',
    strengths: 'Conhecimento técnico direto da fonte para produtores rurais e agrônomos.',
    benefits: [
      'Tecnologias agropecuárias de ponta',
      'Foco em sustentabilidade e produção',
      'Cursos técnicos específicos',
      'Gratuito e oficial'
    ]
  },
  {
    id: 'spec-anac',
    title: 'Portal de Capacitação ANAC',
    provider: 'ANAC',
    description: 'Cursos sobre aviação civil, segurança de voo e regulamentação aérea.',
    category: Category.INDUSTRY,
    url: 'https://capacitacao.anac.gov.br/',
    imageUrl: 'https://picsum.photos/seed/anac/400/250',
    duration: 'Variável',
    strengths: 'Essencial para pilotos, mecânicos e entusiastas da aviação.',
    benefits: [
      'Conteúdo regulatório oficial',
      'Segurança operacional (SGSO)',
      'Inglês Técnico para Aviação (grátis)',
      'Certificado da Agência Reguladora'
    ]
  },

  // --- INSTITUIÇÕES GERAIS (ORIGINAIS) ---
  {
    id: 'edu-ciee',
    title: 'CIEE Saber Virtual',
    provider: 'CIEE',
    description: 'Cursos rápidos voltados para estagiários e jovens aprendizes: Postura profissional, Excel e Lógica.',
    category: Category.SOFT_SKILLS,
    url: 'https://portal.ciee.org.br/estudantes/saber-virtual/',
    imageUrl: 'https://picsum.photos/seed/ciee/400/250',
    duration: 'Curta duração',
    strengths: 'Ideal para jovens que buscam a primeira oportunidade de estágio ou emprego.',
    benefits: [
      'Certificados válidos para horas complementares',
      'Foco em Soft Skills (Comportamento)',
      'Preparação para entrevistas',
      'Cursos de reforço gramatical e matemático'
    ]
  },
  {
    id: 'edu-1',
    title: 'Moodle IFRS',
    provider: 'IFRS',
    description: 'Um dos maiores portais de EAD gratuito do país. Cursos de inglês, programação, exatas e mais.',
    category: Category.OTHER,
    url: 'https://moodle.ifrs.edu.br/course/index.php?categoryid=38',
    imageUrl: 'https://picsum.photos/seed/ifrs/400/250',
    duration: '20h - 120h',
    strengths: 'Qualidade de Instituto Federal com enorme variedade de temas acadêmicos e técnicos.',
    benefits: [
      'Certificado de Instituição Federal',
      'Cursos de longa duração',
      'Abrange áreas do ensino médio ao superior',
      'Totalmente gratuito'
    ]
  },
  {
    id: 'edu-4',
    title: 'Fundação Bradesco',
    provider: 'Escola Virtual',
    description: 'Clássico da educação gratuita. Pacote Office, Desenvolvimento Web, Administração e Contabilidade.',
    category: Category.OTHER,
    url: 'https://www.ev.org.br',
    imageUrl: 'https://picsum.photos/seed/bradesco/400/250',
    duration: 'Curta/Média',
    strengths: 'A plataforma mais amigável e tradicional de cursos livres do Brasil.',
    benefits: [
      'Certificação automática',
      'Excelentes cursos de Office (Excel/Word)',
      'Plataforma muito estável',
      'Trilhas de aprendizado claras'
    ]
  },
  {
    id: 'edu-unesp',
    title: 'Unesp Aberta',
    provider: 'Unesp',
    description: 'Ambiente de aprendizagem aberto da Universidade Estadual Paulista. Acesso livre ao conhecimento acadêmico.',
    category: Category.OTHER,
    url: 'https://unespaberta.ead.unesp.br/',
    imageUrl: 'https://picsum.photos/seed/unesp/400/250',
    duration: 'Livre',
    strengths: 'Democratização total do saber acadêmico de uma universidade pública.',
    benefits: [
      'Sem pré-requisitos',
      'Conteúdo de graduação',
      'Diversas áreas (Humanas, Exatas, Bio)',
      'Material de apoio rico'
    ]
  },
  {
    id: 'edu-estudar',
    title: 'Fundação Estudar',
    provider: 'Fundação Estudar',
    description: 'Cursos focados em liderança, autoconhecimento, produtividade e processos seletivos.',
    category: Category.SOFT_SKILLS,
    url: 'https://www.estudar.org.br/',
    imageUrl: 'https://picsum.photos/seed/estudar/400/250',
    duration: 'Curta',
    strengths: 'Melhor lugar para desenvolver mentalidade de liderança e carreira.',
    benefits: [
      'Foco em alta performance',
      'Histórias inspiradoras',
      'Ferramentas práticas de gestão de tempo',
      'Networking'
    ]
  },

  // --- SAÚDE E MEIO AMBIENTE (ORIGINAIS) ---
  {
    id: 'health-1',
    title: 'AVASUS',
    provider: 'Ministério da Saúde',
    description: 'Ambiente Virtual de Aprendizagem do SUS. Cursos técnicos e livres para área da saúde.',
    category: Category.HEALTH,
    url: 'https://avasus.ufrn.br/',
    imageUrl: 'https://picsum.photos/seed/avasus/400/250',
    duration: 'Variável',
    strengths: 'Conteúdo oficial do Ministério da Saúde para profissionais e estudantes.',
    benefits: [
      'Protocolos oficiais do SUS',
      'Certificação universitária (UFRN e outras)',
      'Grande variedade de especialidades',
      'Aberto à população geral'
    ]
  },
  {
    id: 'health-einstein',
    title: 'Einstein Ensino',
    provider: 'Hospital Albert Einstein',
    description: 'Cursos abertos oferecidos por um dos hospitais de maior referência na América Latina.',
    category: Category.HEALTH,
    url: 'https://ensino.einstein.br/cursos_abertos',
    imageUrl: 'https://picsum.photos/seed/einstein/400/250',
    duration: 'Curta',
    strengths: 'Qualidade técnica de ponta em medicina e enfermagem.',
    benefits: [
      'Aulas com especialistas do Einstein',
      'Temas atuais (Covid, UTI, Segurança do Paciente)',
      'Interface moderna',
      'Certificado de participação'
    ]
  },
  {
    id: 'spec-ana',
    title: 'ANA Capacitação',
    provider: 'Agência Nacional de Águas',
    description: 'Cursos sobre recursos hídricos, gestão da água, saneamento e meio ambiente.',
    category: Category.OTHER,
    url: 'https://capacitacao.ana.gov.br/',
    imageUrl: 'https://picsum.photos/seed/ana/400/250',
    duration: 'Média',
    strengths: 'Crucial para área ambiental e gestão de recursos naturais.',
    benefits: [
      'Foco em sustentabilidade hídrica',
      'Gestão de bacias hidrográficas',
      'Legislação ambiental',
      'Totalmente gratuito'
    ]
  },

  // --- IDIOMAS E INTERNACIONAL (ORIGINAIS) ---
  {
    id: 'lang-1',
    title: 'Kultivi',
    provider: 'Kultivi',
    description: 'Cursos completos de Inglês, Espanhol, Francês e preparatórios para Concursos e OAB.',
    category: Category.LANGUAGES,
    url: 'https://kultivi.com/',
    imageUrl: 'https://picsum.photos/seed/kultivi/400/250',
    duration: 'Longa duração',
    strengths: 'O único que oferece cursos de idiomas completos (básico ao avançado) gratuitamente.',
    benefits: [
      'Material de apoio para download',
      'Professores carismáticos',
      'Comunidade de alunos',
      'Sem limite de acesso'
    ]
  },
  {
    id: 'intl-harvard',
    title: 'Harvard Online (Free)',
    provider: 'Harvard University',
    description: 'Cursos gratuitos da Universidade de Harvard. Inclui o famoso CS50 (Ciência da Computação).',
    category: Category.OTHER,
    url: 'https://pll.harvard.edu/catalog/free',
    imageUrl: 'https://picsum.photos/seed/harvard/400/250',
    duration: 'Semestral',
    strengths: 'Acesso ao conteúdo da universidade mais prestigiada do mundo.',
    benefits: [
      'Conteúdo de nível Ivy League',
      'Curso CS50 (lendário em TI)',
      'Humanidades e Ciências',
      'Opção de certificado pago (audit grátis)'
    ]
  },
  {
    id: 'intl-khan',
    title: 'Khan Academy',
    provider: 'Khan Academy',
    description: 'A melhor plataforma mundial para reforço escolar, matemática, ciências e programação básica.',
    category: Category.OTHER,
    url: 'https://pt.khanacademy.org/',
    imageUrl: 'https://picsum.photos/seed/khan/400/250',
    duration: 'Livre',
    strengths: 'A melhor didática do mundo para aprender Matemática e Ciências do zero.',
    benefits: [
      'Sistema adaptativo (aprende com você)',
      'Gamificação motivadora',
      'Português do Brasil',
      'Cobre do ensino fundamental ao superior'
    ]
  }
];