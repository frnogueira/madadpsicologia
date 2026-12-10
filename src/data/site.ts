export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const SITE_INFO = {
  brandName: 'Madad Psicologia',
  psychologistName: 'Alyssandra Rebello',
  crp: 'CRP-03/32119',
  whatsappNumber: '5571996891800',
  whatsappDisplay: '(71) 99689-1800',
  whatsappLink:
    'https://wa.me/5571996891800?text=Ol%C3%A1%21%20Gostaria%20de%20agendar%20uma%20consulta%20na%20Madad%20Psicologia.',
  whatsappFaqLink:
    'https://wa.me/5571996891800?text=Ol%C3%A1%2C%20Psic%C3%B3loga%20Alyssandra!%20Tenho%20uma%20d%C3%BAvida%20que%20n%C3%A3o%20encontrei%20no%20FAQ%20do%20site.',
  email: 'contato@madadpsicologia.psc.br',
  portraitSrc: '/assets/aistudio/alyssandra_dd586ba9.webp',
  instagrams: [
    {
      handle: '@madadpsi',
      url: 'https://www.instagram.com/madadpsi/',
      ariaLabel: 'Instagram da Madad Psicologia',
      title: 'Madad Psicologia',
    },
    {
      handle: '@alyssandrarebello.psi',
      url: 'https://www.instagram.com/alyssandrarebello.psi',
      ariaLabel: 'Instagram da Dra. Alyssandra Rebello',
      title: 'Alyssandra Rebello Psicóloga',
    },
  ],
} as const;

export const CLINIC_ADDRESS = {
  neighborhood: 'Caminho das Árvores',
  fullAddress:
    'Av. Tancredo Neves, 939 - Edifício Esplanada Tower Sl 907 - Caminho das Árvores, Salvador - BA, 41820-021',
  cityState: 'Salvador - BA',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Av.+Tancredo+Neves,+939+-+Edif%C3%ADcio+Esplanada+Tower+Sl+907+-+Caminho+das+%C3%81rvores,+Salvador+-+BA,+41820-021',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Av.+Tancredo+Neves,+939+-+Edificio+Esplanada+Tower+-+Caminho+das+%C3%81rvores,+Salvador+-+BA,+41820-021&t=&z=16&ie=UTF8&iwloc=&output=embed',
} as const;

export const FAQ_CATEGORIES = [
  'Todos',
  'Consulta',
  'Online',
  'Presencial',
  'Atendimento Infantil',
  'Geral',
] as const;

export const FAQ_DATA: FaqItem[] = [
  {
    id: 'f1',
    question: 'Como funciona a primeira consulta?',
    answer:
      'A primeira sessão é um momento de acolhimento e escuta inicial. Conhecemos sua história, compreendemos suas principais queixas e expectativas em relação ao processo terapêutico. Além disso, tiramos todas as suas dúvidas sobre o funcionamento da TCC, frequência das sessões e aspectos práticos.',
    category: 'Consulta',
  },
  {
    id: 'f2',
    question: 'O atendimento online possui a mesma eficácia que o presencial?',
    answer:
      'Sim! Diversos estudos científicos comprovam que a psicoterapia online possui rigorosamente a mesma eficácia que a presencial. As sessões ocorrem por videochamada criptografada em um ambiente tranquilo, garantindo todo o sigilo e a qualidade da aliança terapêutica.',
    category: 'Online',
  },
  {
    id: 'f7',
    question: 'Existe também o atendimento presencial?',
    answer:
      'Sim! Temos um consultório preparado e acolhedor localizado na Av. Tancredo Neves, 939 (Edifício Esplanada Tower, Sala 907), no bairro do Caminho das Árvores, em Salvador - Bahia. É um ambiente tranquilo, reservado e de fácil acesso.',
    category: 'Presencial',
  },
  {
    id: 'f3',
    question: 'Quanto tempo dura cada sessão de psicoterapia?',
    answer:
      'As sessões têm duração padrão de aproximadamente 50 minutos. A frequência costuma ser semanal, podendo ser ajustada de acordo com o plano terapêutico individualizado construído entre psicóloga e paciente.',
    category: 'Consulta',
  },
  {
    id: 'f4',
    question: 'Crianças podem fazer terapia?',
    answer:
      'Com certeza! O atendimento infantil é realizado por meio da ludoterapia (brincadeiras, desenhos e jogos adaptados), permitindo que a criança expresse suas emoções de forma natural. O processo também conta com encontros periódicos de orientação para pais e responsáveis.',
    category: 'Atendimento Infantil',
  },
  {
    id: 'f5',
    question: 'Como realizar o agendamento de uma consulta?',
    answer:
      'O agendamento é simples e rápido. Você pode clicar no botão "Agendar Atendimento" ou no ícone do WhatsApp no site. Nossa equipe responderá brevemente para alinhar os melhores horários e modalidades disponíveis.',
    category: 'Geral',
  },
  {
    id: 'f6',
    question: 'A clínica aceita convênio ou emite recibo para reembolso?',
    answer:
      'Trabalhamos na modalidade particular. Emitimos recibo e nota fiscal detalhados com todas as especificações do CRP para que você possa solicitar reembolso junto ao seu plano de saúde (a maioria dos convênios oferece cobertura para psicoterapia via reembolso).',
    category: 'Consulta',
  },
];
