// src/data/churchData.ts

export type SymbolKey = 'cross' | 'dove' | 'chalice' | 'crown';

export interface FoursquareSymbolInfo {
  key: SymbolKey;
  title: string;
  pillar: string;
  meaning: string;
  gospelFace: string;
  scripture: string;
  verseQuote: string;
  color: string;
  description: string;
}

export interface ScheduleItem {
  id: string;
  day: string;
  dayOfWeekIndex: number; // 0 = Sunday, 2 = Tuesday, 3 = Wednesday, 6 = Saturday
  title: string;
  time: string;
  startHour: string;
  endHour: string;
  secondaryTime?: { startHour: string; endHour: string };
  image: string;
  accentColor: string;
  symbolKey: SymbolKey;
  description: string;
  audience: string;
}

const churchName = 'Igreja do Evangelho Quadrangular Campo Largo';
const churchAddress = {
  street: 'Rua Joaquim Ribas de Andrade, 1137',
  neighborhood: 'Centro',
  city: 'Campo Largo',
  state: 'PR',
  postalCode: '83601-100',
};
const fullAddress = `${churchAddress.street} — ${churchAddress.neighborhood}, ${churchAddress.city}, ${churchAddress.state}`;
const mapAddress = `${fullAddress}, ${churchAddress.postalCode}`;

export const CHURCH_INFO = {
  name: churchName,
  shortName: 'Quadrangular Campo Largo',
  legalEntity: 'Cruzada Nacional de Evangelização — IEQ Campo Largo',
  tagline: 'Mais que uma igreja, uma família para você.',
  heroSubtitle:
    'A Igreja Quadrangular Campo Largo existe para anunciar o evangelho de Jesus Cristo. Cremos que Ele é quem salva, restaura e transforma. Nós caminhamos juntos, apontando sempre para Ele.',
  mottoVerse: '“Jesus Cristo é o mesmo ontem, e hoje, e eternamente.” — Hebreus 13:8',
  cnpj: '62.955.505/0558-16',
  address: {
    ...churchAddress,
    fullDisplay: fullAddress,
  },
  contact: {
    email: 'contato@ieqcampolargo.com.br',
    phoneDisplay: '(41) 99990-2824',
    phoneRaw: '5541999902824',
    whatsappUrl:
      'https://wa.me/5541999902824?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Igreja%20Quadrangular%20Campo%20Largo%20e%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es.',
  },
  maps: {
    googleMapsSearchUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${churchName}, ${mapAddress}`)}`,
    googleMapsDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapAddress)}`,
    wazeUrl: `https://waze.com/ul?q=${encodeURIComponent(mapAddress)}&navigate=yes`,
    embedUrl: `https://maps.google.com/maps?q=${encodeURIComponent(mapAddress)}&z=16&output=embed`,
  },
  social: {
    instagram: 'https://www.instagram.com/ieqcampolargo/',
    facebook: 'https://www.facebook.com/quadrangularcampolargo/',
    youtube: 'https://www.youtube.com/results?search_query=Igreja+Quadrangular+Campo+Largo',
  },
  giving: {
    ofertasPix: 'semearpix@gmail.com',
    dizimosPix: 'quadrangularpix@gmail.com',
    cnpj: '62.955.505/0558-16',
    verse:
      '“Cada um contribua segundo propôs no seu coração; não com tristeza, ou por necessidade; porque Deus ama ao que dá com alegria.” — 2 Coríntios 9:7',
  },
  institutional: {
    aboutTitle: 'Sobre Nós',
    aboutLead:
      'A Igreja do Evangelho Quadrangular acredita que a comunhão cristã é essencial para o crescimento espiritual e para o cumprimento da missão de Jesus Cristo. Nosso compromisso é proporcionar um ambiente acolhedor onde todas as pessoas possam crescer em sua fé e descobrir o propósito de Deus para suas vidas.',
    welcomeManifesto:
      'É um prazer receber você! Nosso desejo constante é muito mais que apenas apresentar Cristo e seu plano salvífico para a humanidade, é também ser uma igreja que recebe bem, que ama, que se importa com as pessoas, que tem compaixão pelos que sofrem e que está disposta a dar tudo por Jesus.',
    walkTogether: {
      title: 'Um lugar para caminhar junto',
      subtitle: 'Você não precisa viver a fé sozinho.',
      description:
        'A fé é vivida em relacionamento. Aqui, ninguém é apenas visitante. Caminhamos juntos, crescemos juntos e aprendemos a viver o evangelho no dia a dia.',
      steps: [
        {
          number: '01',
          title: 'Venha como você está',
          text: 'Participe de um dos nossos cultos na Rua Joaquim Ribas de Andrade, 1137. Nossa equipe estará na porta pronta para acolher você com carinho.',
        },
        {
          number: '02',
          title: 'Viva a comunhão real',
          text: 'Crie laços sinceros. Acreditamos que a igreja é uma família viva onde compartilhamos alegrias, oramos uns pelos outros e fortalecemos a fé.',
        },
        {
          number: '03',
          title: 'Cresça em propósito',
          text: 'Aprofunde seu relacionamento com Deus por meio do ensino da Palavra, da oração e do serviço cristão com amor ao próximo.',
        },
      ],
    },
    pillars: [
      {
        badge: 'Nossa Essência',
        title: 'Amor e Acolhimento',
        text: 'Ser uma igreja que recebe bem, que ama, que se importa com as pessoas e tem compaixão pelos que sofrem.',
      },
      {
        badge: 'Relacionamento',
        title: 'Comunidade',
        text: 'Um lugar para pertencer e crescer em família, onde ninguém é apenas visitante.',
      },
      {
        badge: 'Missão',
        title: 'Propósito',
        text: 'Viver o evangelho de forma simples e verdadeira, apontando sempre para Jesus Cristo.',
      },
    ],
  },
} as const;

