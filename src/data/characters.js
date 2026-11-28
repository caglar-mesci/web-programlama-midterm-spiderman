const sony = 'https://www.sonypictures.com/movies/';
const sources = {
  raimi: [`${sony}spiderman`, `${sony}spiderman2`, `${sony}spiderman3`],
  amazing: [`${sony}theamazingspiderman`, `${sony}theamazingspiderman2`],
  mcu: [`${sony}spidermanhomecoming`, `${sony}spidermanfarfromhome`, `${sony}spidermannowayhome`],
  verse: [`${sony}spidermanintothespiderverse`, `${sony}spidermanacrossthespiderverse`],
};

export const heroes = [
  {
    id: 'tobey', displayName: 'Tobey Maguire', name: 'Peter Parker', slug: 'tobey-maguire',
    image: '/assets/heroes/tobey.webp',
    universe: 'Raimi Üçlemesi', series: 'raimi', color: '#fa5b69', shadow: '#344366',
    intro: 'Queens sokaklarından Manhattan’ın çatılarına uzanan bir sorumluluk hikâyesi.',
    life: 'Queens’te May Teyze ve Ben Amca’yla yaşayan Peter, bilim gezisinde bir örümceğin ısırmasıyla yeni yetenekler kazanır. Bu güçleri nasıl kullanacağına karar vermek, gücün kendisinden daha zordur.',
    journey: 'Mary Jane’e yakınlaşmak, arkadaşı Harry’yle bağını korumak ve New York’a yetişmek arasında sıkışır. Yabancı bir simbiyot, kostümüne ve kararlarına daha saldırgan bir yön verir.',
    spoiler: 'Ben Amca’nın ölümü, Peter’ın elinden geleni yapmanın kişisel bir sorumluluk olduğunu anlamasına yol açar.',
    movies: [557, 558, 559], crossover: [634649], related: ['mary-jane-watson', 'green-goblin', 'doctor-octopus'], sources: sources.raimi,
  },
  {
    id: 'andrew', displayName: 'Andrew Garfield', name: 'Peter Parker', slug: 'andrew-garfield',
    image: '/assets/heroes/andrew.webp',
    universe: 'The Amazing Spider-Man', series: 'amazing', color: '#6ddBff', shadow: '#234f76',
    intro: 'Oscorp’un sırlarını kurcalayan, meraklı ve inatçı bir Spider-Man.',
    life: 'Peter bilimle ve fotoğrafla ilgilenen bir lise öğrencisidir. Ailesinin geçmişine dair bir ipucu onu Oscorp’a ve babasının eski çalışma arkadaşı Curt Connors’a götürür.',
    journey: 'Gwen Stacy’yle bilim merakını paylaşır. Spider-Man kimliği büyüdükçe verdiği sözlerle şehirde üstlendiği sorumluluğu bağdaştırmaya çalışır.',
    spoiler: 'Gwen’i kurtaramaması, Peter’ın suçluluk duygusunu ve kahramanlık anlayışını yıllar boyunca etkiler.',
    movies: [1930, 102382], crossover: [634649], related: ['gwen-stacy', 'lizard', 'electro'], sources: sources.amazing,
  },
  {
    id: 'tom', displayName: 'Tom Holland', name: 'Peter Parker', slug: 'tom-holland',
    image: '/assets/heroes/tom.webp',
    universe: 'Marvel Sinematik Evreni', series: 'mcu', color: '#ff6667', shadow: '#70533e',
    intro: 'Mahallesini korurken kendi yolunu çizen, Queens’li genç bir kahraman.',
    life: 'Peter, Queens’te May Teyze’yle yaşar ve okuluna devam eder. Tony Stark’ın desteği ona yeni imkânlar açarken Peter, mahalledeki küçük sorunlarla da bizzat ilgilenir.',
    journey: 'Ned ve MJ ile arkadaşlığı, okul ve kahramanlık arasında gidip gelen hayatına güç verir. Zamanla kendi kararlarının sorumluluğunu daha doğrudan üstlenir.',
    spoiler: 'No Way Home’da Peter, sevdiklerini korumak için herkesin Peter Parker’ı unutmasına razı olur.',
    movies: [315635, 429617, 634649, 969681], crossover: [], related: ['michelle-mj', 'vulture', 'mysterio'], sources: sources.mcu,
  },
  {
    id: 'miles', displayName: 'Miles Morales', name: 'Miles Morales', slug: 'miles-morales',
    image: '/assets/heroes/miles.webp',
    universe: 'Spider-Verse', series: 'spider-verse', color: '#ff526c', shadow: '#5f3f9b',
    intro: 'Brooklyn’den çoklu evrene çıkan ve maskenin anlamını kendi yazan bir kahraman.',
    life: 'Miles, Brooklyn’de ailesinin beklentileriyle kendi ilgi alanları arasında bir denge kurmaya çalışır. Örümcek ısırığı okul hayatını değiştirir ve ona kamuflaj gibi kendine özgü yetenekler kazandırır.',
    journey: 'Peter B. Parker’dan yardım alır, Gwen’le yakınlaşır ve başka evrenlerin Spider-People üyeleriyle tanışır. Her karşılaşma ona kahramanlığın farklı şekillerini gösterir.',
    spoiler: 'Spider Society ile karşılaşması, Miles’ı evrenin geleceği hakkında kendisine dayatılan kararla yüzleştirir.',
    movies: [324857, 569094, 911916], crossover: [], related: ['spider-gwen', 'peter-b-parker', 'spider-man-2099'], sources: sources.verse,
  },
];

