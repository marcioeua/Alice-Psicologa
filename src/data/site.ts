// Todo o conteúdo do site fica aqui: troque nomes, textos e contatos pelos seus.

export const site = {
  name: 'Mente Serena',
  tagline: 'Espaço de Psicoterapia',
  city: 'São Paulo',
  email: 'contato@seudominio.com.br',
  phone: '(11) 90000-0000',
  whatsapp: '5511900000000',
  address: 'Rua Exemplo, 123 — Sala 45, São Paulo/SP',
  instagram: 'https://instagram.com/',
  heroLines: ['Um lugar onde a conversa importa.', 'Aqui os pensamentos podem descansar.'],
  quote: { text: 'O que cura nasce na relação.', author: 'Irvin D. Yalom' },
};

export const nav = [
  { href: '/servicos', label: 'Serviços' },
  { href: '/equipe', label: 'Equipe' },
  { href: '/blog', label: 'Blog' },
  { href: '/faq', label: 'FAQ' },
  { href: '/precos', label: 'Valores' },
  { href: '/contato', label: 'Contato' },
];

export type Service = {
  slug: string;
  title: string;
  short: string;
  body: string[];
  duration: string;
  price: string;
};

export const services: Service[] = [
  {
    slug: 'psicoterapia-individual',
    title: 'Psicoterapia individual',
    short:
      'Um espaço seguro para parar e olhar para o que dói. Tempo para entender de onde vêm suas emoções, medos e padrões que se repetem na vida e nas relações.',
    body: [
      'A psicoterapia individual é um processo construído a dois, no seu ritmo. Juntos, olhamos para o que está difícil agora e para as histórias que ajudam a explicar como você chegou até aqui.',
      'Os encontros são semanais, presenciais ou online, e o foco é ampliar a compreensão de si e encontrar novas formas de lidar com o que antes parecia sem saída.',
    ],
    duration: '50 min',
    price: 'R$ 200',
  },
  {
    slug: 'consulta-psicologica',
    title: 'Consulta psicológica',
    short:
      'Encontros breves para entender o momento atual, organizar pensamentos e emoções e descobrir qual forma de apoio vai ajudar mais.',
    body: [
      'A consulta psicológica é indicada para quem ainda não sabe se precisa de terapia, ou quer uma orientação pontual sobre uma situação específica.',
      'Em uma a três sessões, olhamos para o que está acontecendo e construímos juntos um caminho possível.',
    ],
    duration: '50 min',
    price: 'R$ 180',
  },
  {
    slug: 'intervencao-em-crise',
    title: 'Intervenção em crise',
    short:
      'Apoio psicológico de curto prazo em situações de sobrecarga repentina, crise ou perda da sensação de estabilidade.',
    body: [
      'A intervenção em crise ajuda a organizar o que está acontecendo “aqui e agora” e a recuperar a orientação e a sensação de controle em um momento difícil.',
      'Em situação de risco imediato, ligue para o CVV (188) ou SAMU (192).',
    ],
    duration: '50–80 min',
    price: 'R$ 220',
  },
  {
    slug: 'corpo-e-som',
    title: 'Corpo e som',
    short:
      'Sessões individuais que apoiam a regulação do sistema nervoso, liberando tensões e aprofundando o contato com o próprio corpo e emoções.',
    body: [
      'Trabalhamos com respiração, voz, vibração e presença corporal para favorecer estados de calma e de reconexão.',
      'Pode ser feito como complemento à psicoterapia ou de forma independente.',
    ],
    duration: '60 min',
    price: 'R$ 190',
  },
];

export type Member = {
  slug: string;
  name: string;
  role: string;
  crp?: string;
  bio: string;
  long: string[];
};

export const team: Member[] = [
  {
    slug: 'ana-souza',
    name: 'Ana Souza',
    role: 'Psicoterapeuta',
    crp: 'CRP 06/000000',
    bio: 'Há mais de 7 anos acompanho pessoas em processos de mudança, tensão e busca de equilíbrio interno. Psicóloga e gestalt-terapeuta.',
    long: [
      'Formada em Psicologia, com especialização em Gestalt-terapia. Atendo adultos e jovens adultos, presencialmente e online.',
      'Acredito em uma clínica cuidadosa, que respeita o tempo de cada pessoa e se apoia na relação terapêutica.',
    ],
  },
  {
    slug: 'bruna-lima',
    name: 'Bruna Lima',
    role: 'Terapeuta corporal e sonora',
    bio: 'Facilitadora de práticas com corpo, respiração e som. Há mais de 9 anos acompanho processos de regulação e relaxamento profundo.',
    long: [
      'Trabalho com vibração, voz, respiração e presença consciente no corpo, apoiando a regulação do sistema nervoso.',
    ],
  },
  {
    slug: 'carla-mendes',
    name: 'Carla Mendes',
    role: 'Psicoterapeuta e arteterapeuta',
    crp: 'CRP 06/000001',
    bio: 'Gestalt-terapeuta, arteterapeuta e facilitadora de práticas corporais.',
    long: [
      'Uso recursos expressivos — desenho, pintura, movimento — para ampliar o que às vezes não cabe em palavras.',
    ],
  },
];

export const howWeWork = [
  'No centro do nosso trabalho está a relação terapêutica — baseada em confiança, escuta atenta e responsabilidade pelo processo.',
  'Cada processo é individual. Ritmo, objetivos e forma de conversa são ajustados à pessoa e às suas necessidades.',
  'Trabalhamos com base em conhecimento clínico, experiência e supervisão regular, respeitando o sigilo profissional.',
];

export const forWhom = [
  'vivem tensão, cansaço ou sobrecarga prolongados',
  'estão passando por uma mudança ou diante de uma decisão importante',
  'enfrentam dificuldades nos relacionamentos',
  'atravessam luto, crise, esgotamento ou desânimo',
  'querem entender melhor suas emoções e reações',
];

export const faq = [
  {
    q: 'O que é a Mente Serena e que tipo de ajuda oferece?',
    a: 'Somos um espaço de psicoterapia. Oferecemos psicoterapia e apoio psicológico com psicólogos e psicoterapeutas, além de práticas com corpo e som que ajudam na regulação da tensão e no contato consigo.',
  },
  {
    q: 'Para quem é a psicoterapia aqui?',
    a: 'Para adolescentes, adultos, casais e famílias que passam por dificuldades emocionais, estresse, problemas nos relacionamentos, crises, desânimo — ou que simplesmente querem se conhecer melhor. Não é preciso ter um diagnóstico prévio.',
  },
  {
    q: 'Como é a primeira consulta?',
    a: 'O primeiro encontro é uma conversa tranquila sobre o momento atual, suas necessidades e expectativas. Juntos avaliamos qual forma de trabalho pode ajudar mais.',
  },
  {
    q: 'Vocês atendem online e presencialmente?',
    a: 'Sim. Atendemos presencialmente no nosso consultório e online, por videochamada, com o mesmo cuidado com sigilo e privacidade.',
  },
  {
    q: 'A terapia é sigilosa?',
    a: 'Sim. O sigilo é um dos fundamentos do nosso trabalho e está previsto no Código de Ética Profissional do Psicólogo.',
  },
  {
    q: 'Vocês aceitam convênio?',
    a: 'Trabalhamos com atendimento particular e emitimos recibo para pedido de reembolso junto ao seu plano de saúde.',
  },
  {
    q: 'O que é intervenção em crise?',
    a: 'É um apoio em situações de sobrecarga repentina ou forte desestabilização emocional, com o objetivo de organizar o “aqui e agora” e recuperar a sensação de controle.',
  },
];
