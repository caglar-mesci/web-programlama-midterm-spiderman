# Spider-Man Wiki

SE 3355 vize projesi için React, React Router, Vite ve Tailwind CSS ile hazırlanan Türkçe ve İngilizce wiki. İlk açılışta kısa bir animasyon oynar. Dört Spider-Man uyarlamasından yapılan seçim site temasını ve ana sayfadaki hikâyeyi belirler. Doğrudan film, karakter ve oyun adresleri de açılabilir.

[Canlı uygulama](https://derdine-derman-sipiderman.vercel.app/) · [English version](https://derdine-derman-sipiderman.vercel.app/?lang=en)

Altı katalogdan filmleri, oyuncu ve seslendirenleri, diğer Spider-Man’leri, dostları, rakipleri ve oyunları keşfedebilirsin. Film ve oyuncu verileri TMDB’den gelir. Karakter ve oyun profilleri, ilgili kaynak bağlantılarıyla birlikte hazırlanmıştır.

## Yerel kurulum

Node.js 20.19+ veya 22.12+ kullan.

```sh
npm ci
npm run dev
```

Windows PowerShell, `npm.ps1` çalıştırmayı engellerse aynı komutları `npm.cmd` ile çalıştır. Ana adres veya `/spider-man-sec` tarayıcıda doğrudan açıldığında ya da yenilendiğinde açılış oynar. Site içinde tekrar oynatmak için alt menüde **Açılışı Tekrar Oynat** düğmesini veya `/?intro=1` adresini kullan.

### TMDB bağlantısı

1. Proje kökünde `.env.example` dosyasını `.env.local` adıyla kopyala.
2. TMDB hesabındaki **API Read Access Token** değerini `TMDB_READ_ACCESS_TOKEN` alanına ekle.
3. Yerel sunucuyu yeniden başlat ve `/filmler` sayfasını aç. Ağ denetiminde `/api/films` ve bir film açıldığında `/api/film?id=…` yanıtlarının JSON döndüğünü kontrol et.

Vite geliştirme ve önizleme sunucuları `/api` uçlarını yerelde çalıştırır. Token yalnızca sunucuda okunur. `.env.local` Git tarafından yok sayılır. Token boşsa film ve kadro ekranlarında yapılandırma mesajı görünür. [TMDB kimlik doğrulaması](https://developer.themoviedb.org/docs/authentication-application)

## Üretim derlemesi

```sh
npm run build
npm run preview
```

Vercel’de bu klasörü proje kökü, Vite’ı framework ve `dist` klasörünü çıktı dizini olarak kullan. İlk yayında çıkan adresi TMDB başvurusunda uygulama adresi olarak kullanabilirsin. TMDB’den **API Read Access Token** aldıktan sonra Vercel projesine `TMDB_READ_ACCESS_TOKEN` ortam değişkenini ekle ve yeniden dağıt. Dağıtımdan sonra `/filmler/324857`, `/api/film?id=324857` ve `/assets/` altındaki derlenmiş bir dosyayı ayrı isteklerle kontrol et. Teslim için canlı uygulama adresi ve kaynak depo adresi gerekiyor. [Vercel Vite rehberi](https://vercel.com/docs/frameworks/frontend/vite)

## Kod ve içerik

- `src/app/` rotaları, tema seçimini ve sayfa geçişini yönetir.
- `src/pages/` film ve kadro ekranlarını, karakter kataloglarını ve oyun sayfalarını içerir.
- `src/components/Intro.jsx` yedi saniyelik Canvas sahnesini çizer. Hareket azaltma tercihinde seçim ekranı gecikmeden açılır.
- `src/app/language.jsx` dil seçimini ve `?lang=en` ile paylaşılabilen İngilizce bağlantıları yönetir. TMDB istekleri de seçilen dili kullanır.
- `src/data/films.js` kapsamdaki TMDB kimliklerini, seri etiketlerini ve ilişkilerde görünen film bağlantısı adlarını tutar. Film kataloğundaki afiş ve metadata TMDB yanıtından gelir.
- `api/` Vercel uçlarını, `server/` TMDB çağrılarını ve yanıt biçimini barındırır. Oyun kataloğu kaynak bağlantılı editoryal içeriktir.

### Medya ekleme

Kullanıcının gönderdiği dört kahraman portresi `public/assets/heroes/` altında WebP biçiminde durur. Seçim ekranı, ana sayfa ve profil ekranı `src/data/characters.js` içindeki aynı `image` alanını kullanır.

Karakter kataloğundaki portreler `public/assets/characters/` altında, oyun kapakları `public/assets/games/` altında bulunur. Oyun detayları, `src/data/game-covers.js` dosyasındaki kapak kaynağına bağlantı verir.

Tobey Maguire, Miles Morales ve Spider-Gwen videoları `src/data/characters.js` içindeki `profileVideos` kaydında tanımlanır. Oynatıcı düğmeye basıldığında yüklenir. Aynı videonun YouTube bağlantısı oynatıcının altında görünür.

## Kaynaklar

- [TMDB film detayı](https://developer.themoviedb.org/reference/movie-details), [görsel yapılandırması](https://developer.themoviedb.org/docs/image-basics) ve [atıf şartı](https://developer.themoviedb.org/docs/faq)
- [Sony Pictures Animation · Beyond the Spider-Verse](https://www.sonypicturesanimation.com/projects/films/spider-man-beyond-spider-verse)
- [PlayStation · Marvel’s Spider-Man serisi](https://www.playstation.com/en-us/explore-marvels-spider-man/) ve [Activision · 2004 Spider-Man 2 çıkış kaydı](https://www.sec.gov/Archives/edgar/data/718877/000110465904022041/a04-8701_110q.htm)

## Doğrulanan akışlar

28 Kasım 2026’da yerelde üretim derlemesi ve Chrome’da 1440 px masaüstü ve 360 px mobil ekranlar denendi. Açılış, atlama, tekrar oynatma, tema saklama, klavye ile menü kapatma, karakter bağlantıları, oyun filtreleri ve doğrudan adresler kontrol edildi. Film araması, seri filtresi, sayfalama, hata sonrası tekrar deneme ve film detayı test verisiyle doğrulandı. Sunucu tarafında TMDB yanıtları taklit edilerek liste, film detayı, kadro ve kısmi hata işlendi. Anahtar yokken gerçek yerel API’nin yapılandırma hatası gösterdiği doğrulandı.

28 Kasım 2026’da canlı Vercel adresi ve GitHub deposu oturum açmadan erişilebilir durumdaydı. Canlı TMDB uçları 12 film ve 89 oyuncu veya seslendiren döndürdü. Spider-Man film detayı Türkçe ve İngilizce özet ve kadroyla, geçersiz film kimliği ise yapılandırılmış bir hata yanıtıyla doğrulandı. Canlı film sayfasında arama, seri filtresi ve **Daha fazla göster** çalıştı. 360 px genişliğinde mobil menü, 22 oyunluk katalog ve Miles Morales ana sayfası kontrol edildi.
