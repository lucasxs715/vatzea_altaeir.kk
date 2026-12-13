export type ProductCategory = 'todas' | 'mesas' | 'assentos' | 'aparadores' | 'sob-medida';

export interface ProductFinish {
  id: string;
  name: string;
  swatchHex: string;
  description: string;
}

export interface FurniturePiece {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'todas'>;
  categoryLabel: string;
  materials: string;
  dimensions: string;
  leadTime: string;
  shortDescription: string;
  benefit: string;
  editorialNotes: string;
  image: string;
  imageAlt: string;
  finishes: ProductFinish[];
}

export interface StudioService {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export interface PillarItem {
  index: string;
  title: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  environment: string;
  materials: string;
  description: string;
  image: string;
  imageAlt: string;
  aspectClass: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const STUDIO_INFO = {
  brandName: 'Várzea Atelier',
  tagline: 'Mobiliário Autoral e Marcenaria Arquitetônica',
  city: 'São Paulo — SP',
  neighborhood: 'Jardins',
  address: 'Alameda Gabriel Monteiro da Silva, 1.480',
  hours: 'Seg a Sex, 10h às 19h · Sáb, 10h às 15h',
  whatsappDisplay: '(11) 99999-0148',
  whatsappDigits: '5511999990148',
  email: 'atendimento@varzeaatelier.com.br',
  instagramHandle: '@varzea.atelier',
  instagramUrl: 'https://instagram.com/varzea.atelier',
};

export const CATEGORY_FILTERS: { id: ProductCategory; label: string }[] = [
  { id: 'todas', label: 'Todas as Peças' },
  { id: 'mesas', label: 'Mesas' },
  { id: 'assentos', label: 'Assentos' },
  { id: 'aparadores', label: 'Aparadores' },
  { id: 'sob-medida', label: 'Sob Medida' },
];

export const FURNITURE_PIECES: FurniturePiece[] = [
  {
    id: 'mesa-onda',
    name: 'Mesa Onda',
    category: 'mesas',
    categoryLabel: 'Mesas',
    materials: 'Nogueira Maciça · Óleo-Cera Natural',
    dimensions: '240 × 110 × 75 cm',
    leadTime: '45 dias úteis',
    shortDescription:
      'Tampo orgânico com bordas esculpidas à mão e pés contínuos que nascem da própria estrutura superior sem emendas aparentes.',
    benefit: 'Transição fluida sem quinas vivas, ideal para circulação leve em salas de jantar.',
    editorialNotes:
      'Esculpida a partir de pranchas selecionadas de nogueira americana com secagem controlada em estufa. Os pés recebem usinagem de cinco eixos e lixamento manual progressivo até atingir toque acetinado.',
    image: '/assets/aistudio/03-produto-mesa-onda_245ad2c9.jpg',
    imageAlt: 'Mesa Onda em nogueira maciça com pés orgânicos esculpidos em ambiente iluminado',
    finishes: [
      {
        id: 'nogueira-natural',
        name: 'Nogueira Natural Fosca',
        swatchHex: '#5A3B28',
        description: 'Acabamento em óleo vegetal que preserva os poros abertos e a textura da madeira.',
      },
      {
        id: 'imbuia-tostada',
        name: 'Imbuia Tostada',
        swatchHex: '#3B271C',
        description: 'Tom mais profundo e fechado com proteção acetinada resistente a líquidos.',
      },
      {
        id: 'freijo-lavado',
        name: 'Freijó Lavado',
        swatchHex: '#8E6D4F',
        description: 'Tonalidade clara de veios retos para ambientes de alta luminosidade.',
      },
    ],
  },
  {
    id: 'poltrona-brisa',
    name: 'Poltrona Brisa',
    category: 'assentos',
    categoryLabel: 'Assentos',
    materials: 'Nogueira Esculpida · Bouclé Lã Natural',
    dimensions: '78 × 82 × 74 cm',
    leadTime: '35 dias úteis',
    shortDescription:
      'Estrutura anatômica em madeira maciça com apoios de braço orgânicos e estofamento generoso em bouclé belga.',
    benefit: 'Ergonomia reclinada pensada para leitura prolongada e estar contemporâneo.',
    editorialNotes:
      'As junções dos braços e pés utilizam espigas duplas travadas manualmente. As almofadas combinam espuma de alta resiliência com manta de pluma sintética hipoalergênica.',
    image: '/assets/aistudio/04-produto-poltrona-brisa_c879b097.jpg',
    imageAlt: 'Poltrona Brisa com estrutura de nogueira esculpida e estofado bouclé marfim',
    finishes: [
      {
        id: 'boucle-marfim',
        name: 'Bouclé Marfim · Nogueira',
        swatchHex: '#E5DDD0',
        description: 'Tecido bouclé de trama densa em tom mineral combinado à madeira escura.',
      },
      {
        id: 'linho-cru',
        name: 'Linho Belga Cru · Freijó',
        swatchHex: '#D5CBB8',
        description: 'Linho 100% natural com toque seco sobre estrutura em freijó claro.',
      },
      {
        id: 'couro-conhaque',
        name: 'Couro Natural Conhaque',
        swatchHex: '#8C4E2B',
        description: 'Couro bovino de curtimento vegetal que desenvolve pátina exclusiva com o uso.',
      },
    ],
  },
  {
    id: 'aparador-duna',
    name: 'Aparador Duna',
    category: 'aparadores',
    categoryLabel: 'Aparadores',
    materials: 'Ripado em Nogueira · Travertino Romano · Latão',
    dimensions: '210 × 48 × 78 cm',
    leadTime: '50 dias úteis',
    shortDescription:
      'Corpo curvo revestido em ripas maciças, coroado por lâmina inteiriça de travertino romano bruto e puxadores em latão escovado.',
    benefit: 'Armazenamento interno silencioso com dobradiças ocultas e passagem técnica discreta.',
    editorialNotes:
      'Cada ripa vertical é fresada individualmente para acompanhar o raio das extremidades curvas. O tampo em pedra natural recebe impermeabilização oleofóbica invisível.',
    image: '/assets/aistudio/05-produto-aparador-duna_5e5bdb18.jpg',
    imageAlt: 'Aparador Duna com portas ripadas em nogueira e tampo de pedra travertino',
    finishes: [
      {
        id: 'nogueira-travertino',
        name: 'Nogueira · Travertino Romano',
        swatchHex: '#634430',
        description: 'Combinação clássica do atelier com puxadores em latão fosco.',
      },
      {
        id: 'carvalho-travertino',
        name: 'Carvalho Europeu · Travertino',
        swatchHex: '#9D8366',
        description: 'Ripado claro em carvalho com pedra em acabamento levigado.',
      },
    ],
  },
  {
    id: 'mesa-pedra',
    name: 'Mesa de Centro Pedra',
    category: 'mesas',
    categoryLabel: 'Mesas',
    materials: 'Travertino Bruto · Base Nogueira Recuada',
    dimensions: '140 × 90 × 32 cm',
    leadTime: '40 dias úteis',
    shortDescription:
      'Bloco monolítico de travertino poroso apoiado sobre soco recuado de madeira escura, criando sensação de flutuação arquitetônica.',
    benefit: 'Proporção baixa e horizontal que ancora sofás modulares sem obstruir a visão do espaço.',
    editorialNotes:
      'Mantemos os poros naturais nas faces laterais da pedra para evidenciar sua origem geológica, enquanto a superfície superior recebe polimento fosco suave ao toque.',
    image: '/assets/aistudio/06-produto-mesa-pedra_c28e8300.jpg',
    imageAlt: 'Mesa de centro Pedra em bloco de travertino romano sobre base de nogueira',
    finishes: [
      {
        id: 'travertino-poro-aberto',
        name: 'Travertino Poro Aberto',
        swatchHex: '#D1C0A5',
        description: 'Laterais rústicas com cavidades naturais e tampo acetinado.',
      },
      {
        id: 'travertino-navona',
        name: 'Travertino Navona Claro',
        swatchHex: '#DFD6C5',
        description: 'Tonalidade uniforme de veios sutis sobre base em imbuia.',
      },
    ],
  },
  {
    id: 'mesa-monolito',
    name: 'Mesa Monólito',
    category: 'sob-medida',
    categoryLabel: 'Sob Medida',
    materials: 'Tampo Orgânico Nogueira · Colunas em Travertino',
    dimensions: '300 × 125 × 75 cm (Personalizável)',
    leadTime: '55 dias úteis',
    shortDescription:
      'Peça de destaque para salas de jantar amplas, unindo prancha escultural em madeira maciça e pilares cilíndricos de pedra torneada.',
    benefit: 'Dimensionamento sob medida para acomodar de 8 a 14 lugares com estabilidade absoluta.',
    editorialNotes:
      'Desenvolvida em diálogo direto com o arquiteto da residência. As colunas recebem alma metálica interna para absorver esforços estruturais com segurança.',
    image: '/assets/aistudio/01-hero-principal_a5772156.jpg',
    imageAlt: 'Mesa de jantar Monólito com tampo orgânico de madeira e colunas cilíndricas de travertino',
    finishes: [
      {
        id: 'nogueira-travertino-bruto',
        name: 'Nogueira · Colunas Travertino',
        swatchHex: '#523828',
        description: 'Configuração de catálogo com madeira escura e pedra natural.',
      },
      {
        id: 'cumaru-arenito',
        name: 'Cumaru · Arenito Claro',
        swatchHex: '#845938',
        description: 'Variação tropical para varandas gourmet cobertas.',
      },
    ],
  },
  {
    id: 'console-viga',
    name: 'Console Viga',
    category: 'aparadores',
    categoryLabel: 'Aparadores',
    materials: 'Viga Maciça Nogueira · Encaixes Aparentes',
    dimensions: '220 × 42 × 80 cm',
    leadTime: '45 dias úteis',
    shortDescription:
      'Desenho minimalista de inspiração brutalista com trava em madeira aparente e proporções rigorosas para halls de entrada e galerias.',
    benefit: 'Presença escultórica que valoriza paredes texturizadas e iluminação indireta.',
    editorialNotes:
      'Construído com vigas maciças de 7 cm de espessura unidas por encaixe macho-fêmea travado com cunha de latão escovado.',
    image: '/assets/aistudio/10-cta-final_870bf27f.jpg',
    imageAlt: 'Console Viga em madeira maciça escura sob iluminação indireta em parede mineral',
    finishes: [
      {
        id: 'nogueira-ebonizada',
        name: 'Nogueira Ebonizada',
        swatchHex: '#2B1F18',
        description: 'Acabamento escuro profundo que destaca a silhueta em paredes iluminadas.',
      },
      {
        id: 'nogueira-mel',
        name: 'Nogueira Natural',
        swatchHex: '#5D402C',
        description: 'Veios quentes e evidentes sob acabamento fosco.',
      },
    ],
  },
];

export const STUDIO_SERVICES: StudioService[] = [
  {
    index: '01',
    title: 'Mobiliário Autoral sob Medida',
    subtitle: 'Adaptação milimétrica de escala e materiais',
    description:
      'Ajustamos dimensões, espessuras de tampo, tonalidades de madeira e cortes de pedra das peças de linha para harmonizar perfeitamente com a planta do imóvel.',
    deliverables: [
      'Estudo de proporção sobre planta baixa',
      'Envio de amostras físicas de madeira e pedra',
      'Desenho executivo para aprovação prévia',
    ],
  },
  {
    index: '02',
    title: 'Marcenaria Arquitetônica Integrada',
    subtitle: 'Painéis, estantes e revestimentos contínuos',
    description:
      'Execução completa de painéis ripados, bibliotecas de piso a teto, closets e nichos em madeira natural utilizando os mesmos lotes de lâmina e maciço do mobiliário solto.',
    deliverables: [
      'Levantamento técnico a laser na obra',
      'Integração limpa com iluminação e automação',
      'Instalação com equipe própria especializada',
    ],
  },
  {
    index: '03',
    title: 'Especificação para Arquitetos',
    subtitle: 'Atendimento dedicado a escritórios e incorporações',
    description:
      'Disponibilizamos biblioteca 3D (SketchUp, Revit e Rhino), caderno técnico de acabamentos e acompanhamento direto de cronograma para entregas residenciais e corporativas.',
    deliverables: [
      'Blocos 3D e texturas em alta definição',
      'Condições comerciais para especificadores',
      'Reserva de chapas exclusivas de travertino',
    ],
  },
];

export const ATELIER_PILLARS: PillarItem[] = [
  {
    index: '01',
    title: 'Encaixes Estruturais Tradicionais',
    description:
      'Substituímos ferragens aparentes por encaixes rabo de andorinha, espigas passantes e filetes em latão que garantem estabilidade por décadas.',
  },
  {
    index: '02',
    title: 'Curadoria Mineral e Florestal',
    description:
      'Trabalhamos exclusivamente com madeira maciça de origem rastreada, seca em estufa controlada, e blocos selecionados de travertino romano.',
  },
  {
    index: '03',
    title: 'Acabamento em Óleo-Cera Natural',
    description:
      'Evitamos vernizes plásticos espessos. Nossas superfícies respiram e preservam o relevo tátil da madeira com proteção fosca renovável.',
  },
  {
    index: '04',
    title: 'Entrega Técnica e Montagem Própria',
    description:
      'Cada peça sai do atelier embalada sob medida e é posicionada, nivelada e finalizada no ambiente pela nossa equipe de marceneiros.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'showroom-jardins',
    title: 'Showroom Alameda Gabriel',
    environment: 'Espaço de Especificação · São Paulo',
    materials: 'Painéis ripados em nogueira, piso em travertino e mesa de curadoria de 5 metros.',
    description:
      'Nosso espaço nos Jardins funciona como biblioteca viva de materiais, onde clientes e arquitetos experimentam texturas sob luz natural antes de definir o projeto.',
    image: '/assets/aistudio/07-ambiente-showroom_1824419d.jpg',
    imageAlt: 'Showroom Várzea Atelier com pé-direito duplo, paredes ripadas e mesa de materiais',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'residencia-jardim-europa',
    title: 'Residência Jardim Europa',
    environment: 'Living Integrado · Projeto Demonstrativo',
    materials: 'Estante arquitetônica em nogueira, mesa orgânica, poltrona em couro e sofá em bouclé.',
    description:
      'Composição completa de estar voltada para o jardim tropical, integrando marcenaria fixa em toda a parede lateral com mobiliário solto de linhas fluidas.',
    image: '/assets/aistudio/09-banner-secundario_ff87822d.jpg',
    imageAlt: 'Living integrado com estante em nogueira maciça, sofá curvo e vista para jardim tropical',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'detalhe-dovetail',
    title: 'Encontro Nogueira, Pedra e Latão',
    environment: 'Estudo de Junção · Oficina',
    materials: 'Encaixe rabo de andorinha em nogueira, bloco de travertino bruto e filete de latão.',
    description:
      'A precisão milimétrica entre materiais de densidades distintas: madeira viva, rocha porosa e metal escovado trabalhando em conjunto sem folgas.',
    image: '/assets/aistudio/08-detalhe-marcenaria_15b7287a.jpg',
    imageAlt: 'Detalhe macro de marcenaria com encaixe rabo de andorinha, travertino e latão',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'sala-jantar-monolito',
    title: 'Sala de Jantar Alto de Pinheiros',
    environment: 'Ambiente Residencial · Projeto Demonstrativo',
    materials: 'Mesa Monólito em nogueira e colunas de travertino com cadeiras estofadas em linho.',
    description:
      'Iluminação natural tangencial valorizando a textura mineral das paredes em cal e a silhueta orgânica do tampo maciço.',
    image: '/assets/aistudio/01-hero-principal_a5772156.jpg',
    imageAlt: 'Sala de jantar com mesa Monólito em nogueira e base cilíndrica em travertino',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'processo-oficina',
    title: 'Desenho e Seleção de Lâminas',
    environment: 'Atelier de Criação · São Paulo',
    materials: 'Pranchas de nogueira, desenhos técnicos à mão e ferramentas manuais de acabamento.',
    description:
      'Cada encomenda inicia-se na prancheta com revisão de proporções e escolha individual das pranchas que comporão o desenho dos veios.',
    image: '/assets/aistudio/02-apresentacao-empresa_431c1a77.jpg',
    imageAlt: 'Marceneiro mestre analisando amostra de madeira sobre desenho técnico de mobiliário',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'galeria-noturna',
    title: 'Galeria de Entrada Pinheiros',
    environment: 'Hall Residencial · Projeto Demonstrativo',
    materials: 'Console Viga em nogueira escura e parede com pintura mineral texturizada.',
    description:
      'Luz rasante de piso e teto desenhando o contorno arquitetônico da madeira sobre superfície escura e tátil.',
    image: '/assets/aistudio/10-cta-final_870bf27f.jpg',
    imageAlt: 'Hall minimalista com Console Viga em madeira escura e iluminação indireta',
    aspectClass: 'aspect-[4/3]',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'prazo-producao',
    question: 'Qual é o prazo médio de produção das peças?',
    answer:
      'Nossas peças são produzidas sob demanda após a aprovação de medidas e amostras. O prazo varia entre 35 e 55 dias úteis conforme a complexidade de usinagem, escultura manual e acabamento em óleo-cera natural.',
  },
  {
    id: 'medidas-especiais',
    question: 'Posso personalizar dimensões, madeiras e tecidos?',
    answer:
      'Sim. Todas as peças da coleção podem ter comprimento, largura e altura ajustados ao seu projeto. Disponibilizamos nogueira americana, imbuia, freijó e carvalho europeu, além de curadoria de linho belga, bouclé e couro natural.',
  },
  {
    id: 'entrega-brasil',
    question: 'O atelier atende projetos fora de São Paulo?',
    answer:
      'Sim. Embora nossa marcenaria e showroom fiquem em São Paulo, realizamos entregas protegidas em caixas de madeira sob medida para todo o Brasil, com orientação de montagem ou envio de equipe técnica conforme o porte do projeto.',
  },
  {
    id: 'manutencao-materiais',
    question: 'Como funciona a conservação da madeira maciça e do travertino?',
    answer:
      'O travertino recebe tratamento impermeabilizante fosco antes da entrega para evitar manchas do cotidiano. Já a madeira em óleo-cera pode ser facilmente revitalizada após anos de uso com aplicação simples de cera natural, sem necessidade de lixamento pesado.',
  },
  {
    id: 'parceria-arquitetos',
    question: 'Como arquitetos e designers de interiores podem especificar peças?',
    answer:
      'Oferecemos atendimento dedicado para escritórios com envio de amostras físicas, arquivos 3D e agendamento privativo no showroom para receber seus clientes com conforto.',
  },
];
