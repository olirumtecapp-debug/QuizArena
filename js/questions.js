/**
 * Quiz Arena - Question Bank & Intelligent Anti-Repetition Engine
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
    name: 'Ciência & Natureza',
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
    name: 'Tecnologia & Games',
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
    name: 'Mistério & Enigmas',
    icon: '🔮',
    color: '#6366F1',
    bgGradient: 'linear-gradient(135deg, #818CF8, #4338CA)'
  }
};

const QUESTIONS_DATABASE = [
  // ================= HISTÓRIA =================
  {
    category: 'historia',
    question: 'Em que ano o homem pisou na Lua pela primeira vez?',
    options: ['1969', '1959', '1975', '1962'],
    correct: 0,
    hint: 'Aconteceu no final da década de 60 na missão Apollo 11.',
    difficulty: 1
  },
  {
    category: 'historia',
    question: 'Quem foi o primeiro imperador de Roma?',
    options: ['Augusto (Otávio)', 'Júlio César', 'Nero', 'Calígula'],
    correct: 0,
    hint: 'Sobrinho-neto e filho adotivo de Júlio César.',
    difficulty: 2
  },
  {
    category: 'historia',
    question: 'Em que ano teve início a Primeira Guerra Mundial?',
    options: ['1914', '1918', '1939', '1905'],
    correct: 0,
    hint: 'Começou após o assassinato do arquiduque Francisco Ferdinando.',
    difficulty: 2
  },
  {
    category: 'historia',
    question: 'Qual país presenteou os Estados Unidos com a Estátua da Liberdade?',
    options: ['França', 'Inglaterra', 'Alemanha', 'Espanha'],
    correct: 0,
    hint: 'País europeu famoso pela Torre Eiffel.',
    difficulty: 1
  },
  {
    category: 'historia',
    question: 'Quem proclamou a Independência do Brasil em 1822?',
    options: ['Dom Pedro I', 'Dom Pedro II', 'Tiradentes', 'Marechal Deodoro'],
    correct: 0,
    hint: 'Gritou "Independência ou Morte" às margens do rio Ipiranga.',
    difficulty: 1
  },
  {
    category: 'historia',
    question: 'Em que ano caiu o Muro de Berlim, unificando a Alemanha?',
    options: ['1989', '1991', '1975', '1985'],
    correct: 0,
    hint: 'Aconteceu no final dos anos 80, marcando o fim da Guerra Fria.',
    difficulty: 2
  },
  {
    category: 'historia',
    question: 'Qual antiga civilização construiu a cidade sagrada de Machu Picchu?',
    options: ['Incas', 'Maias', 'Astecas', 'Egípcios'],
    correct: 0,
    hint: 'Império andino situado na região do atual Peru.',
    difficulty: 1
  },
  {
    category: 'historia',
    question: 'Quem liderou a Revolução Francesa e depois se proclamou Imperador dos Franceses?',
    options: ['Napoleão Bonaparte', 'Luís XVI', 'Robespierre', 'Danton'],
    correct: 0,
    hint: 'Famoso general militar da Córsega derrotado em Waterloo.',
    difficulty: 2
  },
  {
    category: 'historia',
    question: 'Qual civilização antiga inventou a escrita cuneiforme?',
    options: ['Sumérios (Mesopotâmia)', 'Egípcios', 'Chineses', 'Gregos'],
    correct: 0,
    hint: 'Povo que habitava a região fértil entre os rios Tigre e Eufrates.',
    difficulty: 3
  },
  {
    category: 'historia',
    question: 'Quem foi a última rainha da dinastia ptolemaica do Antigo Egito?',
    options: ['Cleópatra VII', 'Nefertiti', 'Hatshepsut', 'Nefertari'],
    correct: 0,
    hint: 'Famosa por suas alianças com Júlio César e Marco Antônio.',
    difficulty: 2
  },
  {
    category: 'historia',
    question: 'Em que ano aconteceu o descobrimento oficial do Brasil pelos portugueses?',
    options: ['1500', '1492', '1530', '1498'],
    correct: 0,
    hint: 'Esquadra liderada por Pedro Álvares Cabral.',
    difficulty: 1
  },
  {
    category: 'historia',
    question: 'Qual presidente dos Estados Unidos assinou a Proclamação de Emancipação dos escravos?',
    options: ['Abraham Lincoln', 'George Washington', 'Thomas Jefferson', 'Theodore Roosevelt'],
    correct: 0,
    hint: 'Liderou o país durante a Guerra Civil Americana.',
    difficulty: 2
  },
  {
    category: 'historia',
    question: 'Quem foi a líder revolucionária francesa conhecida como a "Donzela de Orléans"?',
    options: ['Joana d\'Arc', 'Maria Antonieta', 'Charlotte Corday', 'Madame Roland'],
    correct: 0,
    hint: 'Heroína camponesa que lutou na Guerra dos Cem Anos.',
    difficulty: 2
  },
  {
    category: 'historia',
    question: 'Qual império foi governado por Gêngis Khan e seus descendentes?',
    options: ['Império Mongol', 'Império Otomano', 'Império Persa', 'Império Bizantino'],
    correct: 0,
    hint: 'O maior império contíguo em extensão territorial da história.',
    difficulty: 2
  },
  {
    category: 'historia',
    question: 'Em que ano ocorreu o trágico naufrágio do transatlântico Titanic?',
    options: ['1912', '1905', '1920', '1898'],
    correct: 0,
    hint: 'Aconteceu na madrugada de 15 de abril após colidir com um iceberg.',
    difficulty: 1
  },

  // ================= GEOGRAFIA =================
  {
    category: 'geografia',
    question: 'Qual é o maior oceano do planeta Terra em extensão e volume?',
    options: ['Oceano Pacífico', 'Oceano Atlântico', 'Oceano Índico', 'Oceano Ártico'],
    correct: 0,
    hint: 'Cobre mais de um terço de toda a superfície terrestre.',
    difficulty: 1
  },
  {
    category: 'geografia',
    question: 'Qual é a capital oficial do Canadá?',
    options: ['Ottawa', 'Toronto', 'Vancouver', 'Montreal'],
    correct: 0,
    hint: 'Não é Toronto nem Montreal, fica na província de Ontário.',
    difficulty: 2
  },
  {
    category: 'geografia',
    question: 'Qual é o rio mais longo do mundo em extensão territorial?',
    options: ['Rio Amazonas', 'Rio Nilo', 'Rio Yangtzé', 'Rio Mississipi'],
    correct: 0,
    hint: 'Nasce na cordilheira dos Andes e deságua no Oceano Atlântico.',
    difficulty: 1
  },
  {
    category: 'geografia',
    question: 'Em qual continente fica localizado o deserto do Saara?',
    options: ['África', 'Ásia', 'Oceania', 'América do Sul'],
    correct: 0,
    hint: 'Continente onde ficam o Egito, Marrocos e África do Sul.',
    difficulty: 1
  },
  {
    category: 'geografia',
    question: 'Qual é a montanha mais alta do mundo em relação ao nível do mar?',
    options: ['Monte Everest', 'K2', 'Kangchenjunga', 'Monte Aconcágua'],
    correct: 0,
    hint: 'Fica na cordilheira do Himalaia, na fronteira entre Nepal e China.',
    difficulty: 1
  },
  {
    category: 'geografia',
    question: 'Qual é o menor país do mundo em área territorial?',
    options: ['Vaticano', 'Mônaco', 'Nauru', 'San Marino'],
    correct: 0,
    hint: 'Enclave murado situado no coração da cidade de Roma.',
    difficulty: 1
  },
  {
    category: 'geografia',
    question: 'Qual país possui o maior número de ilhas naturais no mundo?',
    options: ['Suécia', 'Finlândia', 'Indonésia', 'Filipinas'],
    correct: 0,
    hint: 'País nórdico escandinavo com mais de 260.000 ilhas.',
    difficulty: 3
  },
  {
    category: 'geografia',
    question: 'Qual é a capital da Austrália?',
    options: ['Camberra', 'Sydney', 'Melbourne', 'Brisbane'],
    correct: 0,
    hint: 'Cidade planejada construída para resolver a disputa entre Sydney e Melbourne.',
    difficulty: 2
  },
  {
    category: 'geografia',
    question: 'Quais países da América do Sul não fazem fronteira com o Brasil?',
    options: ['Chile e Equador', 'Bolívia e Peru', 'Uruguai e Paraguai', 'Argentina e Colômbia'],
    correct: 0,
    hint: 'São apenas dois países sul-americanos que não tocam o território brasileiro.',
    difficulty: 2
  },
  {
    category: 'geografia',
    question: 'Em que país fica localizada a famosa torre inclinada de Pisa?',
    options: ['Itália', 'Espanha', 'França', 'Portugal'],
    correct: 0,
    hint: 'País europeu famoso por massas, pizzas e pelo Coliseu.',
    difficulty: 1
  },
  {
    category: 'geografia',
    question: 'Qual estreito marítimo separa o continente europeu do continente africano?',
    options: ['Estreito de Gibraltar', 'Estreito de Bósforo', 'Estreito de Magalhães', 'Estreito de Bering'],
    correct: 0,
    hint: 'Fica localizado entre o sul da Espanha e o norte de Marrocos.',
    difficulty: 2
  },
  {
    category: 'geografia',
    question: 'Qual é a maior ilha do mundo que não é considerada um continente?',
    options: ['Groenlândia', 'Madagascar', 'Bornéu', 'Nova Guiné'],
    correct: 0,
    hint: 'Território autônomo coberto de gelo pertencente ao Reino da Dinamarca.',
    difficulty: 2
  },
  {
    category: 'geografia',
    question: 'Qual é a capital da Turquia?',
    options: ['Ancara', 'Istambul', 'Esmirna', 'Antália'],
    correct: 0,
    hint: 'Istambul é a maior cidade, mas a capital política é outra.',
    difficulty: 2
  },
  {
    category: 'geografia',
    question: 'Qual é o país mais populoso do continente africano?',
    options: ['Nigéria', 'Egito', 'Etiópia', 'África do Sul'],
    correct: 0,
    hint: 'País da África Ocidental cuja capital é Abuja.',
    difficulty: 3
  },

  // ================= CIÊNCIA & NATUREZA =================
  {
    category: 'ciencia',
    question: 'Qual é o planeta mais próximo do Sol no Sistema Solar?',
    options: ['Mercúrio', 'Vênus', 'Marte', 'Terra'],
    correct: 0,
    hint: 'O menor planeta rochoso, que tem temperaturas extremas.',
    difficulty: 1
  },
  {
    category: 'ciencia',
    question: 'Qual elemento químico tem o símbolo "Au" na tabela periódica?',
    options: ['Ouro', 'Prata', 'Alumínio', 'Cobre'],
    correct: 0,
    hint: 'Deriva da palavra em latim "Aurum", que significa brilhante.',
    difficulty: 1
  },
  {
    category: 'ciencia',
    question: 'Qual é o maior animal vivo do planeta Terra?',
    options: ['Baleia-azul', 'Tubarão-baleia', 'Elefante-africano', 'Lula-gigante'],
    correct: 0,
    hint: 'Mamífero marinho que pode ultrapassar 30 metros de comprimento.',
    difficulty: 1
  },
  {
    category: 'ciencia',
    question: 'Qual gás os seres humanos inalam para a respiração celular?',
    options: ['Oxigênio (O2)', 'Gás Carbônico (CO2)', 'Nitrogênio (N2)', 'Hélio (He)'],
    correct: 0,
    hint: 'Elemento essencial transportado pela hemoglobina no sangue.',
    difficulty: 1
  },
  {
    category: 'ciencia',
    question: 'Quantos cromossomos tem uma célula humana típica normal?',
    options: ['46 (23 pares)', '48 (24 pares)', '44 (22 pares)', '50 (25 pares)'],
    correct: 0,
    hint: 'Recebemos 23 da mãe e 23 do pai.',
    difficulty: 2
  },
  {
    category: 'ciencia',
    question: 'A que velocidade aproximada a luz viaja no vácuo?',
    options: ['300.000 km/s', '150.000 km/s', '1.000.000 km/s', '30.000 km/s'],
    correct: 0,
    hint: 'Leva cerca de 8 minutos para vir do Sol até a Terra.',
    difficulty: 2
  },
  {
    category: 'ciencia',
    question: 'Qual é a unidade de medida padrão da força no Sistema Internacional?',
    options: ['Newton (N)', 'Joule (J)', 'Watt (W)', 'Pascal (Pa)'],
    correct: 0,
    hint: 'Homenagem ao cientista inglês que formulou a lei da gravidade.',
    difficulty: 2
  },
  {
    category: 'ciencia',
    question: 'Qual órgão do corpo humano é responsável por filtrar o sangue e produzir urina?',
    options: ['Rins', 'Fígado', 'Pâncreas', 'Pulmões'],
    correct: 0,
    hint: 'Temos dois órgãos em formato de feijão localizados na região lombar.',
    difficulty: 1
  },
  {
    category: 'ciencia',
    question: 'Como se chama o processo pelo qual as plantas usam a luz solar para produzir glicose?',
    options: ['Fotossíntese', 'Respiração Celular', 'Fermentação', 'Transpiração'],
    correct: 0,
    hint: 'Utiliza a clorofila para absorver energia luminosa.',
    difficulty: 1
  },
  {
    category: 'ciencia',
    question: 'Qual é o osso mais longo do esqueleto humano?',
    options: ['Fêmur', 'Tíbia', 'Úmero', 'Rádio'],
    correct: 0,
    hint: 'Osso localizado na coxa da perna.',
    difficulty: 1
  },
  {
    category: 'ciencia',
    question: 'Qual cientista formulou a famosa Teoria da Relatividade Geral (E = mc²)?',
    options: ['Albert Einstein', 'Isaac Newton', 'Nikola Tesla', 'Galileu Galilei'],
    correct: 0,
    hint: 'Físico teórico alemão vencedor do Nobel de Física de 1921.',
    difficulty: 1
  },
  {
    category: 'ciencia',
    question: 'Qual é o elemento químico mais abundante em todo o Universo observável?',
    options: ['Hidrogênio', 'Hélio', 'Oxigênio', 'Carbono'],
    correct: 0,
    hint: 'O elemento mais simples, com apenas 1 próton e 1 elétron.',
    difficulty: 2
  },
  {
    category: 'ciencia',
    question: 'Qual camada da atmosfera terrestre protege a vida contra raios ultravioleta (UV)?',
    options: ['Camada de Ozônio', 'Troposfera', 'Termosfera', 'Mesosfera'],
    correct: 0,
    hint: 'Composta por moléculas de gás triatômico O3.',
    difficulty: 1
  },
  {
    category: 'ciencia',
    question: 'Qual metal é líquido em temperatura ambiente padrão (25°C)?',
    options: ['Mercúrio', 'Chumbo', 'Gálio', 'Estanho'],
    correct: 0,
    hint: 'Elemento químico de símbolo Hg antigamente usado em termômetros.',
    difficulty: 2
  },

  // ================= ESPORTES =================
  {
    category: 'esportes',
    question: 'Qual país sediou os primeiros Jogos Olímpicos da Era Moderna em 1896?',
    options: ['Grécia (Atenas)', 'França (Paris)', 'Inglaterra (Londres)', 'Estados Unidos'],
    correct: 0,
    hint: 'País berço dos jogos olímpicos da Antiguidade.',
    difficulty: 1
  },
  {
    category: 'esportes',
    question: 'Quantos jogadores compõem uma equipe de vôlei de quadra em jogo?',
    options: ['6 jogadores', '5 jogadores', '7 jogadores', '8 jogadores'],
    correct: 0,
    hint: 'Três na rede de ataque e três na linha de defesa.',
    difficulty: 1
  },
  {
    category: 'esportes',
    question: 'Qual atleta brasileiro conquistou três títulos mundiais na Fórmula 1?',
    options: ['Ayrton Senna', 'Emerson Fittipaldi', 'Nelson Piquet', 'Felipe Massa'],
    correct: 0,
    hint: 'Tricampeão em 1988, 1990 e 1991 pilotando pela McLaren.',
    difficulty: 1
  },
  {
    category: 'esportes',
    question: 'Qual seleção de futebol é a maior campeã da Copa do Mundo com 5 títulos?',
    options: ['Brasil', 'Alemanha', 'Itália', 'Argentina'],
    correct: 0,
    hint: 'Única seleção pentacampeã do mundo (1958, 1962, 1970, 1994, 2002).',
    difficulty: 1
  },
  {
    category: 'esportes',
    question: 'Qual nadador norte-americano é o maior medalhista olímpico de todos os tempos com 28 medalhas?',
    options: ['Michael Phelps', 'Mark Spitz', 'Caeleb Dressel', 'Ian Thorpe'],
    correct: 0,
    hint: 'Conhecido como "Bala de Baltimore", conquistou 23 ouros.',
    difficulty: 1
  },
  {
    category: 'esportes',
    question: 'Quantos minutos dura uma partida oficial de futebol (sem acréscimos)?',
    options: ['90 minutos', '80 minutos', '100 minutos', '120 minutos'],
    correct: 0,
    hint: 'Dividido em dois tempos regulamentares de 45 minutos.',
    difficulty: 1
  },
  {
    category: 'esportes',
    question: 'Qual tenista suíço venceu 20 títulos de Grand Slam e é considerado lenda do esporte?',
    options: ['Roger Federer', 'Rafael Nadal', 'Novak Djokovic', 'Andy Murray'],
    correct: 0,
    hint: 'Famoso por sua elegância impecável e múltiplos títulos em Wimbledon.',
    difficulty: 2
  },
  {
    category: 'esportes',
    question: 'Qual é a distância oficial de uma corrida de maratona?',
    options: ['42,195 km', '40,000 km', '45,500 km', '38,250 km'],
    correct: 0,
    hint: 'Fixada nos Jogos Olímpicos de Londres em 1908.',
    difficulty: 2
  },
  {
    category: 'esportes',
    question: 'Em que esporte se usa o termo "strike", "spare" e "gutter ball"?',
    options: ['Boliche', 'Beisebol', 'Golfe', 'Críquete'],
    correct: 0,
    hint: 'Objetivo é derrubar 10 pinos com uma bola pesada na pista.',
    difficulty: 1
  },
  {
    category: 'esportes',
    question: 'Qual lenda do basquete usava a camisa 23 do Chicago Bulls?',
    options: ['Michael Jordan', 'LeBron James', 'Kobe Bryant', 'Magic Johnson'],
    correct: 0,
    hint: 'Hexacampeão da NBA nos anos 90 e ícone mundial da marca Air Jordan.',
    difficulty: 1
  },
  {
    category: 'esportes',
    question: 'Qual lutador de boxe imortalizou a frase "Flutue como uma borboleta, pique como uma abelha"?',
    options: ['Muhammad Ali (Cassius Clay)', 'Mike Tyson', 'George Foreman', 'Joe Frazier'],
    correct: 0,
    hint: 'Considerado por muitos o maior peso-pesado de todos os tempos.',
    difficulty: 2
  },
  {
    category: 'esportes',
    question: 'Quantos pontos vale um touchdown no futebol americano (NFL)?',
    options: ['6 pontos', '3 pontos', '7 pontos', '4 pontos'],
    correct: 0,
    hint: 'A pontuação base antes do chute de ponto extra ou conversão de dois.',
    difficulty: 2
  },

  // ================= FILMES & SÉRIES =================
  {
    category: 'cinema',
    question: 'Quem dirigiu os aclamados filmes "Jurassic Park", "Tubarão" e "E.T."?',
    options: ['Steven Spielberg', 'James Cameron', 'Christopher Nolan', 'George Lucas'],
    correct: 0,
    hint: 'Um dos maiores diretores e pioneiro dos blockbusters de Hollywood.',
    difficulty: 1
  },
  {
    category: 'cinema',
    question: 'Qual filme venceu o Oscar de Melhor Filme em 1998 e arrecadou mais de 2 bilhões de dólares?',
    options: ['Titanic', 'O Resgate do Soldado Ryan', 'Gladiador', 'Matrix'],
    correct: 0,
    hint: 'Estrelado por Leonardo DiCaprio e Kate Winslet cantando com Céline Dion.',
    difficulty: 1
  },
  {
    category: 'cinema',
    question: 'Qual é o nome do robô astromecânico cilíndrico companheiro de C-3PO em Star Wars?',
    options: ['R2-D2', 'BB-8', 'K-2SO', 'Wall-E'],
    correct: 0,
    hint: 'Robozinho branco e azul que se comunica por assobios e bips.',
    difficulty: 1
  },
  {
    category: 'cinema',
    question: 'Qual ator interpretou o lendário vilão Coringa no filme "Batman: O Cavaleiro das Trevas" (2008)?',
    options: ['Heath Ledger', 'Joaquin Phoenix', 'Jack Nicholson', 'Jared Leto'],
    correct: 0,
    hint: 'Recebeu um Oscar póstumo de Melhor Ator Coadjuvante por sua atuação.',
    difficulty: 1
  },
  {
    category: 'cinema',
    question: 'Qual é o nome da escola de magia frequentada por Harry Potter?',
    options: ['Hogwarts', 'Beauxbatons', 'Durmstrang', 'Ilvermorny'],
    correct: 0,
    hint: 'Dividida nas quatro casas: Grifinória, Sonserina, Corvinal e Lufa-Lufa.',
    difficulty: 1
  },
  {
    category: 'cinema',
    question: 'Qual filme da Disney tem a clássica canção "Hakuna Matata"?',
    options: ['O Rei Leão', 'Aladdin', 'A Bela e a Fera', 'Mogli - O Menino Lobo'],
    correct: 0,
    hint: 'Cantada por Timão, Pumba e Simba.',
    difficulty: 1
  },
  {
    category: 'cinema',
    question: 'Qual super-herói bilionário é a identidade secreta de Tony Stark?',
    options: ['Homem de Ferro', 'Batman', 'Doutor Estranho', 'Homem-Formiga'],
    correct: 0,
    hint: 'Criador do reator arc e da armadura vermelha e dourada.',
    difficulty: 1
  },
  {
    category: 'cinema',
    question: 'Na trilogia "O Senhor dos Anéis", em qual montanha o Um Anel deve ser destruído?',
    options: ['Montanha da Perdição (Mordor)', 'Montanha Solitária', 'Misty Mountains', 'Caradhras'],
    correct: 0,
    hint: 'Vulcão ativo no coração do reino sombrio de Sauron.',
    difficulty: 2
  },
  {
    category: 'cinema',
    question: 'Qual série de TV de fantasia épica é baseada nos livros de George R. R. Martin?',
    options: ['Game of Thrones', 'The Witcher', 'Vikings', 'The Last of Us'],
    correct: 0,
    hint: 'Disputa sangrenta pelo Trono de Ferro de Westeros.',
    difficulty: 1
  },
  {
    category: 'cinema',
    question: 'Quem interpreta o agente secreto 007 nos filmes "Cassino Royale" e "Skyfall"?',
    options: ['Daniel Craig', 'Pierce Brosnan', 'Sean Connery', 'Roger Moore'],
    correct: 0,
    hint: 'Ator britânico loiro que atuou como Bond de 2006 a 2021.',
    difficulty: 2
  },

  // ================= MÚSICA =================
  {
    category: 'musica',
    question: 'Qual cantor pop ficou mundialmente conhecido como o "Rei do Pop"?',
    options: ['Michael Jackson', 'Prince', 'Freddie Mercury', 'Elvis Presley'],
    correct: 0,
    hint: 'Cantor de "Thriller", "Billie Jean" e criador do passo Moonwalk.',
    difficulty: 1
  },
  {
    category: 'musica',
    question: 'Qual lendária banda de rock britânica era formada por John, Paul, George e Ringo?',
    options: ['The Beatles', 'The Rolling Stones', 'Pink Floyd', 'Queen'],
    correct: 0,
    hint: 'Banda de Liverpool que gravou álbuns como "Abbey Road".',
    difficulty: 1
  },
  {
    category: 'musica',
    question: 'Qual compositor clássico alemão continuou compondo obras-primas mesmo após ficar surdo?',
    options: ['Ludwig van Beethoven', 'Wolfgang Amadeus Mozart', 'Johann Sebastian Bach', 'Frédéric Chopin'],
    correct: 0,
    hint: 'Compositor da famosa 9ª Sinfonia ("Ode à Alegria").',
    difficulty: 1
  },
  {
    category: 'musica',
    question: 'Qual cantora norte-americana lançou os álbuns "1989", "Fearless" e "Midnights"?',
    options: ['Taylor Swift', 'Katy Perry', 'Ariana Grande', 'Lady Gaga'],
    correct: 0,
    hint: 'Uma das maiores estrelas globais da turnê "The Eras Tour".',
    difficulty: 1
  },
  {
    category: 'musica',
    question: 'Qual instrumento musical de cordas é tradicionalmente tocado com um arco?',
    options: ['Violino', 'Violão', 'Harpa', 'Banjo'],
    correct: 0,
    hint: 'O menor e mais agudo instrumento da família das cordas orquestrais.',
    difficulty: 1
  },
  {
    category: 'musica',
    question: 'Quem era o carismático vocalista da banda de rock Queen?',
    options: ['Freddie Mercury', 'Brian May', 'Mick Jagger', 'David Bowie'],
    correct: 0,
    hint: 'Voz inconfundível de "Bohemian Rhapsody" e "We Are the Champions".',
    difficulty: 1
  },
  {
    category: 'musica',
    question: 'Qual gênero musical tipicamente brasileiro nasceu no Rio de Janeiro com Tom Jobim e João Gilberto?',
    options: ['Bossa Nova', 'Sertanejo', 'Forró', 'Axé'],
    correct: 0,
    hint: 'Famoso mundialmente pela canção "Garota de Ipanema".',
    difficulty: 2
  },
  {
    category: 'musica',
    question: 'Quantas notas musicais naturais existem na escala diatônica tradicional?',
    options: ['7 notas', '8 notas', '12 notas', '5 notas'],
    correct: 0,
    hint: 'Dó, Ré, Mi, Fá, Sol, Lá e Si.',
    difficulty: 1
  },

  // ================= TECNOLOGIA & GAMES =================
  {
    category: 'tecnologia',
    question: 'Quem foi o principal fundador e cofundador da empresa Apple ao lado de Steve Wozniak?',
    options: ['Steve Jobs', 'Bill Gates', 'Mark Zuckerberg', 'Elon Musk'],
    correct: 0,
    hint: 'Apresentou o primeiro iPhone em 2007.',
    difficulty: 1
  },
  {
    category: 'tecnologia',
    question: 'Qual empresa desenvolveu o sistema operacional móvel Android?',
    options: ['Google', 'Microsoft', 'Apple', 'Samsung'],
    correct: 0,
    hint: 'Maior empresa de buscas da internet que comprou o Android em 2005.',
    difficulty: 1
  },
  {
    category: 'tecnologia',
    question: 'Qual jogo eletrônico em blocos 3D é o mais vendido de toda a história?',
    options: ['Minecraft', 'Tetris', 'Grand Theft Auto V', 'Super Mario Bros.'],
    correct: 0,
    hint: 'Criado pelo desenvolvedor sueco Markus Persson (Notch).',
    difficulty: 1
  },
  {
    category: 'tecnologia',
    question: 'Qual personagem encanador italiano com bigode é o mascote oficial da Nintendo?',
    options: ['Mario', 'Luigi', 'Sonic', 'Donkey Kong'],
    correct: 0,
    hint: 'Veste macacão azul, camisa vermelha e salva a Princesa Peach.',
    difficulty: 1
  },
  {
    category: 'tecnologia',
    question: 'O que significa a sigla "WWW" nos endereços da internet?',
    options: ['World Wide Web', 'World Wide Windows', 'World Wireless Web', 'Wide World Website'],
    correct: 0,
    hint: 'Sistema de documentos interligados inventado por Tim Berners-Lee.',
    difficulty: 1
  },
  {
    category: 'tecnologia',
    question: 'Qual linguagem de programação é a base principal de estilização de páginas web?',
    options: ['CSS', 'HTML', 'Python', 'SQL'],
    correct: 0,
    hint: 'Cascading Style Sheets (Folhas de Estilo em Cascatas).',
    difficulty: 2
  },
  {
    category: 'tecnologia',
    question: 'Qual console de videogame da Sony foi lançado originalmente em 1994 no Japão?',
    options: ['PlayStation (PS1)', 'PlayStation 2', 'Sega Saturn', 'Nintendo 64'],
    correct: 0,
    hint: 'O primeiro console da família PlayStation com mídia em CD.',
    difficulty: 2
  },
  {
    category: 'tecnologia',
    question: 'Qual é o nome do criador da moeda digital descentralizada Bitcoin?',
    options: ['Satoshi Nakamoto', 'Vitalik Buterin', 'Nick Szabo', 'Hal Finney'],
    correct: 0,
    hint: 'Pseudônimo misterioso usado pelo autor do whitepaper em 2008.',
    difficulty: 2
  },

  // ================= CULTURA & ARTE =================
  {
    category: 'cultura',
    question: 'Quem pintou a célebre obra-prima "Mona Lisa" (La Gioconda)?',
    options: ['Leonardo da Vinci', 'Michelangelo', 'Vincent van Gogh', 'Pablo Picasso'],
    correct: 0,
    hint: 'Polímata renascentista italiano que também pintou A Última Ceia.',
    difficulty: 1
  },
  {
    category: 'cultura',
    question: 'Qual famoso pintor holandês pós-impressionista pintou "A Noite Estrelada"?',
    options: ['Vincent van Gogh', 'Rembrandt', 'Claude Monet', 'Salvador Dalí'],
    correct: 0,
    hint: 'Pintou campos de girassóis e céus rodopiantes intensos.',
    difficulty: 1
  },
  {
    category: 'cultura',
    question: 'Quem escreveu a clássica peça de teatro "Romeu e Julieta" e "Hamlet"?',
    options: ['William Shakespeare', 'Miguel de Cervantes', 'Charles Dickens', 'Dante Alighieri'],
    correct: 0,
    hint: 'O maior dramaturgo e poeta da língua inglesa.',
    difficulty: 1
  },
  {
    category: 'cultura',
    question: 'Qual pintor espanhol liderou o movimento cubista e pintou o painel "Guernica"?',
    options: ['Pablo Picasso', 'Salvador Dalí', 'Francisco de Goya', 'Diego Velázquez'],
    correct: 0,
    hint: 'Famoso por suas fases Azul e Rosa e pela geometrização das formas.',
    difficulty: 2
  },
  {
    category: 'cultura',
    question: 'Qual famoso escritor brasileiro escreveu "Dom Casmurro" e fundou a Academia Brasileira de Letras?',
    options: ['Machado de Assis', 'José de Alencar', 'Clarice Lispector', 'Jorge Amado'],
    correct: 0,
    hint: 'Criador dos personagens Bentinho e Capitu.',
    difficulty: 1
  },
  {
    category: 'cultura',
    question: 'Em que museu de Paris está exposta a famosa escultura grega "Vênus de Milo"?',
    options: ['Museu do Louvre', 'Museu d\'Orsay', 'Centro Pompidou', 'Museu Rodin'],
    correct: 0,
    hint: 'O museu de arte mais visitado do mundo, com uma pirâmide de vidro.',
    difficulty: 1
  },

  // ================= CURIOSIDADES =================
  {
    category: 'curiosidades',
    question: 'Quantos corações possui um polvo?',
    options: ['3 corações', '1 coração', '2 corações', '4 corações'],
    correct: 0,
    hint: 'Dois bombeiam sangue para as brânquias e um para o resto do corpo.',
    difficulty: 2
  },
  {
    category: 'curiosidades',
    question: 'Qual animal terrestre consegue dormir em pé sem cair?',
    options: ['Cavalo', 'Cachorro', 'Gato', 'Urso'],
    correct: 0,
    hint: 'Possui um mecanismo anatômico de travas nos tendões das patas.',
    difficulty: 1
  },
  {
    category: 'curiosidades',
    question: 'Qual é o alimento natural que nunca estraga ou apodrece ao longo de séculos?',
    options: ['Mel de abelha', 'Arroz branco', 'Azeite de oliva', 'Sal marinho'],
    correct: 0,
    hint: 'Arqueólogos já encontraram potes comestíveis com milhares de anos em tumbas egípcias.',
    difficulty: 2
  },
  {
    category: 'curiosidades',
    question: 'Quantos dentes tem um ser humano adulto com dentição completa (incluindo os sisos)?',
    options: ['32 dentes', '28 dentes', '30 dentes', '36 dentes'],
    correct: 0,
    hint: 'São 16 na arcada superior e 16 na inferior.',
    difficulty: 1
  },
  {
    category: 'curiosidades',
    question: 'Qual é a única ave do mundo capaz de voar para trás?',
    options: ['Beija-flor (Colibri)', 'Pica-pau', 'Andorinha', 'Gavião'],
    correct: 0,
    hint: 'Bate suas asas em formato de oito em altíssima frequência.',
    difficulty: 1
  },
  {
    category: 'curiosidades',
    question: 'Qual mamífero aquático bota ovos e tem bico semelhante ao de um pato?',
    options: ['Ornitorrinco', 'Equidna', 'Lontra', 'Castor'],
    correct: 0,
    hint: 'Animal nativo da Austrália e Tasmânia.',
    difficulty: 1
  },

  // ================= MISTÉRIO & ENIGMAS =================
  {
    category: 'misterio',
    question: 'Onde fica a lendária região marítima conhecida pelo desaparecimento de navios e aviões?',
    options: ['Triângulo das Bermudas', 'Fossa das Marianas', 'Cabo Horn', 'Estreito de Magalhães'],
    correct: 0,
    hint: 'Fica entre Miami, Porto Rico e as ilhas Bermudas no Atlântico.',
    difficulty: 1
  },
  {
    category: 'misterio',
    question: 'Qual monumento pré-histórico de pedras gigantes circulares fica na Inglaterra?',
    options: ['Stonehenge', 'Coliseu', 'Partenon', 'Pirâmides de Gizé'],
    correct: 0,
    hint: 'Alinhado astronomicamente com os solstícios de verão e inverno.',
    difficulty: 2
  },
  {
    category: 'misterio',
    question: 'Qual criatura lendária escocesa supostamente habita um lago profundo nas Terras Altas?',
    options: ['Monstro do Lago Ness', 'Pé Grande', 'Chupacabra', 'Yeti'],
    correct: 0,
    hint: 'Apelidado carinhosamente de "Nessie".',
    difficulty: 1
  },
  {
    category: 'misterio',
    question: 'Qual manuscrito medieval ilustrado do século XV escrito em linguagem indecifrável intriga criptógrafos até hoje?',
    options: ['Manuscrito Voynich', 'Códice Gigas', 'Manuscritos do Mar Morto', 'Papiro de Ebers'],
    correct: 0,
    hint: 'Comprado pelo livreiro Wilfrid Voynich em 1912.',
    difficulty: 3
  },
  {
    category: 'misterio',
    question: 'Qual é a maior e mais antiga das três pirâmides de Gizé no Egito?',
    options: ['Grande Pirâmide de Quéops', 'Pirâmide de Quéfren', 'Pirâmide de Miquerinos', 'Pirâmide de Djoser'],
    correct: 0,
    hint: 'Única das Sete Maravilhas do Mundo Antigo que ainda está de pé.',
    difficulty: 2
  },
  {
    category: 'misterio',
    question: 'Qual cidade perdida da civilização clássica supostamente submergiu no oceano em um único dia?',
    options: ['Atlântida', 'El Dorado', 'Shangri-La', 'Avalon'],
    correct: 0,
    hint: 'Mencionada nos diálogos "Timeu" e "Crítias" do filósofo Platão.',
    difficulty: 1
  }
];

// ================= INTELLIGENT ANTI-REPETITION SHUFFLE ENGINE =================

class QuestionManager {
  constructor() {
    this.seenQuestionTexts = new Set();
  }

  // True uniform Fisher-Yates shuffle
  fisherYatesShuffle(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  getQuestions(category = null, count = 5) {
    let candidatePool = [...QUESTIONS_DATABASE];

    // Filter by category if specified
    if (category && category !== 'random') {
      candidatePool = candidatePool.filter(q => q.category === category);
      if (candidatePool.length === 0) {
        candidatePool = [...QUESTIONS_DATABASE];
      }
    }

    // Filter out already seen questions in the session
    let unseenCandidates = candidatePool.filter(q => !this.seenQuestionTexts.has(q.question));

    // If unseen questions are fewer than needed, reset seen set for this pool to recycle cleanly
    if (unseenCandidates.length < count) {
      candidatePool.forEach(q => this.seenQuestionTexts.delete(q.question));
      unseenCandidates = [...candidatePool];
    }

    // Shuffle unseen questions
    const shuffledPool = this.fisherYatesShuffle(unseenCandidates);
    const selected = shuffledPool.slice(0, count);

    // Process selected questions and dynamically shuffle their 4 alternatives
    return selected.map(item => {
      this.seenQuestionTexts.add(item.question);

      const originalCorrectAnswer = item.options[item.correct];
      const shuffledOptions = this.fisherYatesShuffle(item.options);
      const newCorrectIndex = shuffledOptions.indexOf(originalCorrectAnswer);

      return {
        category: item.category,
        question: item.question,
        options: shuffledOptions,
        correct: newCorrectIndex,
        hint: item.hint,
        difficulty: item.difficulty
      };
    });
  }
}

window.questionManager = new QuestionManager();

// Global accessor
function getRandomQuestions(category = null, count = 5) {
  return window.questionManager.getQuestions(category, count);
}
