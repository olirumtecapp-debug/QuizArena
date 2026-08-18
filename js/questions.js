/**
 * Quiz Arena - Question Bank & Categories
 * Categorias:
 * - historia: História
 * - geografia: Geografia
 * - ciencia: Ciência & Natureza
 * - esportes: Esportes
 * - cinema: Filmes & Séries
 * - musica: Música
 * - tecnologia: Tecnologia & Games
 * - cultura: Arte & Cultura
 * - curiosidades: Curiosidades Gerais
 * - misterio: Mistérios & Desafios
 */

const CATEGORIES = {
  historia: {
    id: 'historia',
    name: 'História',
    icon: '🏛️',
    color: '#D97706',
    bgGradient: 'linear-gradient(135deg, #F59E0B, #B45309)'
  },
  geografia: {
    id: 'geografia',
    name: 'Geografia',
    icon: '🌍',
    color: '#10B981',
    bgGradient: 'linear-gradient(135deg, #34D399, #047857)'
  },
  ciencia: {
    id: 'ciencia',
    name: 'Ciência',
    icon: '🔬',
    color: '#06B6D4',
    bgGradient: 'linear-gradient(135deg, #22D3EE, #0E7490)'
  },
  esportes: {
    id: 'esportes',
    name: 'Esportes',
    icon: '⚽',
    color: '#EF4444',
    bgGradient: 'linear-gradient(135deg, #F87171, #B91C1C)'
  },
  cinema: {
    id: 'cinema',
    name: 'Filmes & Séries',
    icon: '🎬',
    color: '#8B5CF6',
    bgGradient: 'linear-gradient(135deg, #A78BFA, #6D28D9)'
  },
  musica: {
    id: 'musica',
    name: 'Música',
    icon: '🎵',
    color: '#EC4899',
    bgGradient: 'linear-gradient(135deg, #F472B6, #BE185D)'
  },
  tecnologia: {
    id: 'tecnologia',
    name: 'Tecnologia',
    icon: '💻',
    color: '#3B82F6',
    bgGradient: 'linear-gradient(135deg, #60A5FA, #1D4ED8)'
  },
  cultura: {
    id: 'cultura',
    name: 'Cultura & Arte',
    icon: '🎨',
    color: '#F97316',
    bgGradient: 'linear-gradient(135deg, #FB923C, #C2410C)'
  },
  curiosidades: {
    id: 'curiosidades',
    name: 'Curiosidades',
    icon: '💡',
    color: '#EAB308',
    bgGradient: 'linear-gradient(135deg, #FDE047, #A16207)'
  },
  misterio: {
    id: 'misterio',
    name: 'Mistério',
    icon: '🔮',
    color: '#6366F1',
    bgGradient: 'linear-gradient(135deg, #818CF8, #4338CA)'
  }
};

