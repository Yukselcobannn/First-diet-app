# Ücretsiz uygulama bağlantısı ve kullanım

Uygulama GitHub Pages üzerinden ücretsiz yayınlanıyor:

**[Beslenme Günlüğüm’ü aç](https://yukselcobannn.github.io/First-diet-app/)**

Kaynak kodu, kendi GitHub hesabındaki [`First-diet-app` deposunda](https://github.com/Yukselcobannn/First-diet-app) herkese açıktır. Yayın `main` dalının kök klasöründen yapılır; bu dala gönderilen yeni sürümler Pages tarafından yayımlanır. Özel alan adı veya ücretli sunucu gerekmez.

## Sıfır maliyet kuralı

Uygulama; ücretli API, abonelik, ödeme altyapısı, reklam/analiz kodu, bulut veritabanı, ücretli yapay zekâ, özel alan adı veya ücretli uygulama mağazası üyeliği kullanmaz. Profil, öğün, hedef, plan ve rapor kayıtları cihazdaki tarayıcı depolamasında kalır; hesap açma ve cihazlar arası bulut eşitleme yoktur. Ücret doğurabilecek bir bağımlılık, deneme hesabı veya kredi kartı gerektiren bir hizmet açık kullanıcı onayı olmadan eklenmez.

Kullanılan tek yayın hizmeti GitHub Pages'tir. GitHub Free'de public depolar için ücretsizdir; bu nedenle kaynak kodu public kalır. GitHub Pages'in güncel sınırları ve bu projede bilinçli olarak kullanılmayan hizmetler için [Sıfır maliyet taahhüdünü](./SIFIR_MALIYET.md) oku. GitHub şartları değişirse ücretli çözüme geçilmez; uygulama indirildiği cihazda çevrimdışı çalışmaya devam eder ve yalnızca ücretsiz yayın seçeneği değerlendirilir.

## Telefonda uygulama gibi kullanma

- **Android:** Bağlantıyı Chrome'da aç. Uygulama yükleme düğmesi görünürse ona dokun; görünmezse `⋮ → Ana ekrana ekle` veya `Uygulamayı yükle` seç.
- **iPhone:** Bağlantıyı Safari'de aç, `Paylaş → Ana Ekrana Ekle` seç.

Uygulamanın kişiselleştirilmiş enerji/protein hedefleri 18 yaş ve üzeri yetişkinler içindir; çocuk ve ergenler için kilo verme hedefi üretmek üzere tasarlanmamıştır. İlk açılışta profilini oluştur. Sonra ana ekrana eklenen simgeden tam ekran uygulama gibi açabilirsin.

## Uygulamadaki bölümler

- **Bugün:** Günlük kalori/protein hedefi, öğün günlüğü, su ve isteğe bağlı uyku, hareket, açlık hissi ve ruh hâli notları.
- **Plan:** Günlük veya 7 günlük örnek menü, su takibi ve düzenlenebilir alışveriş listesi.
- **Tarifler:** 24 yerel tarifte arama, beslenme tercihine göre filtreleme, kaydetme, porsiyon ölçekleme ve tarifi öğünlere ya da alışveriş listene ekleme.
- **İlerleme:** Kalori/protein grafikleri, haftalık değerlendirme, kilo kayıtları ve seçtiğin yaşam notlarının özeti.
- **Profil:** Kişisel bilgiler, hedef formülü, yedekleme ve gizlilik ayarları.

## İlk kullanım

1. Uygulamayı açıp **Şimdi başla** ile yaş, boy, kilo, cinsiyet, hareket düzeyi ve hedef bilgilerini gir.
2. İstersen beslenme tercihini, alerjileri ve kaçınmak istediğin yiyecekleri ekle.
3. Ana ekranda yediğini veya içtiğini doğal dille yazıp **Öğün ekle** seç. Besin değeri bilinmeyen öğünler artık sıfır kabul edilmez: günlük hedef kalanları ve haftalık ortalamalar eksik kayıt olduğunu belirtir; düzenleme bağlantısından etiketteki değerleri ekleyebilirsin. Tanınan yiyecekler için uygulama porsiyon varsayımını gösterir; belirsiz tarif ve tanınmayan malzemeler toplamı eksiltmemek için otomatik sayılmaz. Bu durumda ürün etiketi değerlerini elle gir veya bilinen malzemeleri ayrı kaydet.
   Besin kartındaki **Besin listesinden seçip gramla hesapla** alanında gıdayı arayabilir, yenebilir gram miktarını girip 100 g besin verisinden hesaplanan kaloriyi ve proteini kaydetmeden önce gözden geçirebilirsin.
4. **Plan** bölümünden günlük veya haftalık örnek plan oluştur. Uygun yemekleri kalori ve protein hedeflerine göre seçer, haftalık planda tekrarları azaltmaya çalışır; hedefe yaklaşamadığı günleri açıkça belirtir.
5. **Tarifler** bölümünde porsiyonu değiştir. Tarifi bugüne eklediğinde malzemeler ve yaklaşık değerler öğün günlüğüne kaydedilir; alışveriş listesine eklediğinde ürünleri miktarlarıyla aktarır. Ürün adlarını ve miktarlarını listede düzenleyebilirsin.
6. **İlerleme** bölümündeki grafikler ve haftalık özet yalnızca kaydedilmiş günlere dayanır. Eksik kayıtlar gerçek tüketimini göstermez; tek bir günden kalıcı eğilim çıkarma.
7. Üstteki tarih seçicisiyle geçmiş günleri görüntüleyip o güne öğün, kilo veya isteğe bağlı yaşam notu ekleyebilir; sağ üstten koyu görünümü açabilirsin.

Hesaplamalar ve besin değerleri tahminidir; uygulama tıbbi öneri vermez. Sağlık durumun varsa kişisel hedefler için doktor veya diyetisyene danış.

## Hesapların dayanağı

Besin ve sağlık kaynakları 7 Aralık 2026’da gözden geçirilmiştir. USDA indirme sayfasında bu tarih itibarıyla Foundation Foods Ekim 2026 ve FNDDS 2021–2023 (Ekim 2024 yayımı) en yeni ilgili sürümlerdir. Bu uygulamanın proje dosyaları sade HTML, CSS ve JavaScript’tir; dış JavaScript kitaplığı veya ücretli API bağımlılığı yoktur.

Öğünlerdeki çevrimdışı gıda listesi, 7 Aralık 2026’da kontrol edilen son USDA indirmelerinden seçilmiştir: 30 Foundation Foods (Ekim 2026), 13 FNDDS 2021–2023 kaydı (Ekim 2024 yayımı) ve güncel veride birebir karşılığı bulunmayan tofu için 1 SR Legacy kaydı (Nisan 2018 son sürüm). Her kaydın veri türü ve sürümü öğün ayrıntısında belirtilir. USDA FoodData Central’a canlı arama isteği gönderilmez. Besin yoğunluğu 100 g içindir; adet, bardak ve dilim miktarları yaklaşık porsiyon varsayımlarıdır. Miktarı yiyecek adından önce veya sonra, birimiyle yazabilirsin (ör. “2 yumurta” ya da “yumurta 2 adet”, “tavuk göğsü 150 g ızgara”). Ambalaj etiketi ve tartılmış gram miktarı varsa onları kullan. Pişmiş kayıtlar için pişme durumunu belirt; çiğ ve pişmiş ağırlıklar aynı değildir. Pilav, çorba, yağ/sos eklenmiş veya içeriği belirsiz tarifler tek bir genel kayıtla güvenilir hesaplanamayacağı için otomatik toplamın dışında tutulur. Günlük ve haftalık örnek planlar da malzemeleri gramlarıyla bu aynı tablodan hesaplar; öğün türleri örnektir ve ürün/marka farkı nedeniyle toplamlar yaklaşık kalır.
Besin listesinden doğrudan seçimde kullanıcı gram miktarını girer; sistem aynı 100 g değerini bu miktarla orantılar ve onay ekranı gösterir. Kaynağı ve gıdanın pişme hâlini kayıtta açık tutar. USDA verisiyle hesaplanan öğün kartlarında kaynak adı, USDA FoodData Central aramasına bağlantı verir; değer uygulamadaki çevrimdışı tablodan hesaplanır ve kişisel kayıt USDA'ya gönderilmez. Liste sınırlıdır; gıda bulunmuyorsa ürün etiketindeki kalori ve protein değerlerini elle girmek gerekir.

Dinlenme enerjisi Mifflin–St Jeor denklemiyle; günlük enerji seçilen hareket katsayısıyla tahmin edilir. Yetişkin EFSA nüfus referansı 0,83 g/kg’dır. Uygulamada ayrıca 2025–2030 ABD rehberine göre kilo azaltma bağlamında 1,2–1,6 g/kg, düzenli egzersiz bağlamında 1,4–2,0 g/kg ve direnç egzersizi bağlamında 1,6–2,2 g/kg aralıkları seçilebilir. Bu aralıklar tıbbi öneri değildir; sağlık durumu ve kişisel ihtiyaçlar için uzmana danış. Uygulama 18 yaş altına kişiselleştirilmiş kilo hedefi sunmaz. Formül, kaynak ve varsayımlar uygulamadaki **Nasıl hesaplandı?** ve **Gizlilik ve uygulama bilgisi** alanlarında açıklanır.

Uygulama kabuğu ve USDA genel besin listesinin yerel alt kümesi çevrimdışı kullanım için önbelleğe alınır. İlk açılış ve kurulum için internet gerekir. Yeni sürüm yayımlandığında ekranda **Şimdi güncelle** bildirimi görünür; güncelleme seçildiğinde uygulama yenilenir, bu cihazdaki kayıtların korunur.

## Veri ve gizlilik

Kaynak kodu, GitHub kullanıcı adın ve commit geçmişi herkese görünür. Profil, öğün, kilo, su, alışveriş listesi, tarif favorileri, günlük yaşam notları, alerji/tercih ve sağlık bildirimleri bu cihazdaki uygulama/tarayıcı depolamasına kaydedilir; uygulama kodu bu kayıtları GitHub'a veya başka bir uygulama sunucusuna göndermez ve cihazlar arasında eşitlemez. Bu yerel kayıtlar uygulama tarafından şifrelenmez; aynı cihaz veya tarayıcı profiline erişen biri görebilir. GitHub Pages ise ziyaretçilerin IP adreslerini güvenlik amacıyla kaydettiğini belirtir. Ayrıntı için uygulamadaki **Gizlilik ve uygulama bilgisi** sayfasını oku.

Tarayıcı verisini silmek veya uygulamayı kaldırmak yerel kayıtları silebilir. **Şifreli yedek indir** tüm profil, öğün, kilo, hedef ve sık kullanılan kayıtlarını AES-GCM ile korunan bir `.iyb` dosyasına aktarır; dosyayı başka telefonda **Şifreli yedeği geri yükle** ile açabilirsin. Parola yalnızca işlem sırasında cihazında kullanılır; uygulamaya kaydedilmez ve sunucuya gönderilmez. Parolayı unutursan dosya açılamaz; dosya ile parolayı ayrı ve güvenli sakla. **Şifresiz JSON yedek indir** seçeneği, dosyayı oluşturmadan önce açık onay ister; dosya şifrelenmez ve hassas kayıtlar içerebilir. Tercih edilen taşıma yöntemi **Şifreli yedek indir** seçeneğidir. Eski JSON yedeklerini geri yüklemek mümkün; mevcut kayıtlar değiştirilecekse önceki verilerin için JSON yedeği indirilmesinin şifresiz olduğu onay ekranında ayrıca belirtilir. Otomatik cihaz yedeği/senkronizasyonu yoktur. **Tüm verileri sil** uygulamanın bu tarayıcıdaki kayıtlarını ve görünüm tercihini siler; indirilmiş yedek dosyalarını ayrıca silmen gerekir.

GitHub Pages ücretsiz, statik barındırmadır; bu proje GitHub Free'de public depo gerektirir. Bu nedenle herkese açık kaynak koduna özel kullanıcı verisi, parola veya yedek ekleme. Uygulamaya girilen kişisel kayıtlar depoya eklenmez.


## Mağaza yayınına geçiş kapısı

**Mevcut durum:** Ücretsiz GitHub Pages PWA olarak kullanılabilir; Google Play'e gönderilecek Android App Bundle hazırlanmadı ve mağaza başvurusu yapılmadı. Bu, bilinçli olarak bekletiliyor.

Mağazaya geçmeden önce aşağıdaki maddelerin tamamı ayrıca gözden geçirilecek:

- **Hesap sahibi ve ücret:** Google Play geliştirici hesabı açan kişi en az 18 yaşında olmalı; tam dağıtım için Google'ın açıkladığı tek seferlik 25 ABD doları kayıt ücreti vardır. Bu uygulama için sıfır maliyet şartı değişmedikçe Play Store'a geçilmeyecek. Hesap ve mağaza sahipliği reşit bir yayıncıyla ayrıca kararlaştırılmalı; yaş veya kimlik bilgileri yanlış gösterilmemeli. [Google Play Console kayıt koşulları](https://support.google.com/googleplay/android-developer/answer/6112435?hl=tr)
- **Test:** Yeni kişisel geliştirici hesaplarında üretim erişiminden önce en az 12 kişinin 14 gün kesintisiz kapalı teste katılması gerekir. [Resmî test koşulları](https://support.google.com/googleplay/android-developer/answer/14151465?hl=tr)
- **Sağlık uygulaması beyanı:** Sağlık uygulaması beyanı, veri güvenliği formu, içerik derecelendirmesi ve mağaza açıklaması doğru bilgilerle tamamlanmalı. [Google Play sağlık uygulamaları politikası](https://support.google.com/googleplay/android-developer/answer/16679511?hl=tr)
- **Gizlilik ve sorumluluk:** Bu projedeki gizlilik sayfası teknik açıklamadır; resmî KVKK aydınlatma metni veya hukuki uygunluk garantisi değildir. Yayıncı kimliği, iletişim kanalı ve verilerin işlenme amacı netleştirilip Türkiye'de geçerli yükümlülükler için uygun hukuki inceleme alınmadan mağaza başvurusu yapılmamalı.
- **Cihazda tutulan veriler:** Profil, öğün ve sağlıkla ilgili kayıtlar tarayıcı depolamasında tutuluyor ve uygulama tarafından beklerken şifrelenmiyor. Bu davranış mağaza sürümünden önce yeniden değerlendirilecek; şifreli yedek ile cihazdaki ana kayıtların korunması aynı şey değil. Veri güvenliği kararı ve açıklamalar buna göre tamamlanmalı.
- **Android paketi ve cihaz doğrulaması:** Android paket kimliği, imza anahtarlarının güvenli saklanması, Android App Bundle, kurulum/güncelleme, çevrimdışı kullanım, farklı ekran boyutları, erişilebilirlik ve uygulama içi veri silme/geri yükleme akışları fiziksel cihazlarda gözden geçirilmeli.
- **İçerik ve sağlık sınırları:** Yetişkin dışındaki kişiler için hedef kısıtları, sağlık uyarıları, besin kaynağı ve yaklaşık değer açıklamaları son kez incelenmeli; tıbbi tanı/tedavi veya kesin sonuç iddiası eklenmemeli.

Herhangi bir ücretli adım, hesap açma, kimlik doğrulama, uygulama imzalama veya mağazaya gönderme işlemi bu notla otomatik olarak yetkilendirilmiş sayılmaz. Sıfır maliyet şartı korunacak; ücretli bir yol açılmayacak ve mağazaya başvuru ancak ayrıca kararlaştırıldığında yapılacak.