export const FOURSQUARE_SYMBOLS: FoursquareSymbolInfo[] = [
  {
    key: 'cross',
    title: 'A Cruz',
    pillar: 'Jesus Salva',
    meaning: 'Jesus Cristo, o Salvador',
    gospelFace: 'Evangelho de Lucas • O Filho do Homem',
    scripture: 'João 3:16 • Tito 3:5',
    verseQuote: '“Porque o Filho do Homem veio buscar e salvar o que se havia perdido.”',
    color: '#E53935',
    description:
      'Representa o sacrifício redentor de Jesus Cristo na cruz para perdão dos pecados, reconciliação com Deus e vida eterna para todo aquele que crê.',
  },
  {
    key: 'dove',
    title: 'A Pomba',
    pillar: 'Espírito Santo',
    meaning: 'Jesus Cristo, o Batizador com o Espírito Santo',
    gospelFace: 'Evangelho de João • O Filho de Deus',
    scripture: 'Atos 1:8 • Atos 2:4',
    verseQuote: '“Mas recebereis a virtude do Espírito Santo, que há de vir sobre vós.”',
    color: '#2196F3',
    description:
      'Simboliza o revestimento de poder, consolo, sabedoria e comunhão íntima do Espírito Santo capacitando a igreja a viver e testemunhar Cristo.',
  },
  {
    key: 'chalice',
    title: 'O Cálice',
    pillar: 'Cura Divina',
    meaning: 'Jesus Cristo, o Grande Médico',
    gospelFace: 'Evangelho de Marcos • O Servo Fiel',
    scripture: 'Isaías 53:5 • Tiago 5:14-15',
    verseQuote: '“Verdadeiramente Ele tomou sobre si as nossas enfermidades e as nossas dores.”',
    color: '#FFBF00',
    description:
      'Expressa o poder compassivo de Jesus para curar e restaurar integralmente o corpo, a alma, as emoções e os lares.',
  },
  {
    key: 'crown',
    title: 'A Coroa',
    pillar: 'Rei que Há de Vir',
    meaning: 'Jesus Cristo, o Rei Eterno',
    gospelFace: 'Evangelho de Mateus • O Messias Rei',
    scripture: 'Apocalipse 19:16 • 1 Tessalonicenses 4:16-17',
    verseQuote: '“Rei dos reis e Senhor dos senhores — Ele voltará em glória e majestade.”',
    color: '#8B5CF6',
    description:
      'Anuncia a esperança viva e gloriosa da segunda vinda de Jesus Cristo e o estabelecimento eterno do Seu Reino de justiça e paz.',
  },
];