const QUESTIONS_DATABASE = [
  // --- HISTÓRIA ---
  {
    category: 'historia',
    question: 'Em que ano o homem pisou na Lua pela primeira vez?',
    options: ['1969', '1959', '1975', '1962'],
    correct: 0,
    hint: 'Aconteceu no final da década de 60 com a missão Apollo 11.',
    difficulty: 1
  },
  {
    category: 'historia',
    question: 'Quem foi o primeiro imperador do Brasil?',
    options: ['Dom Pedro II', 'Dom Pedro I', 'Dom João VI', 'Tiradentes'],
    correct: 1,
    hint: 'Ele proclamou o grito do Ipiranga em 1822.',
    difficulty: 1
  },
  {
    category: 'historia',
    question: 'A Revolução Francesa teve início em qual ano com a queda da Bastilha?',
    options: ['1789', '1808', '1776', '1822'],
    correct: 0,
    hint: 'Século XVIII, o mesmo ano da Inconfidência Mineira.',
    difficulty: 2
  },
  {
    category: 'historia',
    question: 'Qual civilização antiga construiu a cidade de Machu Picchu?',
    options: ['Incas', 'Maias', 'Astecas', 'Egípcios'],
    correct: 0,
    hint: 'Império que dominou a região andina da América do Sul.',
    difficulty: 1
  },
  {
    category: 'historia',
    question: 'Qual imperador romano é famoso por ter incendiado Roma (segundo relatos populares)?',
    options: ['Júlio César', 'Augusto', 'Nero', 'Calígula'],
    correct: 2,
    hint: 'Governou entre 54 e 68 d.C.',
    difficulty: 2
  },
  {
    category: 'historia',
    question: 'A Muralha da China foi construída principalmente para proteção contra quem?',
    options: ['Gregos', 'Persas', 'Povos nômades do norte (Mongóis/Xiongnu)', 'Romanos'],
    correct: 2,
    hint: 'Tribos e impérios nômades que vinham das estepes ao norte.',
    difficulty: 2
  },

  // --- GEOGRAFIA ---
  {
    category: 'geografia',
    question: 'Qual é o maior país do mundo em extensão territorial?',
    options: ['Canadá', 'China', 'Rússia', 'Estados Unidos'],
    correct: 2,
    hint: 'Ocupa território na Europa e na Ásia com 11 fusos horários.',
    difficulty: 1
  },
  {
    category: 'geografia',
    question: 'Qual é a capital do Canadá?',
    options: ['Toronto', 'Vancouver', 'Montreal', 'Ottawa'],
    correct: 3,
    hint: 'Não é a cidade mais populosa, começa com a letra O.',
    difficulty: 2
  },
  {
    category: 'geografia',
    question: 'Qual é o rio mais extenso do mundo?',
    options: ['Rio Nilo', 'Rio Amazonas', 'Rio Yangtzé', 'Rio Mississipi'],
    correct: 1,
    hint: 'Nasce nos Andes peruanos e deságua no Oceano Atlântico no Brasil.',
    difficulty: 1
  },
  {
    category: 'geografia',
    question: 'Em qual continente fica localizado o Deserto do Saara?',
    options: ['Ásia', 'Oceania', 'África', 'América do Sul'],
    correct: 2,
    hint: 'Ocupa a maior parte do norte deste continente.',
    difficulty: 1
  },
  {
    category: 'geografia',
    question: 'Qual é o ponto mais alto da Terra acima do nível do mar?',
    options: ['K2', 'Monte Everest', 'Monte Kilimanjaro', 'Aconcágua'],
    correct: 1,
    hint: 'Fica na cordilheira do Himalaia com 8.848 metros.',
    difficulty: 1
  },
  {
    category: 'geografia',
    question: 'Quantos estados compõem a República Federativa do Brasil (excluindo o DF)?',
    options: ['24', '25', '26', '27'],
    correct: 2,
    hint: 'São 26 estados mais 1 Distrito Federal totalizando 27 unidades federativas.',
    difficulty: 1
  },

  // --- CIÊNCIA ---
  {
    category: 'ciencia',
    question: 'Qual é o maior planeta do Sistema Solar?',
    options: ['Saturno', 'Júpiter', 'Netuno', 'Terra'],
    correct: 1,
    hint: 'É um gigante gasoso conhecido pela Grande Mancha Vermelha.',
    difficulty: 1
  },
  {
    category: 'ciencia',
    question: 'Qual é a fórmula química da água?',
    options: ['CO2', 'H2O', 'NaCl', 'O2'],
    correct: 1,
    hint: 'Dois átomos de hidrogênio e um de oxigênio.',
    difficulty: 1
  },
  {
    category: 'ciencia',
    question: 'Qual elemento químico tem o símbolo "Au" na tabela periódica?',
    options: ['Prata', 'Cobre', 'Ouro', 'Alumínio'],
    correct: 2,
    hint: 'Vem do latim "aurum", metal precioso dourado.',
    difficulty: 1
  },
  {
    category: 'ciencia',
    question: 'Qual órgão do corpo humano é responsável por bombear o sangue?',
    options: ['Pulmão', 'Fígado', 'Coração', 'Rim'],
    correct: 2,
    hint: 'Músculo vital localizado no tórax.',
    difficulty: 1
  },
  {
    category: 'ciencia',
    question: 'Qual é a velocidade aproximada da luz no vácuo?',
    options: ['300.000 km/s', '150.000 km/s', '30.000 km/s', '1.000.000 km/s'],
    correct: 0,
    hint: 'Cerca de trezentos mil quilômetros a cada segundo.',
    difficulty: 2
  },
  {
    category: 'ciencia',
    question: 'O que a fotossíntese produz como subproduto vital liberado pelas plantas?',
    options: ['Gás Carbônico', 'Oxigênio', 'Nitrogênio', 'Metano'],
    correct: 1,
    hint: 'Gás que os seres humanos respiram.',
    difficulty: 1
  },

  // --- ESPORTES ---
  {
    category: 'esportes',
    question: 'Qual país venceu a Copa do Mundo de Futebol de 2022?',
    options: ['França', 'Argentina', 'Brasil', 'Croácia'],
    correct: 1,
    hint: 'Liderada por Lionel Messi no Catar.',
    difficulty: 1
  },
  {
    category: 'esportes',
    question: 'Quantos jogadores compõem uma equipe de basquete em quadra durante o jogo?',
    options: ['4', '5', '6', '7'],
    correct: 1,
    hint: 'Número igual aos dedos de uma mão.',
    difficulty: 1
  },
  {
    category: 'esportes',
    question: 'Quantos anéis formam o símbolo oficial dos Jogos Olímpicos?',
    options: ['3', '4', '5', '6'],
    correct: 2,
    hint: 'Representam os cinco continentes habitados do planeta.',
    difficulty: 1
  },
  {
    category: 'esportes',
    question: 'Qual tenista é conhecido como o "Rei do Saibro" por seus 14 títulos em Roland Garros?',
    options: ['Roger Federer', 'Novak Djokovic', 'Rafael Nadal', 'Andy Murray'],
    correct: 2,
    hint: 'Tenista espanhol nascido em Mallorca.',
    difficulty: 1
  },
  {
    category: 'esportes',
    question: 'Qual é a distância oficial de uma maratona?',
    options: ['42,195 km', '40,000 km', '45,500 km', '38,200 km'],
    correct: 0,
    hint: 'Quarenta e dois quilômetros e quase duzentos metros.',
    difficulty: 2
  },

  // --- FILMES & SÉRIES ---
  {
    category: 'cinema',
    question: 'Qual filme venceu o Oscar de Melhor Filme em 2024 retratando o pai da bomba atômica?',
    options: ['Barbie', 'Oppenheimer', 'Pobres Criaturas', 'Assassinos da Lua das Flores'],
    correct: 1,
    hint: 'Dirigido por Christopher Nolan com Cillian Murphy.',
    difficulty: 1
  },
  {
    category: 'cinema',
    question: 'Qual é o nome do robô azul e branco companheiro de Luke Skywalker em Star Wars?',
    options: ['C-3PO', 'R2-D2', 'BB-8', 'Wall-E'],
    correct: 1,
    hint: 'Emite bipes e assovios eletrônicos carismáticos.',
    difficulty: 1
  },
  {
    category: 'cinema',
    question: 'Qual ator interpreta o Homem de Ferro no Universo Cinematográfico Marvel?',
    options: ['Chris Evans', 'Chris Hemsworth', 'Robert Downey Jr.', 'Mark Ruffalo'],
    correct: 2,
    hint: 'Iniciou a era dos Vingadores em 2008 como Tony Stark.',
    difficulty: 1
  },
  {
    category: 'cinema',
    question: 'Em "O Senhor dos Anéis", em qual montanha o Um Anel precisa ser destruído?',
    options: ['Montanha da Perdição', 'Monte Olimpo', 'Montanha Solitária', 'Erebor'],
    correct: 0,
    hint: 'Localizada no coração sombrio de Mordor.',
    difficulty: 2
  },
  {
    category: 'cinema',
    question: 'Qual série da Netflix se passa na cidade fictícia de Hawkins na década de 1980?',
    options: ['Dark', 'Stranger Things', 'Black Mirror', 'The Witcher'],
    correct: 1,
    hint: 'Apresenta a personagem Eleven e o Mundo Invertido.',
    difficulty: 1
  },

  // --- MÚSICA ---
  {
    category: 'musica',
    question: 'Qual cantor pop ficou mundialmente conhecido como o "Rei do Pop"?',
    options: ['Elvis Presley', 'Michael Jackson', 'Prince', 'Freddie Mercury'],
    correct: 1,
    hint: 'Criador do passo Moonwalk e do álbum Thriller.',
    difficulty: 1
  },
  {
    category: 'musica',
    question: 'Quantas cordas tem um violão acústico padrão?',
    options: ['4', '5', '6', '7'],
    correct: 2,
    hint: 'Afinadas normalmente em Mi, Lá, Ré, Sol, Si, Mi.',
    difficulty: 1
  },
  {
    category: 'musica',
    question: 'De qual cidade britânica veio a famosa banda The Beatles?',
    options: ['Londres', 'Manchester', 'Liverpool', 'Birmingham'],
    correct: 2,
    hint: 'Cidade portuária no noroeste da Inglaterra.',
    difficulty: 2
  },
  {
    category: 'musica',
    question: 'Quem compôs a famosa "Nona Sinfonia" mesmo estando quase totalmente surdo?',
    options: ['Mozart', 'Bach', 'Beethoven', 'Chopin'],
    correct: 2,
    hint: 'Compositor alemão que inclui o "Hino à Alegria".',
    difficulty: 1
  },
  {
    category: 'musica',
    question: 'Qual cantora brasileira lançou o sucesso internacional "Envolver" chegando ao Top 1 Global?',
    options: ['Ludmilla', 'Ivete Sangalo', 'Anitta', 'Luísa Sonza'],
    correct: 2,
    hint: 'Artista de Honório Gurgel no Rio de Janeiro.',
    difficulty: 1
  },

  // --- TECNOLOGIA ---
  {
    category: 'tecnologia',
    question: 'Quem é o fundador da empresa Microsoft juntamente com Paul Allen?',
    options: ['Steve Jobs', 'Bill Gates', 'Elon Musk', 'Mark Zuckerberg'],
    correct: 1,
    hint: 'Filantropo e pioneiro dos computadores pessoais.',
    difficulty: 1
  },
  {
    category: 'tecnologia',
    question: 'O que significa a sigla "WWW" na internet?',
    options: ['World Wide Web', 'World Wireless Web', 'Web World Wide', 'Wide Web World'],
    correct: 0,
    hint: 'Criada por Tim Berners-Lee no CERN.',
    difficulty: 1
  },
  {
    category: 'tecnologia',
    question: 'Qual linguagem de programação é a mais utilizada para adicionar interatividade na web?',
    options: ['Python', 'C++', 'JavaScript', 'Java'],
    correct: 2,
    hint: 'Funciona nativamente em todos os navegadores modernos.',
    difficulty: 1
  },
  {
    category: 'tecnologia',
    question: 'Qual jogo eletrônico é considerado o mais vendido de todos os tempos?',
    options: ['Tetris', 'Minecraft', 'GTA V', 'Super Mario Bros'],
    correct: 1,
    hint: 'Jogo sandbox de blocos infinitos criado por Notch.',
    difficulty: 2
  },
  {
    category: 'tecnologia',
    question: 'Qual empresa desenvolveu o sistema operacional Android?',
    options: ['Apple', 'Microsoft', 'Google', 'Samsung'],
    correct: 2,
    hint: 'Gigante das buscas que adquiriu a Android Inc em 2005.',
    difficulty: 1
  },

  // --- CULTURA & ARTE ---
  {
    category: 'cultura',
    question: 'Quem pintou a obra-prima "Mona Lisa"?',
    options: ['Michelangelo', 'Leonardo da Vinci', 'Vincent van Gogh', 'Pablo Picasso'],
    correct: 1,
    hint: 'Gênio renascentista italiano que também desenhou invenções.',
    difficulty: 1
  },
  {
    category: 'cultura',
    question: 'Em qual museu famoso de Paris a Mona Lisa está exposta?',
    options: ['Museu do Prado', 'Museu do Louvre', 'Museu Britânico', 'Metropolitan Museum'],
    correct: 1,
    hint: 'Museu com uma pirâmide de vidro em sua entrada.',
    difficulty: 1
  },
  {
    category: 'cultura',
    question: 'Quem escreveu a clássica peça de teatro "Romeu e Julieta"?',
    options: ['William Shakespeare', 'Charles Dickens', 'Oscar Wilde', 'Machado de Assis'],
    correct: 0,
    hint: 'Maior dramaturgo da língua inglesa.',
    difficulty: 1
  },
  {
    category: 'cultura',
    question: 'Qual estilo artístico é caracterizado por relógios derretendo na obra de Salvador Dalí?',
    options: ['Cubismo', 'Impressionismo', 'Surrealismo', 'Barroco'],
    correct: 2,
    hint: 'Movimento ligado aos sonhos e ao inconsciente.',
    difficulty: 2
  },

  // --- CURIOSIDADES ---
  {
    category: 'curiosidades',
    question: 'Quantos corações tem um polvo?',
    options: ['1', '2', '3', '4'],
    correct: 2,
    hint: 'Dois bombeiam sangue para as brânquias e um para o resto do corpo.',
    difficulty: 2
  },
  {
    category: 'curiosidades',
    question: 'Qual é o animal terrestre mais rápido do planeta?',
    options: ['Leão', 'Guepardo (Chita)', 'Antílope', 'Cavalo'],
    correct: 1,
    hint: 'Pode ultrapassar 100 km/h em arrancadas curtas.',
    difficulty: 1
  },
  {
    category: 'curiosidades',
    question: 'Qual é o único mamífero capaz de voar verdadeiramente?',
    options: ['Esquilo-voador', 'Morcego', 'Lêmure', 'Ornitorrinco'],
    correct: 1,
    hint: 'Animal noturno com asas de membrana.',
    difficulty: 1
  },
  {
    category: 'curiosidades',
    question: 'Quantos ossos tem o corpo humano adulto?',
    options: ['180', '206', '250', '300'],
    correct: 1,
    hint: 'Bebês nascem com mais, mas muitos se fundem até chegar a este número.',
    difficulty: 2
  },

  // --- MISTÉRIO & DESAFIO ---
  {
    category: 'misterio',
    question: 'Onde fica a lendária região marítima conhecida pelo desaparecimento misterioso de navios e aviões?',
    options: ['Triângulo das Bermudas', 'Fossa das Marianas', 'Cabo Horn', 'Estreito de Magalhães'],
    correct: 0,
    hint: 'Fica entre Miami, Porto Rico e as ilhas Bermudas no Atlântico.',
    difficulty: 2
  },
  {
    category: 'misterio',
    question: 'Qual famoso monumento pré-histórico de pedras gigantes circulares fica na Inglaterra?',
    options: ['Stonehenge', 'Coliseu', 'Partenon', 'Pirâmides de Gizé'],
    correct: 0,
    hint: 'Alinhado astronomicamente com os solstícios.',
    difficulty: 2
  },
  {
    category: 'misterio',
    question: 'Qual criatura folclórica escocesa supostamente habita um lago profundo nas Terras Altas?',
    options: ['Pé Grande', 'Monstro do Lago Ness', 'Chupacabra', 'Yeti'],
    correct: 1,
    hint: 'Apelidado carinhosamente de "Nessie".',
    difficulty: 1
  }
];

// Helper to filter and pull questions
function getRandomQuestions(category = null, count = 5) {
  let pool = [...QUESTIONS_DATABASE];
  if (category && category !== 'random' && category !== 'misterio') {
    pool = pool.filter(q => q.category === category);
  }
  // If pool is smaller than count, duplicate or fallback
  if (pool.length < count) {
    pool = [...QUESTIONS_DATABASE];
  }
  // Shuffle
  const shuffled = pool.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}
