export interface Anime {
  id: number;
  title: string;
  titleEn: string;
  titleJp: string;
  slug: string;
  image: string;
  synopsis: string;
  score: number;
  episodes: number;
  year: number;
  type: string;
  status: 'Finalizado' | 'Em Exibição';
  genres: string[];
  studio: string;
  trailer?: string; // YouTube video ID
}

export const ANIME_DB: Anime[] = [
  {
    id: 1, title: 'Shingeki no Kyojin', titleEn: 'Attack on Titan', titleJp: '進撃の巨人',
    slug: 'shingeki-no-kyojin',
    image: 'https://cdn.myanimelist.net/images/anime/10/47347.jpg',
    synopsis: 'Séculos atrás, a humanidade foi massacrada até quase a extinção por seres humanóides monstruosos chamados Titãs, forçando os sobreviventes a se esconderem atrás de enormes muralhas concêntricas.',
    score: 8.53, episodes: 25, year: 2013, type: 'TV', status: 'Finalizado',
    genres: ['Ação', 'Drama', 'Fantasia'], studio: 'Wit Studio', trailer: 'LHtdKWJdif4'
  },
  {
    id: 2, title: 'Death Note', titleEn: 'Death Note', titleJp: 'デスノート',
    slug: 'death-note',
    image: 'https://cdn.myanimelist.net/images/anime/9/9453.jpg',
    synopsis: 'Light Yagami é um gênio que encontra o "Death Note", um caderno com o poder de matar qualquer pessoa cujo nome seja escrito nele.',
    score: 8.62, episodes: 37, year: 2006, type: 'TV', status: 'Finalizado',
    genres: ['Suspense', 'Sobrenatural', 'Mistério'], studio: 'Madhouse', trailer: 'NlJZ-YgAt-c'
  },
  {
    id: 3, title: 'Fullmetal Alchemist: Brotherhood', titleEn: 'Fullmetal Alchemist: Brotherhood', titleJp: '鋼の錬金術師',
    slug: 'fullmetal-alchemist-brotherhood',
    image: 'https://cdn.myanimelist.net/images/anime/1223/96541.jpg',
    synopsis: 'Os irmãos Edward e Alphonse Elric buscam a Pedra Filosofal para restaurar seus corpos após uma tentativa fracassada de trazer sua mãe de volta à vida.',
    score: 9.09, episodes: 64, year: 2009, type: 'TV', status: 'Finalizado',
    genres: ['Ação', 'Aventura', 'Drama', 'Fantasia'], studio: 'Bones', trailer: '--IcmZkvL0Q'
  },
  {
    id: 4, title: 'Steins;Gate', titleEn: 'Steins;Gate', titleJp: 'シュタインズ・ゲート',
    slug: 'steinsgate',
    image: 'https://cdn.myanimelist.net/images/anime/5/73199.jpg',
    synopsis: 'Okabe Rintarou descobre acidentalmente uma forma de enviar mensagens para o passado, desencadeando uma cadeia de eventos que ameaça o mundo.',
    score: 9.07, episodes: 24, year: 2011, type: 'TV', status: 'Finalizado',
    genres: ['Ficção Científica', 'Suspense', 'Drama'], studio: 'White Fox', trailer: '27OZc-ku6is'
  },
  {
    id: 5, title: 'Hunter x Hunter (2011)', titleEn: 'Hunter x Hunter', titleJp: 'ハンター×ハンター',
    slug: 'hunter-x-hunter-2011',
    image: 'https://cdn.myanimelist.net/images/anime/1337/99013.jpg',
    synopsis: 'Gon Freecss descobre que seu pai é um lendário Hunter. Decidido a seguir os passos dele, Gon parte em uma jornada para se tornar um Hunter.',
    score: 9.04, episodes: 148, year: 2011, type: 'TV', status: 'Finalizado',
    genres: ['Ação', 'Aventura', 'Fantasia'], studio: 'Madhouse', trailer: 'D9iTQRB4XRk'
  },
  {
    id: 6, title: 'One Piece', titleEn: 'One Piece', titleJp: 'ワンピース',
    slug: 'one-piece',
    image: 'https://cdn.myanimelist.net/images/anime/1244/138851.jpg',
    synopsis: 'Monkey D. Luffy parte em uma aventura épica para encontrar o One Piece e se tornar o Rei dos Piratas.',
    score: 8.71, episodes: 1100, year: 1999, type: 'TV', status: 'Em Exibição',
    genres: ['Ação', 'Aventura', 'Comédia', 'Fantasia'], studio: 'Toei Animation', trailer: 'MCb13lbVGE0'
  },
  {
    id: 7, title: 'Naruto Shippuuden', titleEn: 'Naruto Shippuden', titleJp: 'ナルト 疾風伝',
    slug: 'naruto-shippuuden',
    image: 'https://cdn.myanimelist.net/images/anime/1565/111305.jpg',
    synopsis: 'Naruto retorna após dois anos de treinamento. Mais forte, ele continua sua busca por Sasuke e enfrenta a ameaça da Akatsuki.',
    score: 8.25, episodes: 500, year: 2007, type: 'TV', status: 'Finalizado',
    genres: ['Ação', 'Aventura', 'Drama'], studio: 'Pierrot', trailer: '1dy2zPPrKj0'
  },
  {
    id: 8, title: 'Demon Slayer', titleEn: 'Demon Slayer', titleJp: '鬼滅の刃',
    slug: 'kimetsu-no-yaiba',
    image: 'https://cdn.myanimelist.net/images/anime/1286/99889.jpg',
    synopsis: 'Tanjiro Kamado parte em uma jornada para encontrar a cura para sua irmã Nezuko, transformada em demônio.',
    score: 8.45, episodes: 26, year: 2019, type: 'TV', status: 'Finalizado',
    genres: ['Ação', 'Fantasia', 'Sobrenatural'], studio: 'ufotable', trailer: 'VQGCKyvRw'
  },
  {
    id: 9, title: 'Jujutsu Kaisen', titleEn: 'Jujutsu Kaisen', titleJp: '呪術廻戦',
    slug: 'jujutsu-kaisen',
    image: 'https://cdn.myanimelist.net/images/anime/1171/109222.jpg',
    synopsis: 'Yuji Itadori se envolve no mundo dos feiticeiros ao engolir um dedo amaldiçoado de Ryomen Sukuna.',
    score: 8.57, episodes: 24, year: 2020, type: 'TV', status: 'Finalizado',
    genres: ['Ação', 'Fantasia', 'Sobrenatural'], studio: 'MAPPA', trailer: '4A_X-Dvl0ws'
  },
  {
    id: 10, title: 'One Punch Man', titleEn: 'One Punch Man', titleJp: 'ワンパンマン',
    slug: 'one-punch-man',
    image: 'https://cdn.myanimelist.net/images/anime/12/76049.jpg',
    synopsis: 'Saitama pode derrotar qualquer inimigo com apenas um soco. Entediado com a falta de desafios, ele busca um oponente digno.',
    score: 8.50, episodes: 12, year: 2015, type: 'TV', status: 'Finalizado',
    genres: ['Ação', 'Comédia', 'Sobrenatural'], studio: 'Madhouse', trailer: 'ExUMmNYg2EY'
  },
  {
    id: 11, title: 'Sword Art Online', titleEn: 'Sword Art Online', titleJp: 'ソードアート・オンライン',
    slug: 'sword-art-online',
    image: 'https://cdn.myanimelist.net/images/anime/11/39717.jpg',
    synopsis: 'Kirito é preso em um MMORPG de realidade virtual. Para escapar, precisa chegar ao 100º andar e derrotar o chefe final.',
    score: 7.20, episodes: 25, year: 2012, type: 'TV', status: 'Finalizado',
    genres: ['Ação', 'Aventura', 'Fantasia', 'Romance'], studio: 'A-1 Pictures', trailer: '6ohYYtxfDCg'
  },
  {
    id: 12, title: 'Tokyo Ghoul', titleEn: 'Tokyo Ghoul', titleJp: '東京喰種',
    slug: 'tokyo-ghoul',
    image: 'https://cdn.myanimelist.net/images/anime/5/64449.jpg',
    synopsis: 'Ken Kaneki se torna meio-ghoul e precisa navegar entre o mundo humano e o mundo dos ghouls.',
    score: 7.79, episodes: 12, year: 2014, type: 'TV', status: 'Finalizado',
    genres: ['Ação', 'Drama', 'Sobrenatural', 'Terror'], studio: 'Pierrot', trailer: 'ETHpEMTuNfg'
  },
  {
    id: 13, title: 'Boku no Hero Academia', titleEn: 'My Hero Academia', titleJp: '僕のヒーローアカデミア',
    slug: 'boku-no-hero-academia',
    image: 'https://cdn.myanimelist.net/images/anime/10/78745.jpg',
    synopsis: 'Izuku Midoriya nasce sem superpoderes mas sonha em ser herói. Sua vida muda quando conhece All Might.',
    score: 7.88, episodes: 13, year: 2016, type: 'TV', status: 'Finalizado',
    genres: ['Ação', 'Comédia', 'Escola'], studio: 'Bones', trailer: 'D5fYOnwYkj4'
  },
  {
    id: 14, title: 'Spy x Family', titleEn: 'Spy x Family', titleJp: 'スパイファミリー',
    slug: 'spy-x-family',
    image: 'https://cdn.myanimelist.net/images/anime/1441/122795.jpg',
    synopsis: 'Um espião cria uma família falsa: adota uma telepata como filha e se casa com uma assassina.',
    score: 8.50, episodes: 12, year: 2022, type: 'TV', status: 'Finalizado',
    genres: ['Ação', 'Comédia', 'Slice of Life'], studio: 'Wit Studio', trailer: 'oBT9aKfviWs'
  },
  {
    id: 15, title: 'Chainsaw Man', titleEn: 'Chainsaw Man', titleJp: 'チェンソーマン',
    slug: 'chainsaw-man',
    image: 'https://cdn.myanimelist.net/images/anime/1806/126216.jpg',
    synopsis: 'Denji renasce como um híbrido humano-demônio após ser traído e morto. Agora ele caça demônios para a organização de segurança pública.',
    score: 8.25, episodes: 12, year: 2022, type: 'TV', status: 'Finalizado',
    genres: ['Ação', 'Fantasia', 'Sobrenatural'], studio: 'MAPPA', trailer: 'q15CRdE5Bv0'
  },
  {
    id: 16, title: 'Bleach', titleEn: 'Bleach', titleJp: 'ブリーチ',
    slug: 'bleach',
    image: 'https://cdn.myanimelist.net/images/anime/3/40451.jpg',
    synopsis: 'Ichigo Kurosaki obtém poderes de Shinigami e é forçado a proteger os vivos e guiar os mortos.',
    score: 7.92, episodes: 366, year: 2004, type: 'TV', status: 'Finalizado',
    genres: ['Ação', 'Aventura', 'Sobrenatural'], studio: 'Pierrot', trailer: 'grOsgOMGS78'
  },
  {
    id: 17, title: 'Naruto', titleEn: 'Naruto', titleJp: 'ナルト',
    slug: 'naruto',
    image: 'https://cdn.myanimelist.net/images/anime/13/17405.jpg',
    synopsis: 'Naruto Uzumaki é um ninja jovem que busca reconhecimento e sonha em se tornar o Hokage.',
    score: 7.98, episodes: 220, year: 2002, type: 'TV', status: 'Finalizado',
    genres: ['Ação', 'Aventura', 'Comédia'], studio: 'Pierrot', trailer: 'QczGoCmX-pI'
  },
  {
    id: 18, title: 'Dragon Ball Z', titleEn: 'Dragon Ball Z', titleJp: 'ドラゴンボールZ',
    slug: 'dragon-ball-z',
    image: 'https://cdn.myanimelist.net/images/anime/1607/117271.jpg',
    synopsis: 'Goku e seus amigos defendem a Terra contra vilões incluindo alienígenas, androids e criaturas mágicas.',
    score: 8.15, episodes: 291, year: 1989, type: 'TV', status: 'Finalizado',
    genres: ['Ação', 'Aventura', 'Comédia', 'Fantasia'], studio: 'Toei Animation', trailer: 'dFXnKzPbYGE'
  },
  {
    id: 19, title: 'Cowboy Bebop', titleEn: 'Cowboy Bebop', titleJp: 'カウボーイビバップ',
    slug: 'cowboy-bebop',
    image: 'https://cdn.myanimelist.net/images/anime/4/19644.jpg',
    synopsis: 'No ano 2071, a tripulação da nave Bebop viaja pelo sistema solar caçando recompensas.',
    score: 8.75, episodes: 26, year: 1998, type: 'TV', status: 'Finalizado',
    genres: ['Ação', 'Ficção Científica', 'Drama'], studio: 'Sunrise', trailer: 'qig4KOK2R2g'
  },
  {
    id: 20, title: 'Mob Psycho 100', titleEn: 'Mob Psycho 100', titleJp: 'モブサイコ100',
    slug: 'mob-psycho-100',
    image: 'https://cdn.myanimelist.net/images/anime/8/80356.jpg',
    synopsis: 'Shigeo "Mob" Kageyama tem poderes psíquicos imensos e tenta viver uma vida normal mantendo suas emoções sob controle.',
    score: 8.47, episodes: 12, year: 2016, type: 'TV', status: 'Finalizado',
    genres: ['Ação', 'Comédia', 'Sobrenatural'], studio: 'Bones', trailer: 'Bw-5Lka-7Lk'
  },
  {
    id: 21, title: 'Vinland Saga', titleEn: 'Vinland Saga', titleJp: 'ヴィンランド・サガ',
    slug: 'vinland-saga',
    image: 'https://cdn.myanimelist.net/images/anime/1500/103005.jpg',
    synopsis: 'Thorfinn se junta a mercenários vikings em busca de vingança após a morte de seu pai.',
    score: 8.72, episodes: 24, year: 2019, type: 'TV', status: 'Finalizado',
    genres: ['Ação', 'Aventura', 'Drama', 'Histórico'], studio: 'Wit Studio', trailer: '7U7BDn-gU18'
  },
  {
    id: 22, title: 'Kaguya-sama: Love is War', titleEn: 'Kaguya-sama: Love is War', titleJp: 'かぐや様は告らせたい',
    slug: 'kaguya-sama-wa-kokurasetai',
    image: 'https://cdn.myanimelist.net/images/anime/1295/106551.jpg',
    synopsis: 'Kaguya e Miyuki são gênios apaixonados, mas orgulhosos demais para confessar. Uma guerra psicológica hilária se inicia.',
    score: 8.41, episodes: 12, year: 2019, type: 'TV', status: 'Finalizado',
    genres: ['Comédia', 'Romance', 'Escola'], studio: 'A-1 Pictures', trailer: 'Ti2t4CEnqGc'
  },
  {
    id: 23, title: 'Bocchi the Rock!', titleEn: 'Bocchi the Rock!', titleJp: 'ぼっち・ざ・ろっく！',
    slug: 'bocchi-the-rock',
    image: 'https://cdn.myanimelist.net/images/anime/1448/127956.jpg',
    synopsis: 'Hitori Gotoh é uma guitarrista solitária que é convidada a se juntar ao Kessoku Band.',
    score: 8.74, episodes: 12, year: 2022, type: 'TV', status: 'Finalizado',
    genres: ['Comédia', 'Música', 'Slice of Life'], studio: 'CloverWorks', trailer: 'yZUkGggFdaE'
  },
  {
    id: 24, title: 'Oshi no Ko', titleEn: 'Oshi no Ko', titleJp: '推しの子',
    slug: 'oshi-no-ko',
    image: 'https://cdn.myanimelist.net/images/anime/1812/134736.jpg',
    synopsis: 'Um médico fã da idol Ai Hoshino renasce como seu filho gêmeo e descobre os segredos sombrios do mundo dos ídolos.',
    score: 8.40, episodes: 11, year: 2023, type: 'TV', status: 'Finalizado',
    genres: ['Drama', 'Sobrenatural', 'Suspense'], studio: 'Doga Kobo', trailer: 'M2IHKksSMXo'
  },
  {
    id: 25, title: 'Horimiya', titleEn: 'Horimiya', titleJp: 'ホリミヤ',
    slug: 'horimiya',
    image: 'https://cdn.myanimelist.net/images/anime/1695/111486.jpg',
    synopsis: 'Hori e Miyamura descobrem os lados ocultos um do outro e uma amizade especial surge.',
    score: 8.14, episodes: 13, year: 2021, type: 'TV', status: 'Finalizado',
    genres: ['Romance', 'Comédia', 'Slice of Life', 'Escola'], studio: 'CloverWorks', trailer: 'MJiH1VKiO1k'
  },
  {
    id: 26, title: 'Sousou no Frieren', titleEn: 'Frieren: Beyond Journey\'s End', titleJp: '葬送のフリーレン',
    slug: 'sousou-no-frieren',
    image: 'https://cdn.myanimelist.net/images/anime/1015/138006.jpg',
    synopsis: 'A elfa maga Frieren parte em uma nova jornada para entender as emoções humanas após a derrota do Rei Demônio.',
    score: 9.33, episodes: 28, year: 2023, type: 'TV', status: 'Finalizado',
    genres: ['Aventura', 'Drama', 'Fantasia'], studio: 'Madhouse', trailer: 'ZEkwCGQ3pSk'
  },
  {
    id: 27, title: 'Solo Leveling', titleEn: 'Solo Leveling', titleJp: '俺だけレベルアップな件',
    slug: 'solo-leveling',
    image: 'https://cdn.myanimelist.net/images/anime/1422/138259.jpg',
    synopsis: 'Sung Jinwoo, o caçador mais fraco, recebe um sistema misterioso que permite que ele suba de nível.',
    score: 8.21, episodes: 12, year: 2024, type: 'TV', status: 'Finalizado',
    genres: ['Ação', 'Aventura', 'Fantasia'], studio: 'A-1 Pictures', trailer: 'SHFprdsr2bM'
  },
  {
    id: 28, title: 'Dandadan', titleEn: 'Dandadan', titleJp: 'ダンダダン',
    slug: 'dandadan',
    image: 'https://cdn.myanimelist.net/images/anime/1259/143194.jpg',
    synopsis: 'Momo e Ken descobrem que aliens e fantasmas existem e se unem para enfrentar ameaças sobrenaturais.',
    score: 8.56, episodes: 12, year: 2024, type: 'TV', status: 'Finalizado',
    genres: ['Ação', 'Comédia', 'Sobrenatural'], studio: 'Science SARU', trailer: 'wZ_gEyhyl3g'
  },
  {
    id: 29, title: 'Neon Genesis Evangelion', titleEn: 'Neon Genesis Evangelion', titleJp: '新世紀エヴァンゲリオン',
    slug: 'neon-genesis-evangelion',
    image: 'https://cdn.myanimelist.net/images/anime/1314/108941.jpg',
    synopsis: 'Shinji Ikari é recrutado para pilotar um mecha Evangelion e lutar contra seres chamados Anjos.',
    score: 8.35, episodes: 26, year: 1995, type: 'TV', status: 'Finalizado',
    genres: ['Ação', 'Drama', 'Ficção Científica', 'Mecha'], studio: 'Gainax', trailer: 'Qe500eIK1oA'
  },
  {
    id: 30, title: 'Code Geass', titleEn: 'Code Geass', titleJp: 'コードギアス 反逆のルルーシュ',
    slug: 'code-geass',
    image: 'https://cdn.myanimelist.net/images/anime/5/50331.jpg',
    synopsis: 'Lelouch obtém o poder do Geass e lidera uma rebelião contra o Sacro Império Britânico.',
    score: 8.70, episodes: 25, year: 2006, type: 'TV', status: 'Finalizado',
    genres: ['Ação', 'Drama', 'Ficção Científica', 'Mecha'], studio: 'Sunrise', trailer: 'UKAwzPP1ROY'
  },
  {
    id: 31, title: 'Re:Zero', titleEn: 'Re:Zero', titleJp: 'Re:ゼロから始める異世界生活',
    slug: 're-zero-kara-hajimeru-isekai-seikatsu',
    image: 'https://cdn.myanimelist.net/images/anime/1522/128039.jpg',
    synopsis: 'Subaru Natsuki é transportado para um mundo de fantasia onde possui a habilidade de "Retornar pela Morte".',
    score: 8.08, episodes: 25, year: 2016, type: 'TV', status: 'Finalizado',
    genres: ['Drama', 'Fantasia', 'Suspense', 'Sobrenatural'], studio: 'White Fox', trailer: 'gLCVJfFgICA'
  },
  {
    id: 32, title: 'KonoSuba', titleEn: 'KonoSuba', titleJp: 'この素晴らしい世界に祝福を！',
    slug: 'kono-subarashii-sekai-ni-shukufuku-wo',
    image: 'https://cdn.myanimelist.net/images/anime/8/77831.jpg',
    synopsis: 'Kazuma renasce em um mundo de fantasia com uma deusa inútil e companheiras problemáticas.',
    score: 8.07, episodes: 10, year: 2016, type: 'TV', status: 'Finalizado',
    genres: ['Aventura', 'Comédia', 'Fantasia'], studio: 'Studio Deen', trailer: 'GWdiPI8aeJI'
  },
  {
    id: 33, title: 'Violet Evergarden', titleEn: 'Violet Evergarden', titleJp: 'ヴァイオレット・エヴァーガーデン',
    slug: 'violet-evergarden',
    image: 'https://cdn.myanimelist.net/images/anime/1795/95088.jpg',
    synopsis: 'Violet, uma ex-soldada, trabalha como escritora de cartas para entender o significado de "Eu te amo".',
    score: 8.65, episodes: 13, year: 2018, type: 'TV', status: 'Finalizado',
    genres: ['Drama', 'Fantasia', 'Slice of Life'], studio: 'Kyoto Animation', trailer: '0CJeDetA45Q'
  },
  {
    id: 34, title: 'Toradora!', titleEn: 'Toradora!', titleJp: 'とらドラ!',
    slug: 'toradora',
    image: 'https://cdn.myanimelist.net/images/anime/5/22894.jpg',
    synopsis: 'Ryuuji e Taiga formam uma aliança para ajudar um ao outro a conquistar seus respectivos crushes.',
    score: 8.07, episodes: 25, year: 2008, type: 'TV', status: 'Finalizado',
    genres: ['Comédia', 'Romance', 'Drama', 'Escola'], studio: 'J.C.Staff', trailer: 'Ya8ehr31ByE'
  },
  {
    id: 35, title: 'Haikyuu!!', titleEn: 'Haikyu!!', titleJp: 'ハイキュー!!',
    slug: 'haikyuu',
    image: 'https://cdn.myanimelist.net/images/anime/7/76014.jpg',
    synopsis: 'Hinata sonha em ser jogador de vôlei apesar da baixa estatura. No time de Karasuno, forma uma dupla com Kageyama.',
    score: 8.44, episodes: 25, year: 2014, type: 'TV', status: 'Finalizado',
    genres: ['Esportes', 'Comédia', 'Drama', 'Escola'], studio: 'Production I.G', trailer: 'JOGp2c7-cKc'
  },
  {
    id: 36, title: 'Made in Abyss', titleEn: 'Made in Abyss', titleJp: 'メイドインアビス',
    slug: 'made-in-abyss',
    image: 'https://cdn.myanimelist.net/images/anime/6/86733.jpg',
    synopsis: 'Riko e o robô Reg partem em uma descida perigosa pelo Abyss em busca da mãe de Riko.',
    score: 8.67, episodes: 13, year: 2017, type: 'TV', status: 'Finalizado',
    genres: ['Aventura', 'Drama', 'Fantasia', 'Mistério'], studio: 'Kinema Citrus', trailer: 'MuboGrmPDIg'
  },
  {
    id: 37, title: 'Mushoku Tensei', titleEn: 'Mushoku Tensei', titleJp: '無職転生',
    slug: 'mushoku-tensei',
    image: 'https://cdn.myanimelist.net/images/anime/1530/117776.jpg',
    synopsis: 'Um homem de 34 anos renasce em um mundo de fantasia como Rudeus Greyrat e decide viver ao máximo.',
    score: 8.20, episodes: 11, year: 2021, type: 'TV', status: 'Finalizado',
    genres: ['Aventura', 'Drama', 'Fantasia'], studio: 'Studio Bind', trailer: 'Qx01bnCBsss'
  },
  {
    id: 38, title: 'Gintama', titleEn: 'Gintama', titleJp: '銀魂',
    slug: 'gintama',
    image: 'https://cdn.myanimelist.net/images/anime/10/73274.jpg',
    synopsis: 'Em um Japão feudal dominado por aliens, o samurai Gintoki trabalha como faz-tudo com seus amigos.',
    score: 8.93, episodes: 201, year: 2006, type: 'TV', status: 'Finalizado',
    genres: ['Ação', 'Comédia', 'Drama', 'Ficção Científica'], studio: 'Sunrise', trailer: 'YO6Ug1sArVE'
  },
  {
    id: 39, title: 'Koe no Katachi', titleEn: 'A Silent Voice', titleJp: '聲の形',
    slug: 'koe-no-katachi',
    image: 'https://cdn.myanimelist.net/images/anime/1122/96435.jpg',
    synopsis: 'Shouya busca redenção ao reencontrar Shouko, uma garota surda que ele intimidou. Uma história sobre perdão.',
    score: 8.94, episodes: 1, year: 2016, type: 'Filme', status: 'Finalizado',
    genres: ['Drama', 'Romance', 'Slice of Life'], studio: 'Kyoto Animation', trailer: 'nfK6UgLra7g'
  },
  {
    id: 40, title: 'Kimi no Na wa.', titleEn: 'Your Name', titleJp: '君の名は。',
    slug: 'kimi-no-na-wa',
    image: 'https://cdn.myanimelist.net/images/anime/5/87048.jpg',
    synopsis: 'Taki e Mitsuha começam misteriosamente a trocar de corpos. Um laço profundo se forma entre eles.',
    score: 8.83, episodes: 1, year: 2016, type: 'Filme', status: 'Finalizado',
    genres: ['Drama', 'Romance', 'Sobrenatural'], studio: 'CoMix Wave Films', trailer: 'k4xGqY5IDBE'
  },
  {
    id: 41, title: 'Black Clover', titleEn: 'Black Clover', titleJp: 'ブラッククローバー',
    slug: 'black-clover',
    image: 'https://cdn.myanimelist.net/images/anime/2/88336.jpg',
    synopsis: 'Asta nasce sem poderes mágicos mas sonha em ser o Rei Mago. Com um grimório anti-magia, ele embarca nessa jornada.',
    score: 7.12, episodes: 170, year: 2017, type: 'TV', status: 'Finalizado',
    genres: ['Ação', 'Comédia', 'Fantasia'], studio: 'Pierrot', trailer: 'MH4pWlX4LqI'
  },
  {
    id: 42, title: 'Noragami', titleEn: 'Noragami', titleJp: 'ノラガミ',
    slug: 'noragami',
    image: 'https://cdn.myanimelist.net/images/anime/9/67197.jpg',
    synopsis: 'Yato é um deus menor que faz trabalhos por 5 ienes. Quando Hiyori se torna meio-fantasma, aventuras sobrenaturais começam.',
    score: 7.98, episodes: 12, year: 2014, type: 'TV', status: 'Finalizado',
    genres: ['Ação', 'Aventura', 'Comédia', 'Sobrenatural'], studio: 'Bones', trailer: 'g-1BiEUmqHQ'
  },
  {
    id: 43, title: 'Kaiju No. 8', titleEn: 'Kaiju No. 8', titleJp: '怪獣8号',
    slug: 'kaijuu-8-gou',
    image: 'https://cdn.myanimelist.net/images/anime/1024/142838.jpg',
    synopsis: 'Kafka se transforma em um kaiju e ganha poderes imensos mas precisa esconder sua identidade.',
    score: 7.86, episodes: 12, year: 2024, type: 'TV', status: 'Finalizado',
    genres: ['Ação', 'Ficção Científica'], studio: 'Production I.G', trailer: 'O_udV0xbWRU'
  },
  {
    id: 44, title: 'Berserk', titleEn: 'Berserk', titleJp: 'ベルセルク',
    slug: 'berserk',
    image: 'https://cdn.myanimelist.net/images/anime/1384/119889.jpg',
    synopsis: 'Guts é um mercenário em busca de vingança contra Griffith, que sacrificou seus camaradas.',
    score: 8.58, episodes: 25, year: 1997, type: 'TV', status: 'Finalizado',
    genres: ['Ação', 'Aventura', 'Drama', 'Terror'], studio: 'OLM', trailer: 'LxfdzPaMGys'
  },
  {
    id: 45, title: 'Parasyte', titleEn: 'Parasyte: The Maxim', titleJp: '寄生獣',
    slug: 'kiseijuu-sei-no-kakuritsu',
    image: 'https://cdn.myanimelist.net/images/anime/3/73178.jpg',
    synopsis: 'Shinichi é parcialmente infectado por um parasita alienígena que toma conta de sua mão direita.',
    score: 8.26, episodes: 24, year: 2014, type: 'TV', status: 'Finalizado',
    genres: ['Ação', 'Drama', 'Terror', 'Ficção Científica'], studio: 'Madhouse', trailer: '5fenYEqLr5A'
  },
  {
    id: 46, title: 'Dororo', titleEn: 'Dororo', titleJp: 'どろろ',
    slug: 'dororo',
    image: 'https://cdn.myanimelist.net/images/anime/1879/100467.jpg',
    synopsis: 'Hyakkimaru nasce sem membros, pele ou olhos e caça demônios para recuperar seu corpo.',
    score: 8.19, episodes: 24, year: 2019, type: 'TV', status: 'Finalizado',
    genres: ['Ação', 'Aventura', 'Drama', 'Histórico'], studio: 'MAPPA', trailer: 'FgQR2O8PGf4'
  },
  {
    id: 47, title: 'Clannad: After Story', titleEn: 'Clannad: After Story', titleJp: 'クラナド',
    slug: 'clannad-after-story',
    image: 'https://cdn.myanimelist.net/images/anime/1299/110774.jpg',
    synopsis: 'A continuação acompanha Tomoya e Nagisa explorando os desafios da vida adulta com narrativa emocional.',
    score: 8.93, episodes: 24, year: 2008, type: 'TV', status: 'Finalizado',
    genres: ['Drama', 'Romance', 'Sobrenatural', 'Slice of Life'], studio: 'Kyoto Animation', trailer: '3HNJlt9JNK4'
  },
  {
    id: 48, title: 'Tensei shitara Slime Datta Ken', titleEn: 'That Time I Got Reincarnated as a Slime', titleJp: '転スラ',
    slug: 'tensei-shitara-slime-datta-ken',
    image: 'https://cdn.myanimelist.net/images/anime/1694/93337.jpg',
    synopsis: 'Satoru renasce como um slime com habilidades únicas e constrói uma nação de monstros.',
    score: 8.07, episodes: 24, year: 2018, type: 'TV', status: 'Finalizado',
    genres: ['Ação', 'Aventura', 'Comédia', 'Fantasia'], studio: '8bit', trailer: 'BINJl-MrLno'
  },
];

export const ALL_GENRES = [...new Set(ANIME_DB.flatMap(a => a.genres))].sort();

export function searchAnimeLocal(query: string): Anime[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return ANIME_DB.filter(a =>
    a.title.toLowerCase().includes(q) ||
    a.titleEn.toLowerCase().includes(q) ||
    a.titleJp.includes(q) ||
    a.slug.includes(q) ||
    a.genres.some(g => g.toLowerCase().includes(q)) ||
    a.studio.toLowerCase().includes(q)
  );
}

export function getAnimesByGenre(genre: string): Anime[] {
  return ANIME_DB.filter(a => a.genres.includes(genre));
}

export function getTopAnimes(): Anime[] {
  return [...ANIME_DB].sort((a, b) => b.score - a.score);
}

export function getRecentAnimes(): Anime[] {
  return [...ANIME_DB].sort((a, b) => b.year - a.year);
}

export function getRandomAnime(): Anime {
  return ANIME_DB[Math.floor(Math.random() * ANIME_DB.length)];
}