export const WEEKLY_SCHEDULE: ScheduleItem[] = [
  {
    id: 'domingo-celebracao',
    day: 'Domingo',
    dayOfWeekIndex: 0,
    title: 'Culto de Celebração',
    time: '09h30 e 19h',
    startHour: '09:30',
    endHour: '11:00',
    secondaryTime: { startHour: '19:00', endHour: '21:00' },
    image: '/images/agenda-domingo.webp',
    accentColor: '#E53935',
    symbolKey: 'cross',
    description:
      'Nosso grande encontro semanal da família em dois horários (manhã às 09h30 e noite às 19h00). Tempo de adoração congregacional, comunhão fraterna, intercessão e exposição bíblica transformadora.',
    audience: 'Para toda a família',
  },
  {
    id: 'terca-bencao',
    day: 'Terça-feira',
    dayOfWeekIndex: 2,
    title: 'Tarde da Benção',
    time: '14h30',
    startHour: '14:30',
    endHour: '16:00',
    image: '/images/agenda-terca.webp',
    accentColor: '#2196F3',
    symbolKey: 'dove',
    description:
      'Uma tarde consagrada à oração intercessória, aprendizado profundo sobre a Palavra de Deus e fortalecimento da fé. Venha aprender sobre as Escrituras e buscar a direção de Deus.',
    audience: 'Oração e Palavra de Deus',
  },
  {
    id: 'quarta-fe-em-acao',
    day: 'Quarta-feira',
    dayOfWeekIndex: 3,
    title: 'Fé em Ação',
    time: '20h',
    startHour: '20:00',
    endHour: '21:30',
    image: '/images/agenda-quarta.webp',
    accentColor: '#FFBF00',
    symbolKey: 'chalice',
    description:
      'Culto no meio da semana dedicado ao renovo espiritual, clamor pelas famílias, testemunhos e exercício vivo da fé cristã diante dos desafios diários.',
    audience: 'Clamor, fé e edificação',
  },
  {
    id: 'sabado-jovens',
    day: 'Sábado',
    dayOfWeekIndex: 6,
    title: 'Jovens',
    time: '19h30',
    startHour: '19:30',
    endHour: '21:30',
    image: '/images/agenda-sabado.webp',
    accentColor: '#8B5CF6',
    symbolKey: 'crown',
    description:
      'Reunião vibrante voltada à juventude e adolescentes, com louvor intenso, amizades saudáveis, comunhão sincera e mensagens conectadas aos desafios da geração atual.',
    audience: 'Juventude e adolescentes',
  },
];

export const FIRST_VISIT_FAQ = [
  {
    question: 'Como serei recebido na minha primeira visita?',
    answer:
      'Nossa equipe de boas-vindas estará na porta para acolher você com sorriso e naturalidade, ajudar a encontrar um bom lugar e responder qualquer dúvida — sem expor você ou causar constrangimento.',
  },
  {
    question: 'Qual é o melhor horário para conhecer a igreja?',
    answer:
      'Todos os cultos são abertos a visitantes! Aos domingos temos duas celebrações (09h30 pela manhã e 19h00 à noite), além de terça às 14h30, quarta às 20h00 e o culto de Jovens aos sábados às 19h30.',
  },
  {
    question: 'Existe algum código de vestimenta?',
    answer:
      'Nenhum. Venha com a roupa com que você se sente bem e confortável. O que mais importa para nós é receber você como parte da família.',
  },
  {
    question: 'Posso levar meus filhos e toda a família?',
    answer:
      'Com certeza! Somos uma igreja familiar e acolhedora para todas as gerações — crianças, jovens, adultos e idosos caminham juntos conosco.',
  },
];

export const MARQUEE_ITEMS = [
  { text: 'JESUS SALVA', color: '#E53935' },
  { text: 'ESPÍRITO SANTO', color: '#2196F3' },
  { text: 'CURA DIVINA', color: '#FFBF00' },
  { text: 'REI QUE HÁ DE VIR', color: '#8B5CF6' },
  { text: 'AMOR E ACOLHIMENTO', color: '#E5AE60' },
  { text: 'COMUNHÃO EM FAMÍLIA', color: '#E5AE60' },
  { text: 'QUADRANGULAR CAMPO LARGO', color: '#E5AE60' },
];