export const categories = {
  'diger-spider-manler': ['Diğer Spider-Man’leri Keşfet', 'Çoklu evrende maskeyi taşıyan kahramanlar.'],
  manitalar: ['Manitalar', 'Farklı uyarlamalarda Spider-Man’in hayatındaki romantik bağlar.'],
  'iyi-anlasamadiklarim': ['İyi Anlaşamadıklarım', 'Spider-Man’in farklı evrenlerde karşı karşıya geldiği karakterler.'],
};

const [spiders, romance, rivals] = Object.keys(categories);
const verse = 'Spider-Verse';
const raimi = 'Raimi Üçlemesi';
const amazing = 'The Amazing Spider-Man';
const mcu = 'Marvel Sinematik Evreni';
const character = (slug, name, alias, universe, category, movies, bio, history, extra = {}) => ({
  slug, name, alias, universe, category, movies, bio, history, ...extra,
});

export const characters = [
  ...heroes.map((hero) => ({ ...hero, alias: hero.name === hero.displayName ? 'Spider-Man' : hero.displayName, bio: hero.life, history: hero.journey, movies: [...hero.movies, ...hero.crossover], hero: hero.id })),
  character('spider-man-2099', 'Spider-Man 2099', 'Miguel O’Hara', verse, spiders, [569094], 'Miguel, geleceğin New York’undan gelen bir Spider-Man ve Spider Society’nin lideridir.', 'Çoklu evreni korumak için takip ettiği kurallar, Miles’ın kendi ailesini koruma kararıyla çatışır.'),
  character('spider-gwen', 'Spider-Gwen', 'Gwen Stacy / Spider-Woman', verse, spiders, [324857, 569094], 'Gwen Stacy kendi evreninde Spider-Woman olarak şehri korur. Bateri çalar ve polis olan babasından kimliğini saklar.', 'Başka bir evrende karşılaştığı Miles’la, maskeyi takmanın getirdiği yalnızlık üzerine ortak bir bağ kurar.', { alternate: 'gwen-stacy' }),
  character('spider-man-noir', 'Spider-Man Noir', 'Peter Parker', verse, spiders, [324857], 'Siyah beyaz bir evrenden gelen Peter Parker, dedektif filmlerini çağrıştıran bir kahramandır.', 'Boyutlar kesişince Miles ve diğer Spider-People ile birlikte eve dönüşün yolunu arar.'),
  character('peter-b-parker', 'Peter B. Parker', 'Spider-Man', verse, spiders, [324857, 569094], 'Peter B. Parker, maskeyi uzun süredir taşıyan ve kişisel hayatında zor bir dönemden geçen bir Spider-Man’dir.', 'Miles’a ağ kullanmayı ve içgüdülerine güvenmeyi öğretirken onun kararlılığından da ilham alır.'),
  character('spider-punk', 'Spider-Punk', 'Hobie Brown', verse, spiders, [569094], 'Hobie Brown, punk müziğin ve dayanışmanın etkisini kostümünden davranışlarına taşıyan bir Spider-Man’dir.', 'Miguel’in otoritesine mesafeli duran Hobie, Miles’ın kendi kararını verebilmesi için ona destek olur.'),
  character('spider-man-india', 'Spider-Man India', 'Pavitr Prabhakar', verse, spiders, [569094], 'Pavitr, kalabalık Mumbattan’da yaşayan, hareketli ve kendine güvenen bir Spider-Man’dir.', 'Miles ve Gwen şehrine geldiklerinde Pavitr onlarla birlikte bir tehdidi durdurmaya çalışır.'),
  character('spider-ham', 'Spider-Ham', 'Peter Porker', verse, spiders, [324857], 'Peter Porker, fizik kurallarını esnetebilen bir çizgi film evreninden gelen ağ atıcıdır.', 'Boyutlar açılınca diğer kahramanlarla birlikte Kingpin’in tesisine karşı harekete geçer.'),
  character('peni-parker', 'Peni Parker', 'SP//dr pilotu', verse, spiders, [324857], 'Peni, radyoaktif örümceğiyle bağlantı kurarak SP//dr adlı zırhı kontrol eder.', 'Miles’ın ekibine teknik becerisi ve zırhıyla yardım eder. Onun dünyasına çok farklı bir kahramanlık biçimi getirir.'),
  character('gwen-stacy', 'Gwen Stacy', 'Emma Stone', amazing, romance, [1930, 102382], 'Bilime meraklı Gwen, Oscorp’ta çalışır ve Peter Parker’la aynı okula gider.', 'Gwen, Peter’ın kimliğini öğrendikten sonra tehlikeli anlarda bilgisi ve inisiyatifiyle ona destek olur.', { alternate: 'spider-gwen' }),
  character('mary-jane-watson', 'Mary Jane Watson', 'Kirsten Dunst', raimi, romance, [557, 558, 559], 'Mary Jane oyunculuk hayali kurar ve Queens’te Peter’ın komşusudur.', 'İlişkileri, Peter’ın kimliğini gizlemesi ve ikisinin de kendi hayatını kurmaya çalışmasıyla şekillenir.'),
  character('michelle-mj', 'Michelle “MJ” Jones-Watson', 'Zendaya', mcu, romance, [315635, 429617, 634649], 'MJ gözlemci, doğrudan konuşan bir Midtown öğrencisidir.', 'Peter’la önce okul çevresinde tanışır. Aralarındaki güven, Peter’ın gizli hayatının baskısı arttıkça önem kazanır.'),
  character('black-cat', 'Black Cat', 'Felicia Hardy', 'Çizgi Roman', romance, [], 'Felicia Hardy, ustalıklı bir hırsız ve risk almaktan hoşlanan bir maskeli maceracıdır.', 'Peter’la karşılaşmaları, bir suçun peşinde farklı taraflarda durmaları ile aralarındaki romantik ilgi arasında gidip gelir.', { sources: ['https://www.marvel.com/characters/black-cat-felicia-hardy/in-comics'] }),
  character('liz-toomes', 'Liz Toomes', 'Laura Harrier', mcu, romance, [315635], 'Liz, Midtown’un akademik dekatlon takımında öne çıkan bir öğrencidir.', 'Peter’ın okul hayatındaki yakınlıklarından biridir. Babası Adrian Toomes, Peter’ın kahramanlık hayatıyla da bağlantılıdır.'),
  character('green-goblin', 'Green Goblin', 'Norman Osborn', raimi, rivals, [557, 634649], 'Oscorp’un yöneticisi Norman Osborn, deneysel bir güç artırıcı yüzünden değişir.', 'Green Goblin olarak Peter’ı, sevdiklerine yönelttiği tehditlerle zor kararlar vermeye iter.'),
  character('doctor-octopus', 'Doctor Octopus', 'Otto Octavius', raimi, rivals, [558, 634649], 'Otto, enerji araştırmalarında dört mekanik kol kullanan bir bilim insanıdır.', 'Deneyi ters gidince mekanik kollar Otto’nun kararları üzerinde etkili olur. Peter, bir zamanlar örnek aldığı bilim insanıyla karşı karşıya gelir.'),
  character('venom', 'Venom', 'Eddie Brock ve simbiyot', raimi, rivals, [559], 'Eddie Brock, Peter’la rekabet eden bir fotoğrafçıdır. Yabancı simbiyot Eddie’ye bağlanarak ayrı bir ortak kimlik oluşturur.', 'Simbiyotun eski konağı Peter’dır. Eddie’nin kişisel öfkesiyle simbiyotun bağı, ikisini Spider-Man’e karşı bir araya getirir.'),
  character('sandman', 'Sandman', 'Flint Marko', raimi, rivals, [559, 634649], 'Flint Marko, bir deney alanına düştükten sonra kum biçimine geçebilen bir adama dönüşür.', 'Peter’la çatışmasına ailevi çaresizlik ve geçmişte yaşanan bir olayın açığa çıkması yön verir.'),
  character('lizard', 'Lizard', 'Curt Connors', amazing, rivals, [1930, 634649], 'Connors, sürüngenlerin yenilenme yeteneklerini insanlara taşımak isteyen bir genetikçidir.', 'Peter’la ortak bilimsel çalışmalarından doğan deney, Connors’ın insanları tehlikeye atacak bir değişim geçirmesine yol açar.'),
  character('electro', 'Electro', 'Max Dillon', amazing, rivals, [102382, 634649], 'Oscorp’ta çalışan Max, bir kazadan sonra elektrik enerjisini kontrol edebilir.', 'Başta hayranlık duyduğu Spider-Man’le ilişkisi, Max’in kamusal alanda korku ve öfkeyle karşılanmasıyla bozulur.'),
  character('vulture', 'Vulture', 'Adrian Toomes', mcu, rivals, [315635], 'Adrian, enkaz işinden uzaklaştırılınca uzaylı teknolojisini kullanarak bir silah ağı kurar.', 'Peter’ın mahallede izini sürdüğü kaçakçılık onu Vulture’a ve okul hayatıyla beklenmedik bir kesişmeye götürür.'),
  character('mysterio', 'Mysterio', 'Quentin Beck', mcu, rivals, [429617], 'Quentin Beck, Peter’ın Avrupa gezisi sırasında etkileyici bir savaşçı olarak ortaya çıkar.', 'Peter’la kurduğu yakınlık, gördüklerine ve kahraman olarak kimi örnek aldığına duyduğu güveni sorgulatır.'),
  character('kingpin', 'Kingpin', 'Wilson Fisk', verse, rivals, [324857], 'Wilson Fisk, New York’un yeraltı dünyasında nüfuz sahibi bir iş insanıdır.', 'Kendi amaçları için çalıştırdığı parçacık hızlandırıcısı farklı evrenleri tehlikeye atınca Miles ve ekibi onu durdurmaya çalışır.'),
  character('prowler', 'Prowler', 'Aaron Davis', verse, rivals, [324857], 'Prowler, Kingpin’in ekibinde çalışan, teknolojik pençeler kullanan bir takipçidir.', 'Miles, bu tehlikeli rakiple karşılaşırken ailesiyle ilgili zor bir gerçeği öğrenir.'),
  character('the-spot', 'The Spot', 'Jonathan Ohnn', verse, rivals, [569094], 'Jonathan, bedenindeki geçitlerle uzak noktalar arasında hareket edebilen eski bir bilim insanıdır.', 'İlk karşılaşmalarında küçük bir sorun gibi görünür. Miles’a karşı büyüyen kişisel husumeti onu farklı evrenlere taşır.'),
];

export const profileVideos = {
  'tobey-maguire': 'https://www.youtube.com/watch?v=p9P8CO4UXyA',
  'miles-morales': 'https://www.youtube.com/watch?v=OJixXuR7Xcc',
  'spider-gwen': 'https://www.youtube.com/watch?v=BWX8kTUXrWg',
};
