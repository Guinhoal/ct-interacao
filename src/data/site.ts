export const brand = {
  name: 'Interação Artes Marciais',
  phone: '5531972619965',
  displayPhone: '(31) 97261-9965',
  instagram: 'https://www.instagram.com/interacaoartesmarcias/',
  instagramHandle: '@interacaoartesmarcias',
  developer: 'FRZN',
  developerUrl: '',
};

/** Works both at the domain root and under a GitHub Pages repository path. */
export const asset = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;

export const whatsapp = (message = 'Olá! Conheci a Interação Artes Marciais pelo site e gostaria de informações sobre as aulas.') =>
  `https://wa.me/${brand.phone}?text=${encodeURIComponent(message)}`;

export const units = [
  { id: 'betim', city: 'Betim', neighborhood: 'Jardim da Cidade', street: 'Rua Vicência Maria de Jesus, 401', modalities: ['Taekwondo', 'Judô'], color: '#75b615' },
  { id: 'contagem', city: 'Contagem', neighborhood: 'JK', street: 'Rua Venceslau Braz, 21', modalities: ['Taekwondo', 'Defesa Pessoal'], color: '#fdc804' },
  { id: 'belo-horizonte', city: 'Belo Horizonte', neighborhood: 'Santa Mônica', street: 'Rua Ministro Oliveira Salazar, 525', modalities: ['Taekwondo', 'Muay Thai'], color: '#fa0102' },
] as const;
export type Unit = typeof units[number];
export const unitWhatsapp = (city: string) => whatsapp(`Olá! Tenho interesse na unidade ${city} da Interação Artes Marciais. Poderiam me informar as turmas, os horários e os valores?`);
export const mapsLink = (unit: Unit) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${unit.street} — ${unit.neighborhood}, ${unit.city} — MG`)}`;

export const modalities = [
  { name: 'Taekwondo', concept: 'Técnica. Disciplina. Evolução.', description: 'Uma prática que combina chutes, movimentos precisos e concentração. O aprendizado acontece passo a passo, com respeito às regras e ao ritmo de cada pessoa.', unitIds: ['betim', 'contagem', 'belo-horizonte'] },
  { name: 'Judô', concept: 'Equilíbrio em cada movimento.', description: 'Projeções, quedas e técnicas de controle no solo. As aulas começam pelo aprendizado de como cair e evoluem com a orientação do professor.', unitIds: ['betim'] },
  { name: 'Defesa Pessoal', concept: 'Atenção. Postura. Consciência.', description: 'Técnicas de proteção e reação, com atenção ao ambiente e à tomada de decisão. Os movimentos são praticados de forma progressiva e orientada.', unitIds: ['contagem'] },
  { name: 'Muay Thai', concept: 'Presença em cada treino.', description: 'Uma prática que combina socos, chutes, joelhadas e cotoveladas. As aulas trabalham a base, os movimentos e as combinações com orientação técnica.', unitIds: ['belo-horizonte'] },
] as const;

export const faqs = [
  { question: 'A partir de qual idade posso procurar aulas?', answer: 'A Interação atende alunos e alunas a partir dos 4 anos. As turmas e modalidades adequadas variam conforme a idade. Converse com a equipe para encontrar a opção indicada para você ou para seu filho.' },
  { question: 'Nunca treinei. Como encontro uma turma para iniciantes?', answer: 'Você pode entrar em contato mesmo sem experiência em artes marciais. Informe sua idade, a unidade de interesse e a modalidade; a equipe orientará sobre as turmas adequadas.' },
  { question: 'Quais modalidades existem em cada unidade?', answer: 'Betim oferece Taekwondo e Judô. Contagem oferece Taekwondo e Defesa Pessoal. Belo Horizonte oferece Taekwondo e Muay Thai.' },
  { question: 'Como saber os horários e valores?', answer: 'A equipe informa os horários e valores pelo WhatsApp, de acordo com a unidade, a modalidade e a turma. Escolha uma unidade e fale com a gente para consultar essas informações.' },
  { question: 'Como entrar em contato e conhecer a unidade?', answer: 'Fale pelo WhatsApp (31) 97261-9965, que atende as três unidades, e combine sua visita com a equipe. Os endereços e os links para o Google Maps estão na seção Unidades.' },
];

export const navigation = [
  { href: '#modalidades', label: 'Modalidades' },
  { href: '#unidades', label: 'Unidades' },
  { href: '#mestre-lecio', label: 'Mestre Lecio' },
  { href: '#duvidas', label: 'Dúvidas' },
];