export interface NextServiceStatus {
  item: ScheduleItem;
  isToday: boolean;
  displayLabel: string;
}

/**
 * Computes the next upcoming worship service dynamically based on local time.
 */
export function getNextServiceStatus(now = new Date()): NextServiceStatus {
  const currentDay = now.getDay();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  const slots: {
    day: number;
    minutes: number;
    timeLabel: string;
    item: ScheduleItem;
  }[] = [];

  for (const item of WEEKLY_SCHEDULE) {
    const [h1, m1] = item.startHour.split(':').map(Number);
    slots.push({
      day: item.dayOfWeekIndex,
      minutes: h1 * 60 + m1,
      timeLabel: item.startHour.replace(':', 'h'),
      item,
    });
    if (item.secondaryTime) {
      const [h2, m2] = item.secondaryTime.startHour.split(':').map(Number);
      slots.push({
        day: item.dayOfWeekIndex,
        minutes: h2 * 60 + m2,
        timeLabel: item.secondaryTime.startHour.replace(':', 'h'),
        item,
      });
    }
  }

  let bestSlot = slots[0];
  let bestDiffMinutes = Number.POSITIVE_INFINITY;

  for (const slot of slots) {
    let dayDiff = (slot.day - currentDay + 7) % 7;
    let totalDiff = dayDiff * 1440 + (slot.minutes - currentMinutes);
    // Keep "today's service" active up to 75 minutes after start
    if (totalDiff < -75) {
      totalDiff += 7 * 1440;
      dayDiff = 7;
    }
    if (totalDiff < bestDiffMinutes) {
      bestDiffMinutes = totalDiff;
      bestSlot = slot;
    }
  }

  const isToday = bestSlot.day === currentDay && bestDiffMinutes <= 1440;
  const displayLabel = isToday
    ? `Hoje às ${bestSlot.timeLabel} — ${bestSlot.item.title}`
    : `Próximo culto: ${bestSlot.item.day} às ${bestSlot.timeLabel} — ${bestSlot.item.title}`;

  return {
    item: bestSlot.item,
    isToday,
    displayLabel,
  };
}

export function buildIcsContent(item: ScheduleItem, useEveningSlot = false): string {
  const now = new Date();
  const currentDay = now.getDay();
  let daysUntil = (item.dayOfWeekIndex - currentDay + 7) % 7;
  if (daysUntil === 0) daysUntil = 7;

  const targetDate = new Date(now);
  targetDate.setDate(now.getDate() + daysUntil);

  const slot =
    useEveningSlot && item.secondaryTime
      ? item.secondaryTime
      : { startHour: item.startHour, endHour: item.endHour };

  const [sh, sm] = slot.startHour.split(':').map(Number);
  const [eh, em] = slot.endHour.split(':').map(Number);

  const pad = (n: number) => String(n).padStart(2, '0');
  const y = targetDate.getFullYear();
  const m = pad(targetDate.getMonth() + 1);
  const d = pad(targetDate.getDate());

  const dtStart = `${y}${m}${d}T${pad(sh)}${pad(sm)}00`;
  const dtEnd = `${y}${m}${d}T${pad(eh)}${pad(em)}00`;
  const stamp = `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}T${pad(
    now.getUTCHours()
  )}${pad(now.getUTCMinutes())}00Z`;

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Igreja Quadrangular Campo Largo//Agenda//PT-BR',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${item.id}-${dtStart}@quadrangularcampolargo.com.br`,
    `DTSTAMP:${stamp}`,
    `DTSTART;TZID=America/Sao_Paulo:${dtStart}`,
    `DTEND;TZID=America/Sao_Paulo:${dtEnd}`,
    `SUMMARY:${item.title} — Igreja Quadrangular Campo Largo`,
    `DESCRIPTION:${item.description.replace(/\n/g, ' ')}`,
    `LOCATION:${CHURCH_INFO.address.fullDisplay}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}
