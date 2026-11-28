import { gameCoverSources } from './game-covers.js';

const playstation = 'https://www.playstation.com/en-us/games/';
const seriesSource = 'https://www.playstation.com/en-us/explore-marvels-spider-man/';
const classicsSource = 'https://www.sec.gov/Archives/edgar/data/718877/000110465904022041/a04-8701_110q.htm';
const pcAnnounce = 'https://blog.playstation.com/2022/06/02/marvels-spider-man-series-is-coming-to-pc';
const activision = 'https://investor.activision.com/';
const press = `${activision}news-releases/news-release-details/`;
const first3dSource = 'https://www.sec.gov/Archives/edgar/data/718877/000091205702025821/a2083006z10-k.htm';
const first3dPorts = 'https://gov.texas.gov/uploads/files/film/Gameography_Updated_2022.pdf';
const amazingSource = `${activision}node/20271`;
const maximumCollection = 'https://www.gamespress.com/en-US/Get-Set-for-a-Super-Hero-Sized-Collection-of-Awesome';

function releasesFor(date, url, groups, region) {
  return groups.flatMap(([edition, platforms]) => platforms.map((platform) => ({ platform, date, edition, url, region })));
}

const northAmerica = 'Kuzey Amerika';

export const games = [
  {
    slug: 'marvel-maximum-collection-2026', title: 'MARVEL MaXimum Collection', developer: 'Limited Run Games (derleme)', publisher: 'Limited Run Games',
    universe: 'Marvel klasik oyun derlemesi', genre: 'Retro oyun koleksiyonu', color: '#f5bf59',
    summary: 'Marvel’ın 1990’lardaki arcade ve konsol oyunları tek koleksiyonda. Spider-Man ve Venom’un Maximum Carnage ve Separation Anxiety maceraları ile Arcade’s Revenge’in farklı sürümleri yeniden oynanabiliyor.',
    releases: releasesFor('2026-03-27', maximumCollection, [['Dijital derleme', ['PS5', 'Xbox Series X|S', 'Nintendo Switch', 'PC']]]),
    related: ['spider-man-maximum-carnage-1994', 'venom-spider-man-separation-anxiety-1995'],
  },
  {
    slug: 'marvels-spider-man-2-2023', title: 'Marvel’s Spider-Man 2', developer: 'Insomniac Games', publisher: 'Sony Interactive Entertainment',
    universe: 'Insomniac evreni', genre: 'Açık dünya · Aksiyon-macera', color: '#e9485d',
    summary: 'Peter Parker ve Miles Morales, Marvel’ın New York’unda mahallelerine karşı sorumluluklarını kişisel hayatlarıyla dengelemeye çalışır. Şehirdeki yeni tehditler iki kahramanı yeniden bir araya getirir.',
    releases: [
      { platform: 'PS5', date: '2023-10-20', edition: 'Konsol', url: `${playstation}marvels-spider-man-2/` },
      { platform: 'PC', date: '2025-01-30', edition: 'Nixxes Software portu', url: 'https://store.steampowered.com/app/2651280/Marvels_SpiderMan/' },
    ], related: ['marvels-spider-man-miles-morales', 'marvels-spider-man-2018'],
  },
  {
    slug: 'marvels-spider-man-miles-morales', title: 'Marvel’s Spider-Man: Miles Morales', developer: 'Insomniac Games', publisher: 'Sony Interactive Entertainment',
    universe: 'Insomniac evreni', genre: 'Açık dünya · Aksiyon-macera', color: '#b58aff',
    summary: 'Miles, Harlem’e taşındıktan sonra Spider-Man olarak kendi ritmini bulmaya çalışır. Mahallesi bir teknoloji şirketiyle yeraltı örgütünün çekişmesinin ortasında kalınca yeni güçlerini kullanır.',
    releases: [
      { platform: 'PS4', date: '2020-11-12', edition: 'Konsol', url: seriesSource },
      { platform: 'PS5', date: '2020-11-12', edition: 'Konsol', url: seriesSource },
      { platform: 'PC', date: '2022-11-18', edition: 'Nixxes Software portu', url: 'https://blog.playstation.com/?p=372225' },
    ], related: ['marvels-spider-man-2-2023', 'marvels-spider-man-2018'],
  },
  {
    slug: 'marvels-spider-man-remastered', title: 'Marvel’s Spider-Man Remastered', developer: 'Insomniac Games', publisher: 'Sony Interactive Entertainment',
    universe: 'Insomniac evreni', genre: 'Açık dünya · Aksiyon-macera', color: '#72d9ff',
    summary: 'Deneyimli Peter Parker, New York’u korurken işi ve arkadaşlıkları için zaman ayırmaya çalışır. İlk oyunun güncellenmiş sürümü aynı hikâyeyi ve şehirde serbest dolaşımı yeni platformlara taşır.',
    releases: [
      { platform: 'PS5', date: '2020-11-12', edition: 'Yenilenmiş sürüm', url: seriesSource },
      { platform: 'PC', date: '2022-08-12', edition: 'Nixxes Software portu', url: pcAnnounce },
    ], related: ['marvels-spider-man-2018', 'marvels-spider-man-miles-morales'],
  },
  {
    slug: 'marvels-spider-man-2018', title: 'Marvel’s Spider-Man', developer: 'Insomniac Games', publisher: 'Sony Interactive Entertainment',
    universe: 'Insomniac evreni', genre: 'Açık dünya · Aksiyon-macera', color: '#e95165',
    summary: 'Peter yıllardır Spider-Man olarak görev yapmaktadır. Şehirdeki suç dengesi değişmeye başlayınca bilim çalışmaları, New York’luların ihtiyaçları ve maskeli hayatı aynı anda dikkatini ister.',
    releases: [{ platform: 'PS4', date: '2018-09-07', edition: 'İlk sürüm', url: seriesSource }],
    related: ['marvels-spider-man-remastered', 'marvels-spider-man-miles-morales'],
  },
  {
    slug: 'the-amazing-spider-man-2-2014', title: 'The Amazing Spider-Man 2', developer: 'Beenox', publisher: 'Activision',
    universe: 'The Amazing Spider-Man uyarlaması', genre: 'Açık dünya · Aksiyon-macera', color: '#e86165',
    summary: 'Peter Parker, Manhattan’daki şiddet olaylarının arkasındaki bağlantıyı araştırır. Açık şehirde ağ atarak suçlara müdahale eder ve soruşturmayı ilerletmek için Peter kimliğiyle de bilgi toplar.',
    releases: releasesFor('2014-04-29', `${press}activision-publishing-inc-unleashes-amazing-spider-man-2tm-video`, [
      ['Beenox sürümü', ['PS4', 'PlayStation 3', 'Xbox One', 'Xbox 360', 'Wii U', 'PC']],
      ['High Voltage Software sürümü', ['Nintendo 3DS']],
    ], northAmerica),
    movies: [102382], related: ['the-amazing-spider-man-2012'],
  },
  {
    slug: 'the-amazing-spider-man-2012', title: 'The Amazing Spider-Man', developer: 'Beenox', publisher: 'Activision',
    universe: 'The Amazing Spider-Man uyarlaması', genre: 'Açık dünya · Aksiyon-macera', color: '#72b9e9',
    summary: 'İlk filmin ardından Oscorp deneylerinden kaynaklanan bir tehlike, Peter’ı yeniden Manhattan’a çıkarır. Şehirde serbestçe dolaşabilir veya ana hikâyeye ve yan görevlere geçebilir.',
    releases: [
      ...releasesFor('2012-06-26', amazingSource, [
        ['Beenox sürümü', ['PlayStation 3', 'Xbox 360', 'Wii', 'Nintendo 3DS']],
        ['Other Ocean el konsolu uyarlaması', ['Nintendo DS']],
      ], northAmerica),
      ...releasesFor('2012', `${press}amazing-spider-mantm-video-game-web-slings-across-digital`, [['Dijital PC sürümü', ['PC']]]),
      ...releasesFor('2013', 'https://www.nintendo.com/en-gb/Games/Wii-U-games/The-Amazing-Spider-Man-Ultimate-Edition-949380.html', [['Ultimate Edition', ['Wii U']]]),
      ...releasesFor('2013-11-19', 'https://blog.playstation.com/?p=117657', [['El konsolu uyarlaması', ['PS Vita']]], northAmerica),
    ],
    movies: [1930], related: ['the-amazing-spider-man-2-2014'],
  },
  {
    slug: 'spider-man-edge-of-time-2011', title: 'Spider-Man: Edge of Time', developer: 'Beenox', publisher: 'Activision',
    universe: 'Marvel çoklu evreni', genre: 'Aksiyon-macera', color: '#82b4ff',
    summary: 'Gelecekteki bir müdahale Peter Parker’ın zaman çizgisini değiştirir. Peter ve 2099’un Spider-Man’i Miguel O’Hara, kendi dönemlerinde yaptıkları hamlelerin öteki dönemi nasıl etkilediğini keşfeder.',
    releases: releasesFor('2011-10-04', `${press}if-your-spidey-senses-are-tingling-then-its-time-you-save`, [
      ['Beenox sürümü', ['PlayStation 3', 'Xbox 360', 'Wii', 'Nintendo 3DS']],
      ['Other Ocean el konsolu uyarlaması', ['Nintendo DS']],
    ], northAmerica),
    related: ['spider-man-shattered-dimensions-2010'],
  },
  {
    slug: 'spider-man-shattered-dimensions-2010', title: 'Spider-Man: Shattered Dimensions', developer: 'Beenox', publisher: 'Activision',
    universe: 'Marvel çoklu evreni', genre: 'Bölüm tabanlı aksiyon-macera', color: '#b7a0ff',
    summary: 'Bir tablet kırılınca parçaları dört evrene dağılır. Amazing, Noir, 2099 ve Ultimate Spider-Man kendi dünyalarında parçaları arar. Her kahramanın oynanışı farklı bir tarza dayanır.',
    releases: [
      ...releasesFor('2010-09-07', `${press}spider-man153-shattered-dimensions-swings-north-american-retail`, [
        ['Konsol sürümü', ['PlayStation 3', 'Xbox 360', 'Wii']],
        ['Griptonite el konsolu uyarlaması', ['Nintendo DS']],
      ], northAmerica),
      ...releasesFor('2010', 'https://media.gdcvault.com/GD_Mag_Archives/GDM_November_2010.pdf', [['Beenox PC sürümü', ['PC']]]),
    ],
    related: ['spider-man-edge-of-time-2011', 'ultimate-spider-man-2005'],
  },
  {
    slug: 'spider-man-web-of-shadows-2008', title: 'Spider-Man: Web of Shadows', developer: 'Shaba Games ve Treyarch', publisher: 'Activision',
    universe: 'Marvel çizgi romanlarından uyarlama', genre: 'Açık dünya · Aksiyon-macera', color: '#9991d5',
    summary: 'Bir simbiyot istilası New York’u tehdit eder. Peter şehirde destek ararken kırmızı kostümü ile siyah simbiyot kostümünün farklı yeteneklerini kullanır. Oyuncunun seçimleri bazı işbirliklerini ve görevlerin gidişini etkiler.',
    releases: releasesFor('2008-10-21', `${activision}node/17811`, [
      ['Açık dünya sürümü', ['PlayStation 3', 'Xbox 360', 'Wii', 'PC']],
      ['Bölüm tabanlı Amazing Allies Edition', ['PlayStation 2', 'PSP']],
      ['El konsolu uyarlaması', ['Nintendo DS']],
    ], northAmerica),
    related: ['spider-man-3-2007', 'ultimate-spider-man-2005'],
  },
  {
    slug: 'spider-man-friend-or-foe-2007', title: 'Spider-Man: Friend or Foe', developer: 'Next Level Games (konsol sürümü)', publisher: 'Activision',
    universe: 'Raimi filmlerinden ve çizgi romanlardan esinlenen uyarlama', genre: 'Dövüş · Aksiyon-macera', color: '#e2a66e',
    summary: 'Spider-Man, farklı ülkelerde ortaya çıkan bir tehdidin izini sürerken eski rakiplerinden bazılarıyla takım kurar. Bölümler tek başına veya desteklenen sürümlerde bir arkadaşla oynanabilir.',
    releases: releasesFor('2007', `${press}activision-rocks-holiday-season-stellar-game-line-gamers-all`, [
      ['Next Level Games konsol sürümü', ['PlayStation 2', 'Xbox 360', 'Wii']],
      ['PC sürümü', ['PC']],
      ['El konsolu uyarlaması', ['PSP', 'Nintendo DS']],
    ]),
    related: ['spider-man-3-2007'],
  },
  {
    slug: 'spider-man-3-2007', title: 'Spider-Man 3', developer: 'Treyarch (PS3 ve Xbox 360)', publisher: 'Activision',
    universe: 'Raimi film uyarlaması', genre: 'Açık dünya · Aksiyon-macera', color: '#de5967',
    summary: 'Peter Parker New York’ta filmden gelen olaylarla ve oyuna özgü görevlerle karşılaşır. Siyah kostüm, şehirde dolaşırken ve dövüşürken farklı yetenekler açar.',
    releases: [
      ...releasesFor('2007-05-04', `${activision}node/17101`, [
        ['Treyarch konsol sürümü', ['PlayStation 3', 'Xbox 360']],
        ['Konsol uyarlaması', ['PlayStation 2', 'Wii']],
        ['PC sürümü', ['PC']],
        ['El konsolu uyarlaması', ['Nintendo DS', 'Game Boy Advance']],
      ], northAmerica),
      ...releasesFor('2007', `${press}activision-rocks-holiday-season-stellar-game-line-gamers-all`, [['El konsolu uyarlaması', ['PSP']]]),
    ],
    movies: [559], related: ['spider-man-2-2004', 'spider-man-web-of-shadows-2008'],
  },
  {
    slug: 'spider-man-battle-for-new-york-2006', title: 'Spider-Man: Battle for New York', developer: 'Torus Games', publisher: 'Activision',
    universe: 'Ultimate Marvel', genre: 'Aksiyon · Platform', color: '#92bb66',
    summary: 'Peter Parker ve Green Goblin, New York’taki çatışmanın iki tarafında oynanabilir. Peter ağ ve çeviklik kullanırken Goblin’in bölümleri güç odaklı ilerler.',
    releases: releasesFor('2006', 'https://www.activision.com/cdn/activisionblizzard/investors/annual-reports/ATVI07AR.pdf', [['El konsolu sürümü', ['Nintendo DS', 'Game Boy Advance']]]),
    related: ['ultimate-spider-man-2005'],
  },
  {
    slug: 'ultimate-spider-man-2005', title: 'Ultimate Spider-Man', developer: 'Treyarch (ev konsolları)', publisher: 'Activision',
    universe: 'Ultimate Marvel', genre: 'Açık dünya · Aksiyon-macera', color: '#a0a9ff',
    summary: 'Ultimate çizgi romanlarına dayanan hikâyede Peter Parker ve Eddie Brock oynanabilir. New York sokakları çizgi roman panellerini andıran geçişlerle birbirine bağlanır.',
    releases: releasesFor('2005-09-22', `${press}marvel-and-activision-announce-ultimate-spider-man-webbing`, [
      ['Treyarch konsol sürümü', ['PlayStation 2', 'Xbox', 'GameCube']],
      ['Beenox PC uyarlaması', ['PC']],
      ['Vicarious Visions el konsolu uyarlaması', ['Nintendo DS', 'Game Boy Advance']],
    ], northAmerica),
    related: ['spider-man-battle-for-new-york-2006', 'spider-man-shattered-dimensions-2010'],
  },
  {
    slug: 'spider-man-2-2004', title: 'Spider-Man 2', developer: 'Treyarch', publisher: 'Activision',
    universe: 'Raimi film uyarlaması', genre: 'Açık dünya · Aksiyon-macera', color: '#ffad74',
    summary: 'Oyuncu Peter Parker olarak Manhattan sokaklarında dolaşır, New York’lulara yardım eder ve Doctor Octopus tehdidiyle karşılaşır. Treyarch’ın ev konsolu sürümü ağla serbest dolaşıma odaklanır.',
    releases: releasesFor('2004', classicsSource, [
      ['Treyarch konsol sürümü', ['PlayStation 2', 'Xbox', 'GameCube']],
      ['Farklı görev yapısına sahip PC uyarlaması', ['PC']],
      ['El konsolu uyarlaması', ['Game Boy Advance']],
    ]),
    movies: [558], related: ['spider-man-the-movie-2002', 'spider-man-3-2007'],
  },
  {
    slug: 'spider-man-the-movie-2002', title: 'Spider-Man', developer: 'Treyarch (ev konsolları)', publisher: 'Activision',
    universe: 'Raimi film uyarlaması', genre: 'Bölüm tabanlı aksiyon-macera', color: '#d88370',
    summary: 'İlk Raimi filminin uyarlamasında Peter Parker yeni güçlerini kullanmayı öğrenir ve Green Goblin’in karşısına çıkar. Oyunda filmdeki sahnelerle birlikte Spider-Man’in çizgi roman düşmanlarına ayrılmış özgün görevler bulunur.',
    releases: releasesFor('2002-04-16', `${activision}static-files/b2191dcd-2b3d-47e0-a249-7225b37a6e11`, [
      ['Treyarch konsol sürümü', ['PlayStation 2', 'Xbox', 'GameCube']],
      ['PC sürümü', ['PC']],
      ['El konsolu uyarlaması', ['Game Boy Advance']],
    ], northAmerica),
    movies: [557], related: ['spider-man-2-2004', 'spider-man-3-2007'],
  },
  {
    slug: 'spider-man-2-enter-electro-2001', title: 'Spider-Man 2: Enter Electro', developer: 'Vicarious Visions', publisher: 'Activision',
    universe: 'Activision’ın çizgi roman uyarlaması', genre: 'Bölüm tabanlı aksiyon-macera', color: '#7ed2f4',
    summary: 'Electro, gücünü artıracak bir aygıtın peşine düşer. Spider-Man çatılarda ve depolarda iz sürerek Electro’nun planını durdurmaya çalışır.',
    releases: releasesFor('2001', `${activision}static-files/d3c14a3a-ff0c-4ea0-b4f9-bd139dcddd40`, [['Konsol sürümü', ['PlayStation']]]),
    related: ['spider-man-2000'],
  },
  {
    slug: 'spider-man-2000', title: 'Spider-Man', developer: 'Neversoft (PlayStation)', publisher: 'Activision',
    universe: 'Activision’ın çizgi roman uyarlaması', genre: '3D aksiyon-macera', color: '#dc6b7b',
    summary: 'Spider-Man kılığına giren biri bir bilim gösterisinde hırsızlık yapınca Peter suçlanır. Ağlarıyla çatıların arasından geçip kendi adını temize çıkaracak ipuçlarını arar.',
    releases: [
      ...releasesFor('2000', first3dSource, [['İlk konsol sürümü', ['PlayStation']], ['Konsol uyarlaması', ['Nintendo 64']], ['El konsolu uyarlaması', ['Game Boy Color']]]),
      ...releasesFor('2001', first3dPorts, [['Sonraki platform sürümü', ['Dreamcast', 'PC']]]),
      ...releasesFor('2002', first3dPorts, [['Macintosh uyarlaması', ['Mac']]]),
    ],
    related: ['spider-man-2-enter-electro-2001'],
  },
  {
    slug: 'venom-spider-man-separation-anxiety-1995', title: 'Venom/Spider-Man: Separation Anxiety', developer: 'Software Creations', publisher: 'Acclaim Entertainment',
    universe: 'Marvel çizgi romanlarından uyarlama', genre: 'Yandan ilerlemeli dövüş', color: '#a6a7ee',
    summary: 'Spider-Man ve Venom, Life Foundation’ın simbiyotları ele geçirmesiyle ortaya çıkan tehdidin peşine düşer. Bölümlerde ilerlerken oyuncular iki kahramandan birini seçebilir ve birlikte dövüşebilir.',
    releases: releasesFor('1995', 'https://www.gamingalexandria.com/wp/2019/01/venom-spider-man-separation-anxiety/', [['Kartuş sürümü', ['SNES', 'Sega Mega Drive / Genesis']]]),
    related: ['spider-man-maximum-carnage-1994', 'marvel-maximum-collection-2026'],
  },
  {
    slug: 'spider-man-maximum-carnage-1994', title: 'Spider-Man/Venom: Maximum Carnage', developer: 'Software Creations', publisher: 'LJN / Acclaim Entertainment',
    universe: 'Maximum Carnage çizgi roman uyarlaması', genre: 'Yandan ilerlemeli dövüş', color: '#ef7160',
    summary: 'Carnage, New York’ta bir grup suçluyu etrafına toplar. Spider-Man ve Venom, çizgi roman panelleriyle anlatılan bölümlerde ilerleyerek şehirdeki saldırıları durdurmaya çalışır.',
    releases: [
      ...releasesFor('1994', 'https://www.videogamemanual.com/snes/Spider-Man%20-%20Venom%20-%20Maximum%20Carnage%20%28USA%29.pdf', [['Kartuş sürümü', ['SNES']]]),
      ...releasesFor('1994', 'https://limitedrungames.com/blogs/news/to-me-my-x-men-and-a-bunch-of-other-great-marvel-classics-too', [['Kartuş sürümü', ['Sega Mega Drive / Genesis']]]),
    ],
    related: ['venom-spider-man-separation-anxiety-1995', 'marvel-maximum-collection-2026'],
  },
  {
    slug: 'spider-man-the-videogame-1991', title: 'Spider-Man: The Videogame', developer: 'Sega', publisher: 'Sega',
    universe: 'Marvel arcade uyarlaması', genre: 'Arcade · Yandan ilerlemeli dövüş', color: '#e6be58',
    summary: 'Arcade macerasında Spider-Man, Black Cat, Hawkeye ve Namor seçilebilir. Oyuncular hem sokak dövüşü yapar hem de ekranın uzaklaştığı bölümlerde platformlar arasında ilerler.',
    releases: releasesFor('1991', 'https://flyers.arcade-museum.com/videogames/show/1000', [['Sega arcade kabini', ['Arcade']]]),
    related: ['spider-man-maximum-carnage-1994'],
  },
  {
    slug: 'spider-man-atari-1982', title: 'Spider-Man', developer: 'Parker Brothers', publisher: 'Parker Brothers',
    universe: 'Marvel çizgi roman uyarlaması', genre: 'Dikey tırmanma · Aksiyon', color: '#e98064',
    summary: 'Spider-Man ağ atarak bir gökdelenin cephesine tırmanır ve Green Goblin’in yerleştirdiği bombalara ulaşmaya çalışır. Zaman ve ağ yönetimi, Atari 2600 oyununun temelini oluşturur.',
    releases: releasesFor('1982', 'https://www.computinghistory.org.uk/det/12036/Spider-Man/', [['Kartuş sürümü', ['Atari 2600']]]),
  },
].map((game) => {
  const coverSource = gameCoverSources[game.slug];
  return coverSource ? { ...game, cover: `/assets/games/${game.slug}.webp`, coverSource } : game;
});
