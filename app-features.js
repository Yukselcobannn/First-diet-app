(() => {
  const app = window.IyiApp;
  if (!app) return;

  const $ = selector => document.querySelector(selector);
  const state = () => app.getState();
  const esc = app.escape;
  const foodDB = app.foodDB;
  let pendingRecipeAddition = null;
  let pendingRecipeShopping = null;
  let suggestedRecipeId = null;
  const recipes = [
    { id: 'yogurt-oats', name: 'Yoğurtlu yulaf ve muz', emoji: '🥣', image: 'assets/recipes/yogurt-oats.svg', type: 'kahvalti', minutes: 5, diet: 'vegetarian', allergens: ['dairy', 'nuts'], ingredients: [['oats', 40], ['plainYogurt', 150], ['banana', 60], ['almonds', 6]], steps: ['Yulafı yoğurda karıştır.', 'Muzu dilimleyip üzerine ekle; bademle tamamla.'] },
    { id: 'egg-toast', name: 'Domatesli yumurta ve tam buğday ekmeği', emoji: '🍳', image: 'assets/recipes/egg-toast.svg', type: 'kahvalti', minutes: 12, diet: 'vegetarian', allergens: ['egg', 'gluten'], ingredients: [['egg', 100], ['wholeWheatBread', 60], ['tomato', 80], ['oliveOil', 5]], steps: ['Domatesi az yağla tavada yumuşat.', 'Yumurtayı ekleyip pişir; ekmekle servis et.'] },
    { id: 'chickpea-bulgur', name: 'Nohutlu bulgur kasesi', emoji: '🫘', image: 'assets/recipes/chickpea-bulgur.svg', type: 'ana', minutes: 15, diet: 'vegan', allergens: ['gluten'], ingredients: [['chickpeas', 120], ['bulgur', 120], ['tomato', 80], ['cucumber', 80], ['oliveOil', 5]], steps: ['Pişmiş bulguru ve nohudu bir kasede birleştir.', 'Doğranmış sebzeleri ve zeytinyağını ekle.'] },
    { id: 'chicken-bulgur', name: 'Tavuklu bulgur tabağı', emoji: '🍗', image: 'assets/recipes/chicken-bulgur.svg', type: 'ana', minutes: 20, diet: 'omnivore', allergens: ['gluten'], ingredients: [['chickenBreast', 100], ['bulgur', 150], ['tomato', 80], ['cucumber', 80], ['oliveOil', 5]], steps: ['Pişmiş tavuk ve bulguru tabağa al.', 'Domates, salatalık ve zeytinyağıyla servis et.'] },
    { id: 'lentil-bowl', name: 'Mercimekli sebze kasesi', emoji: '🥗', image: 'assets/recipes/lentil-bowl.svg', type: 'vegan', minutes: 20, diet: 'vegan', allergens: [], ingredients: [['lentils', 150], ['potato', 100], ['onion', 30], ['tomato', 60], ['oliveOil', 5]], steps: ['Sebzeleri doğrayıp yumuşayana kadar pişir.', 'Haşlanmış mercimeği ve zeytinyağını ekleyip ısıt.'] },
    { id: 'tuna-salad', name: 'Ton balıklı renkli salata', emoji: '🐟', image: 'assets/recipes/tuna-salad.svg', type: 'ana', minutes: 10, diet: 'pescatarian', allergens: ['fish'], ingredients: [['tuna', 100], ['lettuce', 50], ['tomato', 80], ['cucumber', 80], ['oliveOil', 5]], steps: ['Marul, domates ve salatalığı doğra.', 'Ton balığı ve zeytinyağıyla karıştır.'] },
    { id: 'greek-yogurt-berries', name: 'Çilekli süzme yoğurt ve yulaf', emoji: '🍓', image: 'assets/recipes/greek-yogurt-berries.svg', type: 'kahvalti', minutes: 7, diet: 'vegetarian', allergens: ['dairy', 'gluten'], ingredients: [['greekYogurt', 170], ['oats', 30], ['strawberries', 100]], steps: ['Yoğurdu kâseye al ve yulafı üzerine ekle.', 'Yıkanmış çileği doğrayıp servis et. Şeker eklemeden önce tadına bak.'] },
    { id: 'salmon-sweet-potato', name: 'Somon, tatlı patates ve brokoli', emoji: '🐟', image: 'assets/recipes/salmon-sweet-potato.svg', type: 'ana', minutes: 30, diet: 'pescatarian', allergens: ['fish'], ingredients: [['salmonRaw', 120], ['sweetPotato', 150], ['broccoli', 150]], steps: ['Tatlı patatesi küp doğra; brokoliyi fırın tepsisine al. Yağ kullanacaksan ayrıca kaydet.', 'Çiğ tartılmış somonu ayrı pişir; güvenli biçimde tamamen piştiğinden emin ol.', 'Malzemeleri tabağa al. Toplamlar çiğ tartım ve USDA genel değerlerinden tahmin edilir.'] },
    { id: 'turkey-wholegrain-pasta', name: 'Hindi kıymalı biberli tam tahıllı spagetti', emoji: '🍝', image: 'assets/recipes/turkey-wholegrain-pasta.svg', type: 'ana', minutes: 25, diet: 'omnivore', allergens: ['gluten'], ingredients: [['turkeyGround', 120], ['wholeGrainPastaDry', 60], ['redPepper', 60], ['greenPepper', 40]], steps: ['Makarnayı paketteki yönergeye göre pişir.', 'Hindi kıymayı ve doğranmış biberleri tavada tamamen pişene kadar hazırla; yağ eklersen ayrıca kaydet.', 'Süzülmüş makarnayla birleştir. Porsiyon hesabı kuru makarna ve çiğ kıyma gramına göredir.'] },
    { id: 'chickpea-feta-salad', name: 'Nohutlu feta ve biber salatası', emoji: '🥗', image: 'assets/recipes/chickpea-feta-salad.svg', type: 'ana', minutes: 10, diet: 'vegetarian', allergens: ['dairy'], ingredients: [['chickpeasCanned', 100], ['redPepper', 70], ['babySpinach', 40], ['feta', 25]], steps: ['Konserve nohudu süz ve durula; suyu iyice süzülsün.', 'Biberi doğrayıp ıspanak ve nohutla karıştır.', 'Ufalanmış fetayı ekle. Tuz eklemeden önce tadına bak.'] },
    { id: 'tofu-rice-bowl', name: 'Tofulu brokoli ve pirinç kasesi', emoji: '🥦', image: 'assets/recipes/tofu-rice-bowl.svg', type: 'vegan', minutes: 20, diet: 'vegan', allergens: ['soy'], ingredients: [['tofu', 120], ['rice', 150], ['broccoli', 100], ['carrot', 60]], steps: ['Pirinç ve brokoliyi ayrı ayrı pişir.', 'Tofuyu küp doğrayıp tavada ısıt; yağ eklersen ayrıca kaydet.', 'Havuçla birlikte kaseye al.'] },
    { id: 'spinach-feta-omelet', name: 'Ispanaklı feta omleti', emoji: '🍳', image: 'assets/recipes/spinach-feta-omelet.svg', type: 'kahvalti', minutes: 12, diet: 'vegetarian', allergens: ['egg', 'dairy'], ingredients: [['egg', 100], ['babySpinach', 50], ['feta', 20], ['tomato', 80]], steps: ['Ispanağı tavada soldur; yağ kullanırsan ayrıca ekle.', 'Çırpılmış yumurtayı ekleyip tamamen pişir.', 'Fetayı ufalayıp domatesle servis et.'] },
    { id: 'peanut-banana-oats', name: 'Muzlu fıstık ezmeli yulaf', emoji: '🥜', image: 'assets/recipes/peanut-banana-oats.svg', type: 'kahvalti', minutes: 8, diet: 'vegan', allergens: ['peanuts', 'gluten'], ingredients: [['oats', 40], ['wholeMilk', 150], ['banana', 70], ['peanutButter', 12]], steps: ['Yulafı sütle kısık ateşte yumuşat.', 'Muzu dilimleyip üzerine ekle.', 'Fıstık ezmesini karıştır. Alerji varsa bu tarifi seçme.'] },
    { id: 'chicken-potato-broccoli', name: 'Tavuk, patates ve brokoli tabağı', emoji: '🍗', image: 'assets/recipes/chicken-potato-broccoli.svg', type: 'ana', minutes: 25, diet: 'omnivore', allergens: [], ingredients: [['chickenRaw', 130], ['potato', 160], ['broccoli', 120]], steps: ['Patates ve brokoliyi haşla ya da fırınla; eklenen yağı ayrıca kaydet.', 'Çiğ tartılmış tavuğu ayrı yüzeyde hazırla ve tamamen pişir.', 'Porsiyon hesabı çiğ tavuk gramajına göre yaklaşık verilmiştir.'] },
    { id: 'lentil-carrot-soup', name: 'Havuçlu mercimek kasesi', emoji: '🥣', image: 'assets/recipes/lentil-carrot-soup.svg', type: 'vegan', minutes: 25, diet: 'vegan', allergens: [], ingredients: [['lentils', 160], ['carrot', 80], ['onion', 30], ['potato', 80]], steps: ['Sebzeleri doğrayıp yumuşayana kadar pişir.', 'Haşlanmış mercimeği ekleyip kısa süre birlikte ısıt.', 'İstersen pütürlü bırak veya ezerek servis et; yağ ve tuzu ayrıca hesaba kat.'] },
    { id: 'black-bean-rice', name: 'Siyah fasulye ve biberli pirinç', emoji: '🫘', image: 'assets/recipes/black-bean-rice.svg', type: 'vegan', minutes: 18, diet: 'vegan', allergens: [], ingredients: [['blackBeans', 120], ['rice', 140], ['redPepper', 60], ['tomato', 80]], steps: ['Pirinci paketteki yönergeye göre pişir.', 'Fasulyeyi durulayıp biber ve domatesle ısıt.', 'Pirinç üzerine alıp servis et.'] },
    { id: 'spinach-egg-skillet', name: 'Ispanaklı yumurta ve domates tabağı', emoji: '🍳', image: 'assets/recipes/spinach-egg-skillet.svg', type: 'kahvalti', minutes: 12, diet: 'vegetarian', allergens: ['egg', 'gluten'], ingredients: [['egg', 100], ['spinach', 50], ['tomato', 80], ['oliveOil', 3], ['wholeWheatBread', 30]], steps: ['Ispanak ve domatesi az yağla tavada yumuşat.', 'Yumurtayı ekleyip tamamen pişir.', 'Tam buğday ekmeğiyle servis et. Yağ miktarını istersen tartıp kaydet.'] },
    { id: 'tuna-potato-salad', name: 'Ton balıklı patates salatası', emoji: '🥔', image: 'assets/recipes/tuna-potato-salad.svg', type: 'ana', minutes: 18, diet: 'pescatarian', allergens: ['fish'], ingredients: [['tuna', 80], ['potato', 150], ['lettuce', 40], ['tomato', 60], ['oliveOil', 5]], steps: ['Patatesi haşlayıp soğumaya bırak.', 'Marul ve domatesi doğrayıp patatesle birleştir.', 'Süzülmüş ton balığı ve zeytinyağı ekle. Ürün etiketini ve balık alerjenini kontrol et.'] },
    { id: 'chickpea-avocado-bowl', name: 'Nohutlu avokado ve sebze kasesi', emoji: '🥑', image: 'assets/recipes/chickpea-avocado-bowl.svg', type: 'ana', minutes: 10, diet: 'vegan', allergens: [], ingredients: [['chickpeasCanned', 100], ['avocado', 40], ['tomato', 60], ['cucumber', 80], ['lettuce', 30]], steps: ['Konserve nohudu süzüp durula.', 'Avokadoyu ve sebzeleri doğra.', 'Hepsini kasede birleştir; istersen limon ekle. Ek yağ kullanırsan ayrıca kaydet.'] },
    { id: 'salmon-rice-broccoli-bowl', name: 'Somonlu pirinç ve brokoli kasesi', emoji: '🐟', image: 'assets/recipes/salmon-rice-broccoli-bowl.svg', type: 'ana', minutes: 25, diet: 'pescatarian', allergens: ['fish'], ingredients: [['salmonRaw', 120], ['rice', 150], ['broccoli', 100], ['redPepper', 40], ['oliveOil', 3]], steps: ['Pirinci paketteki yönergeye göre pişir.', 'Çiğ tartılmış somonu tamamen pişecek şekilde hazırla; çiğ balıkla temas eden yüzeyleri temizle.', 'Brokoli ve biberle kasede birleştir. Yağ eklediysen miktarını ayrıca kaydet.'] },
    { id: 'turkey-bean-tomato-rice', name: 'Hindi, fasulye ve domatesli pirinç kasesi', emoji: '🍲', image: 'assets/recipes/turkey-bean-tomato-rice.svg', type: 'ana', minutes: 25, diet: 'omnivore', allergens: [], ingredients: [['turkeyGround', 100], ['blackBeans', 80], ['tomato', 100], ['rice', 120], ['onion', 25], ['redPepper', 40]], steps: ['Pirinci ayrı pişir.', 'Çiğ tartılmış hindi kıymayı soğan ve biberle tamamen pişir.', 'Durulanmış fasulye ve domatesi ekleyip ısıt; pirinçle servis et. Çiğ etle temas eden yüzeyleri temizle.'] },
    { id: 'chickpea-spinach-tomato-stew', name: 'Ispanaklı nohut ve domates yemeği', emoji: '🥘', image: 'assets/recipes/chickpea-spinach-tomato-stew.svg', type: 'vegan', minutes: 20, diet: 'vegan', allergens: [], ingredients: [['chickpeasCanned', 120], ['spinach', 60], ['tomato', 120], ['onion', 30], ['oliveOil', 4]], steps: ['Soğanı az suyla yumuşat; yağ kullanırsan miktarını ölç.', 'Domates ve durulanmış nohudu ekleyip kısa süre pişir.', 'Ispanağı son aşamada ekleyip yumuşayınca ocaktan al.'] },
    { id: 'egg-potato-yogurt-plate', name: 'Yumurta, patates ve yoğurt tabağı', emoji: '🥚', image: 'assets/recipes/egg-potato-yogurt-plate.svg', type: 'kahvalti', minutes: 20, diet: 'vegetarian', allergens: ['egg', 'dairy'], ingredients: [['egg', 100], ['potato', 120], ['greekYogurt', 60], ['tomato', 70], ['oliveOil', 3]], steps: ['Patatesi haşla veya fırında yumuşat.', 'Yumurtayı tamamen pişecek şekilde hazırla.', 'Yoğurt ve domatesle servis et; eklediğin yağı ayrıca ölç.'] },
    { id: 'feta-bean-pepper-salad', name: 'Feta, fasulye ve biber salatası', emoji: '🥗', image: 'assets/recipes/feta-bean-pepper-salad.svg', type: 'ana', minutes: 12, diet: 'vegetarian', allergens: ['dairy'], ingredients: [['blackBeans', 100], ['feta', 20], ['redPepper', 70], ['lettuce', 50], ['tomato', 70], ['cucumber', 50]], steps: ['Konserve fasulyeyi süzüp durula.', 'Sebzeleri doğrayıp fasulyeyle karıştır.', 'Fetayı ufalayarak ekle. Tuz eklemeden önce tadına bak.'] }
  ];
  const portions = {};
  const foodFor = id => foodDB.find(food => food.id === id);
  const foodDatasetLabel = food => food.datasetType ? `${food.datasetType} · ${food.release}` : 'SR Legacy · final release April 2018';
  const foodSourceLabel = food => `USDA FoodData Central ${foodDatasetLabel(food)} · ${food.fdc}`;
  const normalize = value => String(value || '').toLocaleLowerCase('tr').replaceAll('ç', 'c').replaceAll('ğ', 'g').replaceAll('ı', 'i').replaceAll('ö', 'o').replaceAll('ş', 's').replaceAll('ü', 'u');
  const foodTermMatches = (value, term) => {
    const words = input => normalize(input).replace(/[^a-z0-9]+/g, ' ').trim();
    const text = words(value), needle = words(term);
    return !!needle && (text === needle || text.startsWith(needle + ' ') || text.endsWith(' ' + needle) || text.includes(' ' + needle + ' '));
  };
  const recipeTotal = recipe => recipe.ingredients.reduce((total, [id, grams]) => {
    const food = foodFor(id);
    if (food) { total.kcal += food.kcal100 * grams / 100; total.protein += food.protein100 * grams / 100; }
    return total;
  }, { kcal: 0, protein: 0 });
  const recipeMacros = recipe => {
    const total = { carbs: 0, fat: 0, fiber: 0, sodium: 0 }, complete = { carbs: true, fat: true, fiber: true, sodium: true };
    for (const [id, grams] of recipe.ingredients) {
      const food = foodFor(id); if (!food) { for (const key of Object.keys(complete)) complete[key] = false; continue; }
      for (const [key, field] of [['carbs', 'carbs100'], ['fat', 'fat100'], ['fiber', 'fiber100'], ['sodium', 'sodium100']]) {
        if (Number.isFinite(food[field])) total[key] += food[field] * grams / 100; else complete[key] = false;
      }
    }
    return complete.carbs && complete.fat ? Object.fromEntries(Object.entries(total).filter(([key]) => complete[key])) : null;
  };
  const recipeMacroText = (recipe, factor = 1) => {
    const macros = recipeMacros(recipe); if (!macros) return '';
    return [['carbs', 'karbonhidrat', 'g'], ['fat', 'yağ', 'g'], ['fiber', 'lif', 'g'], ['sodium', 'sodyum', 'mg']].filter(([key]) => Number.isFinite(macros[key])).map(([key, label, unit]) => `${(macros[key] * factor).toLocaleString('tr-TR', { maximumFractionDigits: 1 })} ${unit} ${label}`).join(' · ');
  };

  function excluded(recipe) {
    const profile = state().profile;
    if (!profile) return false;
    if (profile.diet === 'vegan' && recipe.diet !== 'vegan') return true;
    if (profile.diet === 'vegetarian' && !['vegan', 'vegetarian'].includes(recipe.diet)) return true;
    if (profile.diet === 'pescatarian' && !['vegan', 'vegetarian', 'pescatarian'].includes(recipe.diet)) return true;
    const aliases = [
      [/sut|laktoz|kazein|peynir|yogurt/, 'dairy'], [/fistik|fistig|findik|badem|kuruyemis|ceviz|kaju|antep/, 'nuts'],
      [/gluten|bugday|arpa|cavdar|ekmek|colyak/, 'gluten'], [/yumurta|egg/, 'egg'],
      [/balik|ton baligi|somon|sardalya/, 'fish'], [/soya|soy|tofu/, 'soy']
    ];
    const avoid = String(profile.avoid || '').split(/[,;|]/).map(normalize).filter(Boolean);
    return avoid.some(term => {
      const match = aliases.find(([pattern]) => pattern.test(term));
      if (match && recipe.allergens.includes(match[1])) return true;
      if (recipe.allergens.some(allergen => normalize(allergen) === term)) return true;
      return recipe.ingredients.some(([id]) => {
        const food = foodFor(id);
        return food && [food.name, food.planName, ...food.terms].some(name => foodTermMatches(name, term));
      });
    });
  }
  const pantryHas = (id, pantry) => { const food = foodFor(id); return !!food && pantry.some(term => [food.name, food.planName, ...food.terms].some(name => foodTermMatches(name, term) || foodTermMatches(term, name))); };
  const pantryMatches = (recipe, pantry) => recipe.ingredients.filter(([id]) => pantryHas(id, pantry)).length;

  $('.leftcol').insertAdjacentHTML('beforeend', `
    <section class="home-flow" data-app-view="today" aria-labelledby="homeFlowTitle">
      <div class="home-flow-head"><div><span class="eyebrow">Günün akışı</span><h2 id="homeFlowTitle">Sade adımlar, düzenli takip</h2></div><span class="home-spark" aria-hidden="true">✳</span></div>
      <div class="home-flow-grid"><article class="home-next-card"><span class="mini-label">Sıradaki öğün</span><strong id="homeNextMeal">Öğün zamanını seçelim</strong><p id="homeNextMealNote">İlerlemene göre günün kalanını planla.</p><button class="secondary" data-focus-meal data-meal-category="other" id="homeNextMealAction" type="button">Öğün kaydı aç</button></article><article class="home-plan-card"><span class="mini-label">Bugünkü planın</span><strong id="homePlanTitle">Henüz günlük planın yok</strong><p id="homePlanNote">Tercih ve hedeflerine göre ücretsiz örnek oluştur.</p><button class="secondary" data-go-screen="plan" type="button">Planı görüntüle</button></article></div>
      <div class="home-week-strip"><span id="homeWeekCount">Bu hafta: henüz kayıt yok</span><div class="home-week-days" id="homeWeekDays" role="group" aria-label="Son yedi günün öğün kayıtları"></div><p class="home-week-average" id="homeWeekAverage" aria-live="polite">Haftalık ortalama, kayıtlar oluşunca gösterilir.</p><button class="text-action" data-go-screen="progress" type="button">Haftalık özeti gör →</button><button class="text-action" data-go-screen="recipes" type="button">Tariflere göz at →</button></div>
    </section>
    <section class="card habit-card" data-app-view="today">
      <div class="card-head"><div><h3>Günlük yaşam notları</h3><span class="subtle">İsteğe bağlı · kendi gözlemlerin</span></div><span class="tag">Bu cihazda</span></div>
      <form id="habitForm" class="habit-form">
        <label>Uyku <span class="subtle">saat</span><input class="field" id="habitSleep" type="number" min="0" max="24" step="0.5" placeholder="Örn. 7,5"></label>
        <label>Hareket <span class="subtle">dakika</span><input class="field" id="habitActivity" type="number" min="0" max="600" step="5" placeholder="Örn. 30"></label>
        <label>Açlık hissi <span class="subtle">1–5</span><select class="field" id="habitHunger"><option value="">Kaydetmek istemiyorum</option><option value="1">1 · Çok az</option><option value="2">2 · Az</option><option value="3">3 · Orta</option><option value="4">4 · Fazla</option><option value="5">5 · Çok fazla</option></select></label>
        <label>Ruh hâli<select class="field" id="habitMood"><option value="">Kaydetmek istemiyorum</option><option value="good">İyi</option><option value="neutral">Nötr</option><option value="low">Zor bir gün</option></select></label>
        <button class="secondary" type="submit">Günlük notları kaydet</button>
      </form><p class="estimate">Uyku, hareket ve his kayıtları sağlık ölçümü değildir. Doldurmadığın alanları boş bırakabilirsin.</p>
    </section>
    <section class="card recipe-card" data-app-view="recipes">
      <div class="card-head"><div><h3>Kolay tarifler</h3><span class="subtle">Çevrimdışı · yaklaşık değerler</span></div><span class="tag" id="recipeCount">24 tarif</span></div>
      <div class="recipe-controls"><input class="field" id="recipeSearch" type="search" placeholder="Tarif veya malzeme ara" aria-label="Tarif veya malzeme ara"><select class="field" id="recipeFilter" aria-label="Tarif türü"><option value="all">Tüm tarifler</option><option value="kahvalti">Kahvaltı</option><option value="ana">Ana öğün</option><option value="vegan">Bitkisel</option><option value="quick">15 dakika ve altı</option><option value="saved">Kaydettiklerim</option><option value="pantry">Evdekilerle tarifler</option></select></div>
      <form id="pantryForm" class="pantry-form"><label for="pantryInput">Evdeki malzemeler <span class="subtle">virgülle ayır</span></label><div><input class="field" id="pantryInput" maxlength="300" placeholder="Örn. nohut, domates, yoğurt"><button class="secondary" type="submit">Tarif bul</button></div><small>Yazdıklarından en az birini içeren tarifleri ve tarifte eksik kalan malzemeleri gösterir. Liste bu cihazda saklanır.</small></form>
      <section class="recipe-decision" aria-labelledby="recipeDecisionTitle"><div class="recipe-decision-copy"><span class="eyebrow">Karar vermek kolay</span><h3 id="recipeDecisionTitle">Bugün ne pişirsem?</h3><p>Mevcut arama, filtre, evdeki malzemeler ve beslenme tercihine uyan tariflerden birini seçelim.</p><button class="primary" id="pickRecipeBtn" type="button">Bana tarif seç</button></div><div id="recipeSuggestion" class="recipe-suggestion" aria-live="polite" hidden></div></section>
      <div class="recipe-grid" id="recipeGrid"></div><p class="estimate">Porsiyon ve besin değerleri USDA FoodData Central genel verileriyle hesaplanan tahminlerdir. Tarif ayrıntısında veri sürümü; tüm malzemelerde veri varsa karbonhidrat ve yağ toplamı da gösterilir. Yağ, marka ve pişirme farkı değişiklik yaratır. Alerjen eşleşmesi çapraz bulaşmayı veya ürün etiketini doğrulamaz.</p>
    </section>
    <section class="card habit-week-card" data-app-view="progress"><div class="card-head"><div><h3>Yaşam notlarının özeti</h3><span class="subtle">Son 7 gün · yalnızca doldurulan alanlar</span></div></div><div class="habit-week-summary" id="habitWeekSummary"></div><p class="estimate">Bu kayıtlar kilo veya beslenme sonucu hakkında tek başına çıkarım yaptırmaz.</p></section>
    <section class="card report-card" data-app-view="progress"><div class="card-head"><div><h3>Tarih aralığı raporu</h3><span class="subtle">Sadece gerçekten kaydedilen veriler</span></div><span aria-hidden="true">📊</span></div><div class="report-controls"><label>Başlangıç<input class="field" id="reportFrom" type="date"></label><label>Bitiş<input class="field" id="reportTo" type="date"></label><button class="secondary" id="reportRefresh" type="button">Raporu göster</button><button class="primary" id="reportExport" type="button">CSV indir</button></div><div id="reportSummary" class="report-summary" role="status" aria-live="polite"></div><p class="estimate">Öğün toplamı yalnızca kaydedilen öğünleri kapsar; eksik öğünler tamamlanmış gün gibi yorumlanmaz. CSV dosyası cihazında hazırlanır, uygulama sunucusuna gönderilmez. Dosya kişisel veriler içerebilir.</p></section>
  `);

  $('.rightcol').insertAdjacentHTML('beforeend', `
    <section class="card shopping-card" data-app-view="shopping"><div class="card-head"><div><h3>Alışveriş listem</h3><span class="subtle" id="shoppingCount">0 ürün</span></div><span>🛒</span></div>
      <form id="shoppingForm" class="shopping-form"><input class="field" id="shoppingName" maxlength="120" placeholder="Ürün ekle" required><input class="field" id="shoppingAmount" maxlength="40" placeholder="Miktar" aria-label="Miktar, isteğe bağlı"><button class="primary" type="submit">Ekle</button></form>
      <div class="shopping-list" id="shoppingList"></div><div class="data-actions"><button class="secondary tiny" id="clearCheckedShopping" type="button">Tamamlananları kaldır</button><button class="secondary tiny" id="clearShopping" type="button">Listeyi temizle</button></div>
      <p class="estimate">Tarifte “Alışveriş listesine ekle” seçeneği malzemeleri buraya ekler. Miktarları ve ürün adlarını düzenleyebilirsin.</p>
    </section>
  `);
  $('#waterTracker').insertAdjacentHTML('afterend', `<section class="card meal-balance-card" data-app-view="today" aria-labelledby="mealBalanceTitle"><div class="card-head"><div><h3 id="mealBalanceTitle">Kalan günün planı</h3><span class="subtle" id="mealBalanceSubtitle">Kayıtlarına göre tahmini dağılım</span></div><span class="meal-balance-icon" aria-hidden="true">✦</span></div><div id="mealBalance" class="meal-balance-content"></div></section>`);
  $('.food-picker').insertAdjacentHTML('afterend', `<div class="quick-foods" aria-label="Hızlı öğün ekleme"><div><strong>Hızlı ekle</strong><span class="subtle">Seçili öğün türüne eklenir</span></div><div class="quick-food-list"><button type="button" data-quick-food="egg" data-quick-grams="50">🥚 1 yumurta</button><button type="button" data-quick-food="banana" data-quick-grams="118">🍌 1 muz</button><button type="button" data-quick-food="plainYogurt" data-quick-grams="150">🥣 150 g yoğurt</button><button type="button" data-quick-food="oats" data-quick-grams="40">🌾 40 g yulaf</button><button type="button" data-quick-food="chickenBreast" data-quick-grams="100">🍗 100 g tavuk</button></div></div>`);
  $('.leftcol').insertAdjacentHTML('afterbegin', `<section class="card profile-summary-card" data-app-view="profile"><div class="card-head"><div><h3>Profilin ve hedeflerin</h3><span class="subtle">Kişisel ayarların</span></div><button class="secondary tiny" id="profileEditButton" type="button">Düzenle</button></div><div id="profileSummary"></div><p class="estimate">Öğün, tarif favorisi, alışveriş listesi ve günlük yaşam notların bu tarayıcıda saklanır. Hesap, parola kurtarma ve cihazlar arasında eşitleme yok. Tarayıcı depolaması silinirse veriler kaybolabilir; düzenli yedek al.</p></section>`);
  $('.profile-summary-card').insertAdjacentHTML('afterend', `<section class="card goal-journey-card" data-app-view="progress profile" aria-labelledby="goalJourneyTitle"><div class="card-head"><div><h3 id="goalJourneyTitle">Hedef yolculuğun</h3><span class="subtle" id="goalJourneySubtitle">Kayıtlarınla birlikte güncellenir</span></div><span class="goal-journey-icon" aria-hidden="true">↗</span></div><div id="goalJourney" class="goal-journey-content"></div></section>`);
  $('.profile-summary-card').after($('.home-flow'));

  $('.leftcol').insertAdjacentHTML('beforeend', `
    <section class="card profile-hub" data-app-view="profile"><div class="card-head"><div><h3>Uygulama alanları</h3><span class="subtle">İhtiyacın olan bölüme geç</span></div><span aria-hidden="true">✦</span></div><div class="hub-grid">
      <button type="button" data-go-screen="welcome"><span>👋</span><b>Başlangıç</b><small>Profilini kur ve kişiselleştir</small></button><button type="button" data-go-screen="assistant"><span>✦</span><b>Yerel asistan</b><small>Kayıtlarından öneri al</small></button><button type="button" data-go-screen="shopping"><span>🛒</span><b>Alışveriş listesi</b><small>Malzemelerini düzenle</small></button><button type="button" data-go-screen="notifications"><span>🔔</span><b>Hatırlatıcılar</b><small>Bu cihazda yerel bildirim</small></button><button type="button" data-go-screen="settings"><span>⚙️</span><b>Ayarlar</b><small>Görünüm ve veri seçenekleri</small></button><button type="button" data-go-screen="privacy"><span>🛡️</span><b>Gizlilik</b><small>Verilerin nerede saklanır?</small></button><button type="button" data-go-screen="help"><span>❔</span><b>Yardım</b><small>Sık sorulan sorular</small></button>
    </div></section>
    <section class="card utility-page" data-app-view="welcome"><div class="onboarding-art" aria-hidden="true"><span>🌿</span><span>🥗</span><span>✦</span></div><span class="eyebrow">Hoş geldin</span><h2>Beslenme düzenin, kendi ritminde.</h2><p>Hedeflerini tahmini olarak hesapla, yediklerini kaydet ve uygulanabilir bir örnek plan hazırla. Üyelik ve ücretli servis gerekmez.</p><div class="welcome-privacy-note"><b>Hesap açmadan kullan</b><span>Profilin ve kayıtların yalnızca bu cihazdaki tarayıcıda saklanır. Bu, çevrimdışı ve ücretsiz kullanım sağlar.</span></div><div class="utility-actions"><button class="primary" id="welcomeSetup" type="button">Profilimi kişiselleştir</button><button class="secondary" data-go-screen="privacy" type="button">Gizlilik bilgisi</button></div><p class="estimate">18 yaş ve üzeri yetişkinler içindir. Kalori ve besin değerleri tahmindir; sağlık durumlarında uzman görüşü al.</p></section>
    <section class="card utility-page" data-app-view="notifications"><div class="card-head"><div><h3>Yerel hatırlatıcı</h3><span class="subtle">İsteğe bağlı · bu cihazda</span></div><span aria-hidden="true">🔔</span></div><p>Seçtiğin saatte, uygulama bu cihazda açıksa öğün kaydı için bildirim gösterebilir. İşletim sistemi uygulamayı uykuya alırsa hatırlatma gecikebilir. Zamanlanmış bildirim hizmeti veya sunucu kullanılmaz.</p><form id="reminderForm" class="reminder-form"><label class="check-item"><input id="reminderEnabled" type="checkbox"> Günlük hatırlatıcıyı etkinleştir</label><label for="reminderTime">Saat</label><div class="reminder-row"><input id="reminderTime" class="field" type="time" value="19:00"><button class="primary" type="submit">Hatırlatıcıyı kaydet</button></div></form><div class="inline-status" id="reminderStatus" role="status" aria-live="polite">Hatırlatıcı kapalı.</div><p class="estimate">Bildirim izni yalnızca “Hatırlatıcıyı kaydet” düğmesine bastığında istenir. İzni daha sonra cihaz ayarlarından değiştirebilirsin.</p></section>
    <section class="card utility-page" data-app-view="settings"><div class="card-head"><div><h3>Ayarlar</h3><span class="subtle">Uygulamayı kendine göre düzenle</span></div><span aria-hidden="true">⚙️</span></div><div class="settings-list"><div><div><b>Görünüm</b><small>Aydınlık veya koyu tema</small></div><button class="secondary" id="settingsTheme" type="button">Görünümü değiştir</button></div><div><div><b>Hatırlatıcılar</b><small>Uygulama açıkken yerel bildirim</small></div><button class="secondary" data-go-screen="notifications" type="button">Düzenle</button></div><div class="tracking-setting"><fieldset><legend>Takip tercihleri</legend><label class="check-item"><input id="trackCalories" type="checkbox" checked> Kalori takibini göster</label><label class="check-item"><input id="trackProtein" type="checkbox" checked> Protein takibini göster</label><label class="check-item"><input id="trackWeight" type="checkbox" checked> Kilo takibini göster</label><small id="trackingStatus" role="status" aria-live="polite">Bu cihazdaki görünümü seç.</small></fieldset></div><div><div><b>Profil ve hedefler</b><small>Bilgilerini güncelle, hedefleri yeniden hesapla</small></div><button class="secondary" id="settingsProfile" type="button">Profili aç</button></div><div><div><b>Veri yedeği</b><small>Yedeği indir veya geri yükle</small></div><button class="secondary" id="settingsBackup" type="button">Yedek seçenekleri</button></div></div><p class="estimate">Bu uygulama hesabına bağlanmaz. Tema ve profil tercihleri bu cihazdaki tarayıcıda tutulur.</p></section>
    <section class="card utility-page" data-app-view="privacy"><div class="card-head"><div><h3>Gizlilik ve veri kullanımı</h3><span class="subtle">Açık ve anlaşılır bilgi</span></div><span aria-hidden="true">🛡️</span></div><div class="privacy-points"><article><b>Verilerin cihazında</b><p>Profil, öğün, kilo, su ve günlük notlar bu tarayıcının yerel depolamasında tutulur; uygulama kodu bunları uygulama sunucusuna göndermez.</p></article><article><b>Yedekleme senin kontrolünde</b><p>Şifreli yedek dosyası parolanla cihazında oluşturulur. Parola veya dosya uygulamaya gönderilmez. Tarayıcı verisini silmek yedeklenmemiş kayıtları silebilir.</p></article><article><b>İsteğe bağlı kaynak bağlantısı</b><p>USDA besin kaynağı bağlantısını açarsan yalnızca aranan genel gıda adı o dış siteye gider. Reklam veya analiz kodu yoktur.</p></article><article><b>Barındırma bilgisi</b><p>GitHub Pages, ziyaret isteklerinde IP adresini güvenlik amacıyla kaydedebilir. Uygulama günlüklerini kişisel profilinle eşleştirmez.</p></article></div><div class="utility-actions"><a class="secondary" href="./gizlilik.html">Ayrıntılı gizlilik metnini aç</a><button class="secondary" data-go-screen="settings" type="button">Ayarlar</button></div></section>
    <section class="card utility-page" data-app-view="help"><div class="card-head"><div><h3>Yardım ve kullanım</h3><span class="subtle">Kısa yanıtlar</span></div><span aria-hidden="true">❔</span></div><details class="help-item"><summary>Uygulamaya nasıl başlarım?</summary><p>Başlangıç bölümünden yaş, boy, kilo ve hareket düzeyini gir. E-posta veya hesap gerekmez; bilgiler bu tarayıcıda kalır.</p></details><details class="help-item"><summary>Kalori ve protein değerleri kesin mi?</summary><p>Hayır. Hedefler bir denklem ve hareket varsayımına dayanır; öğün değerleri genel gıda verisi ve porsiyon tahminidir. USDA Foundation Foods’un ölçülmüş örnek kayıtları da gerçek ürünle bire bir aynı olmayabilir. Kullanılan veri sürümü gıda ayrıntısında görünür; ürün etiketi ve tartılmış miktar daha doğrudur.</p></details><details class="help-item"><summary>Telefon değiştirirsem kayıtlarım ne olur?</summary><p>Kayıtları eski cihazda şifreli yedekle, yeni cihazda aynı parolayla geri yükle. Parolayı unutursan şifreli yedeği açmak mümkün değildir.</p></details><details class="help-item"><summary>Hatırlatıcı uygulama kapalıyken çalışır mı?</summary><p>Garanti edilmez. Uygulama sunucu kullanmaz; işletim sistemi tarayıcıyı uykuya alabilir. Bildirimler ancak bu cihazın izinleri uygunsa ve uygulama etkin durumdaysa gösterilebilir.</p></details><details class="help-item"><summary>Alerjiler tariflerde nasıl ele alınır?</summary><p>Yazdığın kaçınılan gıda adları eşleştirilerek tarif filtrelenir. Bu, ürün etiketini veya çapraz bulaşmayı doğrulamaz; alerji varsa malzeme ve etiketleri ayrıca kontrol et.</p></details><div class="utility-actions"><button class="secondary" data-go-screen="privacy" type="button">Gizlilik bilgisi</button><button class="secondary" data-go-screen="welcome" type="button">Başlangıca dön</button></div></section>
  `);

  $('.profile-hub').insertAdjacentHTML('afterend', `<section class="card utility-page assistant-page" data-app-view="assistant"><div class="card-head"><div><h3>Yerel beslenme asistanı</h3><span class="subtle">Türkçe · çevrimdışı · bu cihazda</span></div><span aria-hidden="true">✦</span></div><p>Asistanı ilk kez kullanırken açıkça etkinleştirmen gerekir. Etkinleştirince profilin, seçili gün kayıtların, evdeki malzeme listesi ve tarif kataloğu yalnızca bu cihazda değerlendirilir. Hiçbir veri harici servise gönderilmez; sohbet geçmişi saklanmaz.</p><div class="assistant-notice"><b>Tahmini ve sınırlı bir yardımcıdır.</b><span>Tıbbi tanı, tedavi, ilaç önerisi veya güvenli olmayan kalori hedefi vermez. Özel sağlık durumunda sağlık uzmanına danış.</span></div><div class="assistant-prompts"><button type="button" data-assistant-prompt="Bugün protein hedefime ne kadar kaldı?">Protein durumum</button><button type="button" data-assistant-prompt="Bugünümün özeti nedir?">Günlük özet</button><button type="button" data-assistant-prompt="Evdeki malzemelerle tarif öner">Evdekilerle tarif</button><button type="button" data-assistant-prompt="250 ml su eklemek istiyorum">250 ml su öner</button><button type="button" data-assistant-prompt="Bana günlük plan oluştur">Plan öner</button><button type="button" data-assistant-prompt="Bana haftalık plan oluştur">Haftalık plan</button></div><form id="assistantForm" class="assistant-form"><label for="assistantInput">Ne yapmak istiyorsun?</label><div><input class="field" id="assistantInput" maxlength="280" placeholder="Örn. Bugün protein hedefime ne kadar kaldı?" autocomplete="off"><button class="primary" type="submit">Sor</button></div></form><div id="assistantReply" class="assistant-reply" role="status" aria-live="polite">Asistan kapalı. Kayıtlarını kullanmasına izin vermek için aşağıdaki düğmeye dokun.</div><div id="assistantActions" class="assistant-actions"></div><div class="utility-actions"><button class="secondary tiny" id="assistantClear" type="button">Bu ekranı temizle</button><button class="secondary tiny" id="assistantToggle" type="button">Asistanı etkinleştir</button></div><p class="estimate">Öğün kaydı için tek besin ve gram miktarı yaz: “150 g yoğurt öğün kaydet”. Asistan kapalıyken kayıtların değerlendirilmez. Kayıt veya plan oluşturan düğmeler açıkça onay ister; onay bekleyen işlem gün değişirse iptal edilir.</p></section>`);

  const helpPanel = document.querySelector('[data-app-view="help"]');
  if (helpPanel) {
    const helpSearch = document.createElement('label'); helpSearch.className = 'help-search'; helpSearch.innerHTML = '<span>Yardımda ara</span><input class="field" id="helpSearchInput" type="search" placeholder="Örn. yedek, alerji, hedef" aria-label="Yardım konularında ara">';
    const helpEmpty = document.createElement('p'); helpEmpty.className = 'empty'; helpEmpty.textContent = 'Bu ifadeyle eşleşen yardım başlığı yok.'; helpEmpty.hidden = true;
    helpPanel.insertBefore(helpSearch, helpPanel.querySelector('details')); helpPanel.insertBefore(helpEmpty, helpPanel.querySelector('details'));
    $('#helpSearchInput').addEventListener('input', () => {
      const query = normalize($('#helpSearchInput').value.trim()), items = [...helpPanel.querySelectorAll('details.help-item')]; let visible = 0;
      for (const item of items) { const show = !query || normalize(item.textContent).includes(query); item.hidden = !show; if (show) visible++; }
      helpEmpty.hidden = visible > 0;
    });
  }

  function renderRecipes() {
    const grid = $('#recipeGrid'), query = normalize($('#recipeSearch').value.trim()), filter = $('#recipeFilter').value, pantry = (state().pantryItems || []).map(normalize).filter(Boolean);
    if (document.activeElement !== $('#pantryInput')) $('#pantryInput').value = (state().pantryItems || []).join(', ');
    const visible = recipes.filter(recipe => {
      if (excluded(recipe)) return false;
      if (filter === 'quick' && recipe.minutes > 15) return false;
      if (filter === 'saved' && !(state().savedRecipes || []).includes(recipe.id)) return false;
      if (filter === 'vegan' && recipe.diet !== 'vegan') return false;
      if (filter === 'pantry' && (!pantry.length || !recipe.ingredients.some(([id]) => { const food = foodFor(id); return food && pantry.some(term => [food.name, food.planName, ...food.terms].some(name => normalize(name).includes(term) || term.includes(normalize(name)))); }))) return false;
      if (!['all', 'quick', 'saved', 'vegan', 'pantry'].includes(filter) && filter !== recipe.type) return false;
      const searchText = normalize(recipe.name + ' ' + recipe.ingredients.map(([id]) => foodFor(id)?.name || '').join(' '));
      return !query || searchText.includes(query);
    }).sort((a, b) => filter !== 'pantry' ? 0 : pantryMatches(b, pantry) - pantryMatches(a, pantry));
    $('#recipeCount').textContent = `${visible.length} tarif`;
    grid.replaceChildren();
    $('#pickRecipeBtn').disabled = !visible.length;
    if (suggestedRecipeId && !visible.some(recipe => recipe.id === suggestedRecipeId)) { suggestedRecipeId = null; $('#recipeSuggestion').hidden = true; }
    if (!visible.length) {
      suggestedRecipeId = null; $('#recipeSuggestion').hidden = true;
      const empty = document.createElement('div'); empty.className = 'empty';
      empty.textContent = filter === 'pantry' && !pantry.length ? 'Önce evdeki malzemeleri yazıp “Tarif bul” düğmesine bas.' : state().profile && (state().profile.avoid || state().profile.diet !== 'none') ? 'Tercih ve kaçındığın gıdalara uygun tarif bulunamadı. Profil ayarlarını gözden geçirebilirsin.' : 'Eşleşen tarif bulunamadı.';
      grid.append(empty); return;
    }
    for (const recipe of visible) {
      const factor = portions[recipe.id] || 1, total = recipeTotal(recipe), card = document.createElement('article');
      card.className = 'recipe-tile'; card.dataset.recipe = recipe.id;
      const ingredients = recipe.ingredients.map(([id, grams]) => `${foodFor(id)?.planName || foodFor(id)?.name || id} ${Math.round(grams * factor)} g`);
      const macroText = recipeMacroText(recipe, factor);
      const favorite = (state().savedRecipes || []).includes(recipe.id);
      const pantryNote = filter === 'pantry' ? `<p class="estimate pantry-match">Evinde var: ${esc(recipe.ingredients.filter(([id]) => pantryHas(id, pantry)).map(([id]) => foodFor(id)?.planName || foodFor(id)?.name || id).join(', '))}<br>Tarif için gereken diğer malzemeler: ${esc(recipe.ingredients.filter(([id]) => !pantryHas(id, pantry)).map(([id]) => foodFor(id)?.planName || foodFor(id)?.name || id).join(', ') || 'Yazdıkların yeterli görünüyor')}</p>` : '';
      card.innerHTML = `<div class="recipe-photo-wrap"><img class="recipe-photo" src="./${recipe.image}" alt="${esc(recipe.name)} için özgün yemek çizimi" loading="lazy" decoding="async" width="800" height="500"><span class="recipe-time">${recipe.minutes} dk</span></div><div class="recipe-body"><div class="recipe-title"><span class="recipe-emoji" aria-hidden="true">${recipe.emoji}</span><div><strong>${esc(recipe.name)}</strong><small>${recipe.type === 'kahvalti' ? 'Kahvaltı' : recipe.type === 'vegan' ? 'Bitkisel' : 'Ana öğün'} · ${recipe.diet === 'vegan' ? 'Vegan' : recipe.diet === 'vegetarian' ? 'Vejetaryen' : recipe.diet === 'pescatarian' ? 'Pesketaryen' : 'Genel'}</small></div><button class="icon-btn recipe-favorite" data-recipe="${recipe.id}" type="button" aria-label="${favorite ? 'Kaydedilenlerden çıkar' : 'Tarifi kaydet'}" aria-pressed="${favorite}">${favorite ? '★' : '☆'}</button></div><div class="recipe-nutrition"><span class="recipe-calories">~${Math.round(total.kcal * factor)} kcal</span> <span>·</span> <span class="recipe-protein">~${(total.protein * factor).toFixed(1)} g protein</span> <span>·</span> ${factor.toLocaleString('tr-TR')} porsiyon</div>${macroText ? `<small class="recipe-macros">Tahmini makrolar: ${esc(macroText)}</small>` : ''}${pantryNote}<label class="portion-control">Porsiyon <select class="field" data-portion="${recipe.id}"><option value="0.5" ${factor === .5 ? 'selected' : ''}>½</option><option value="1" ${factor === 1 ? 'selected' : ''}>1</option><option value="1.5" ${factor === 1.5 ? 'selected' : ''}>1½</option><option value="2" ${factor === 2 ? 'selected' : ''}>2</option><option value="3" ${factor === 3 ? 'selected' : ''}>3</option></select></label><div class="recipe-actions"><button class="secondary tiny recipe-detail" data-recipe="${recipe.id}" type="button">Tarif ayrıntısı</button><button class="primary tiny recipe-add-meal" data-recipe="${recipe.id}" type="button">Öğüne ekle</button></div></div>`;
      grid.append(card);
    }
    grid.querySelectorAll('[data-portion]').forEach(select => select.addEventListener('change', () => { portions[select.dataset.portion] = Number(select.value); renderRecipes(); }));
    grid.querySelectorAll('.recipe-favorite').forEach(button => button.addEventListener('click', () => {
      const data = state(), id = button.dataset.recipe; data.savedRecipes = data.savedRecipes || [];
      data.savedRecipes = data.savedRecipes.includes(id) ? data.savedRecipes.filter(item => item !== id) : [...data.savedRecipes, id];
      if (app.save()) renderRecipes();
    }));
    grid.querySelectorAll('.recipe-add-meal').forEach(button => button.addEventListener('click', () => openRecipeMealConfirmation(button.dataset.recipe)));
    grid.querySelectorAll('.recipe-add-shopping').forEach(button => button.addEventListener('click', () => openRecipeShoppingConfirmation(button.dataset.recipe)));
    grid.querySelectorAll('.recipe-detail').forEach(button => button.addEventListener('click', () => showRecipeDetail(button.dataset.recipe)));
  }

  function renderRecipeSuggestion(id) {
    const recipe = recipes.find(item => item.id === id), panel = $('#recipeSuggestion');
    if (!recipe || !panel) return;
    const factor = portions[recipe.id] || 1, total = recipeTotal(recipe);
    const pantry = (state().pantryItems || []).map(normalize).filter(Boolean);
    const present = recipe.ingredients.filter(([foodId]) => pantryHas(foodId, pantry)).map(([foodId]) => foodFor(foodId)?.planName || foodFor(foodId)?.name || foodId);
    const missing = recipe.ingredients.filter(([foodId]) => !pantryHas(foodId, pantry)).map(([foodId]) => foodFor(foodId)?.planName || foodFor(foodId)?.name || foodId);
    panel.hidden = false;
    panel.innerHTML = `<div class="suggestion-top"><img src="./${recipe.image}" alt="" width="120" height="90"><div><span class="eyebrow">${recipe.minutes} dk · ${factor.toLocaleString('tr-TR')} porsiyon</span><h4>${esc(recipe.name)}</h4><p>Yaklaşık ${Math.round(total.kcal * factor)} kcal · ${(total.protein * factor).toFixed(1)} g protein</p></div></div>${pantry.length ? `<p class="suggestion-pantry"><b>Evde var:</b> ${esc(present.join(', ') || 'Eşleşen malzeme yok')}<br><b>Eksik olabilir:</b> ${esc(missing.join(', ') || 'Malzemeler tamam görünüyor')}</p>` : ''}<p class="suggestion-note">Seçim, şu anki tarif filtrelerine göre yapıldı. Besin değerleri tahminidir; alerji durumunda ürün etiketini ayrıca kontrol et.</p><div class="suggestion-actions"><button class="secondary" type="button" data-suggestion-again>Başka öner</button><button class="secondary" type="button" data-suggestion-detail>Tarifi aç</button><button class="primary" type="button" data-suggestion-meal>Öğüne ekle</button></div>`;
    panel.querySelector('[data-suggestion-again]').addEventListener('click', chooseRecipeSuggestion);
    panel.querySelector('[data-suggestion-detail]').addEventListener('click', () => showRecipeDetail(recipe.id));
    panel.querySelector('[data-suggestion-meal]').addEventListener('click', () => openRecipeMealConfirmation(recipe.id));
  }

  function chooseRecipeSuggestion() {
    const cards = [...$('#recipeGrid').querySelectorAll('.recipe-tile')];
    const ids = cards.map(card => card.dataset.recipe).filter(id => recipes.some(recipe => recipe.id === id));
    if (!ids.length) { app.toast('Bu filtrede önerilebilecek tarif bulunamadı.'); return; }
    const alternatives = ids.filter(id => id !== suggestedRecipeId);
    const pool = alternatives.length ? alternatives : ids;
    if (ids.length === 1 && suggestedRecipeId) app.toast('Bu aramada tek uygun tarif var.');
    suggestedRecipeId = pool[Math.floor(Math.random() * pool.length)];
    renderRecipeSuggestion(suggestedRecipeId);
  }

  function showRecipeDetail(id) {
    const recipe = recipes.find(item => item.id === id), dialog = $('#recipeDetailDialog');
    if (!recipe || !dialog) return;
    const factor = portions[recipe.id] || 1, total = recipeTotal(recipe), macroText = recipeMacroText(recipe, factor);
    $('#recipeDetailContent').innerHTML = `<img class="recipe-detail-photo" src="./${recipe.image}" alt="${esc(recipe.name)} için özgün yemek çizimi" width="800" height="500"><div class="recipe-detail-heading"><div><span class="eyebrow">${recipe.minutes} dakikada · ${recipe.diet === 'vegan' ? 'Bitkisel' : recipe.diet === 'vegetarian' ? 'Vejetaryen' : recipe.diet === 'pescatarian' ? 'Pesketaryen' : 'Genel tarif'}</span><h2 id="recipeDetailTitle">${esc(recipe.name)}</h2></div><strong><span class="recipe-calories">~${Math.round(total.kcal * factor)} kcal</span><br><span class="recipe-protein">~${(total.protein * factor).toFixed(1)} g protein</span></strong></div><p class="estimate">${factor.toLocaleString('tr-TR')} porsiyon · USDA genel kayıtları ve yaklaşık gram miktarlarıyla hesaplanmıştır. Kaynak sürümleri: ${[...new Set(recipe.ingredients.map(([foodId]) => foodDatasetLabel(foodFor(foodId))))].map(esc).join(' · ')}.${macroText ? ` Tahmini makrolar: ${esc(macroText)}.` : ' Bazı malzemelerin ek makro verisi bulunmadığı için tarif makro toplamı gösterilmiyor.'}</p><h3>Malzemeler</h3><ul class="recipe-detail-ingredients">${recipe.ingredients.map(([foodId, grams]) => `<li><span>${esc(foodFor(foodId)?.planName || foodFor(foodId)?.name || foodId)}</span><b>${Math.round(grams * factor)} g</b></li>`).join('')}</ul><h3>Hazırlanışı</h3><ol class="recipe-detail-steps">${recipe.steps.map(step => `<li>${esc(step)}</li>`).join('')}</ol><p class="notice">Alerjen eşleşmesi çapraz bulaşmayı veya ürün etiketini doğrulamaz. Kullandığın ürünlerin etiketini ayrıca kontrol et.</p>`;
    $('#recipeDetailAdd').dataset.recipe = recipe.id;
    $('#recipeDetailShop').dataset.recipe = recipe.id;
    dialog.showModal();
  }

  function openRecipeMealConfirmation(id) {
    const recipe = recipes.find(item => item.id === id);
    if (!recipe || excluded(recipe)) { app.toast('Bu tarif güncel beslenme tercihlerine uygun görünmüyor.'); return; }
    const date = app.getSelectedDate(), factor = portions[recipe.id] || 1, total = recipeTotal(recipe), data = state();
    const entries = Array.isArray(data.days?.[date]) ? data.days[date] : [];
    const known = entries.filter(item => !item.unknown && !item.requiresConfirm && Number.isFinite(Number(item.kcal)) && Number.isFinite(Number(item.protein)));
    const missing = entries.length - known.length, meal = {
      name: `${recipe.name} · ${factor.toLocaleString('tr-TR')} porsiyon`,
      kcal: Math.round(total.kcal * factor), protein: +(total.protein * factor).toFixed(1),
      category: recipe.type === 'kahvalti' ? 'breakfast' : 'lunch', emoji: recipe.emoji, approx: true, requiresConfirm: false,
      assumption: `Tarif porsiyonu yaklaşık ${factor.toLocaleString('tr-TR')}; malzemeler: ${recipe.ingredients.map(([foodId, grams]) => `${foodFor(foodId)?.planName || foodId} ${Math.round(grams * factor)} g`).join(', ')}. Pişirme yağı, marka ve tarif farkı dahil değil.`,
      source: [...new Set(recipe.ingredients.map(([foodId]) => foodSourceLabel(foodFor(foodId))))].join(' · ') + ' · bileşen toplamı ve yaklaşık gramlar.'
    };
    const tracking = data.trackingPreferences || {};
    const knownKcal = Math.round(known.reduce((sum, item) => sum + Number(item.kcal), 0));
    const knownProtein = Math.round(known.reduce((sum, item) => sum + Number(item.protein), 0));
    const dateLabel = new Date(`${date}T12:00:00`).toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long' });
    const value = (visible, current, add, unit) => visible === false ? 'Ayarlarında kapalı' : `~${current.toLocaleString('tr-TR')} → ~${(current + add).toLocaleString('tr-TR')} ${unit}`;
    $('#recipeAddSummary').innerHTML = `<span class="eyebrow">${esc(dateLabel)} · seçili gün</span><h2 id="recipeAddConfirmTitle">${esc(recipe.name)}</h2><p>${factor.toLocaleString('tr-TR')} porsiyon · değerler yaklaşık</p><div class="recipe-add-nutrition"><div><span>Tarif</span><b>~${meal.kcal.toLocaleString('tr-TR')} kcal</b><small>~${meal.protein.toLocaleString('tr-TR')} g protein</small></div><div><span>Bu günün toplamı</span><b>${esc(value(tracking.calories, knownKcal, meal.kcal, 'kcal'))}</b><small>${esc(value(tracking.protein, knownProtein, meal.protein, 'g protein'))}</small></div></div><p class="estimate">${entries.length} mevcut öğün kaydı${missing ? ` · ${missing} kayıtta besin değeri bilinmiyor ve toplama dahil değil` : ''}</p><h3>Porsiyon içeriği</h3><ul class="recipe-add-ingredients">${recipe.ingredients.map(([foodId, grams]) => `<li>${esc(foodFor(foodId)?.planName || foodFor(foodId)?.name || foodId)} <b>${Math.round(grams * factor)} g</b></li>`).join('')}</ul><p class="notice">Tarif, seçili güne öğün olarak kaydedilecek. Ürün markası ve hazırlama biçimi gerçek değerleri değiştirebilir.</p>`;
    pendingRecipeAddition = { date, recipeId: recipe.id, meal };
    $('#recipeAddConfirmDialog').showModal();
  }

  function shoppingGrams(value) {
    const match = String(value || '').trim().match(/^(\d+(?:[.,]\d+)?)\s*(?:g|gr|gram)?$/i);
    return match ? Number(match[1].replace(',', '.')) : null;
  }

  function openRecipeShoppingConfirmation(id) {
    const recipe = recipes.find(item => item.id === id);
    if (!recipe || excluded(recipe)) { app.toast('Bu tarif güncel beslenme tercihlerine uygun görünmüyor.'); return; }
    const factor = portions[recipe.id] || 1, list = state().shoppingList || [], lines = recipe.ingredients.map(([foodId, grams]) => {
      const key = `food-${foodId}`, item = list.find(row => row.id === key), amount = Math.round(grams * factor), current = item ? shoppingGrams(item.amount) : null;
      return { food: foodFor(foodId), key, amount, item, current, total: current == null ? null : Math.round(current + amount) };
    });
    $('#recipeShoppingSummary').innerHTML = `<span class="eyebrow">${factor.toLocaleString('tr-TR')} porsiyon · alışveriş listesi</span><h2 id="recipeShoppingTitle">${esc(recipe.name)}</h2><p>Malzemeler listene eklenmeden önce miktarları gözden geçir.</p><ul class="recipe-add-ingredients">${lines.map(line => `<li><span>${esc(line.food?.planName || line.food?.name || line.key)}</span><b>${line.item ? line.current == null ? `${esc(line.item.amount || 'Miktar belirsiz')} korunur · + ${line.amount} g ayrı satır` : `${Math.round(line.current)} g + ${line.amount} g = ${line.total} g` : `${line.amount} g · yeni satır`}</b></li>`).join('')}</ul><p class="notice">Listede aynı malzeme gram cinsindeyse miktar birleştirilir. Birimi farklıysa mevcut satır korunur ve gram miktarı ayrı eklenir.</p>`;
    pendingRecipeShopping = { recipeId: recipe.id, factor, snapshot: JSON.stringify(list) };
    $('#recipeShoppingConfirmDialog').showModal();
  }

  function buildRecipeShoppingList(recipe, factor, currentList) {
    const next = JSON.parse(JSON.stringify(currentList)), stamp = Date.now();
    recipe.ingredients.forEach(([foodId, grams], index) => {
      const food = foodFor(foodId); if (!food) return;
      const key = `food-${foodId}`, amount = Math.round(grams * factor), existing = next.find(item => item.id === key), current = existing ? shoppingGrams(existing.amount) : null;
      if (existing && current != null) { existing.amount = `${Math.round(current + amount)} g`; existing.checked = false; }
      else next.push({ id: existing ? `${key}-separate-${stamp}-${index}` : key, name: food.planName || food.name, amount: `${amount} g`, checked: false });
    });
    return next;
  }

  document.body.insertAdjacentHTML('beforeend', `<dialog class="detail-dialog" id="recipeDetailDialog" aria-labelledby="recipeDetailTitle"><div class="detail-dialog-head"><span class="eyebrow">Tarif ayrıntısı</span><button class="icon-btn dialog-close" type="button" aria-label="Tarif ayrıntısını kapat">×</button></div><div id="recipeDetailContent"></div><div class="detail-dialog-actions"><button class="secondary" id="recipeDetailShop" type="button">Alışveriş listesine ekle</button><button class="primary" id="recipeDetailAdd" type="button">Öğüne ekle</button></div></dialog><dialog class="detail-dialog recipe-add-confirm-dialog" id="recipeAddConfirmDialog" aria-labelledby="recipeAddConfirmTitle"><div class="detail-dialog-head"><span class="eyebrow">Öğünü gözden geçir</span><button class="icon-btn recipe-add-cancel" type="button" aria-label="Öğün eklemeyi iptal et">×</button></div><div id="recipeAddSummary" aria-live="polite"></div><div class="detail-dialog-actions"><button class="secondary recipe-add-cancel" type="button">Vazgeç</button><button class="primary" id="confirmRecipeAdd" type="button">Bu öğünü kaydet</button></div></dialog><dialog class="detail-dialog recipe-add-confirm-dialog" id="recipeShoppingConfirmDialog" aria-labelledby="recipeShoppingTitle"><div class="detail-dialog-head"><span class="eyebrow">Alışveriş listesini gözden geçir</span><button class="icon-btn recipe-shopping-cancel" type="button" aria-label="Listeye eklemeyi iptal et">×</button></div><div id="recipeShoppingSummary" aria-live="polite"></div><div class="detail-dialog-actions"><button class="secondary recipe-shopping-cancel" type="button">Vazgeç</button><button class="primary" id="confirmRecipeShopping" type="button">Malzemeleri listeye ekle</button></div></dialog><dialog class="detail-dialog meal-detail-dialog" id="mealDetailDialog" aria-labelledby="mealDetailTitle"><div class="detail-dialog-head"><span class="eyebrow">Öğün ayrıntısı</span><button class="icon-btn meal-dialog-close" type="button" aria-label="Öğün ayrıntısını kapat">×</button></div><div id="mealDetailContent"></div></dialog>`);
  $('#recipeDetailDialog').addEventListener('click', event => { if (event.target === $('#recipeDetailDialog')) $('#recipeDetailDialog').close(); });
  $('.dialog-close').addEventListener('click', () => $('#recipeDetailDialog').close());
  $('#recipeDetailAdd').addEventListener('click', () => { const button = $('#recipeDetailAdd'); $('#recipeDetailDialog').close(); openRecipeMealConfirmation(button.dataset.recipe); });
  $('#recipeDetailShop').addEventListener('click', () => { const button = $('#recipeDetailShop'); $('#recipeDetailDialog').close(); openRecipeShoppingConfirmation(button.dataset.recipe); });
  document.querySelectorAll('.recipe-shopping-cancel').forEach(button => button.addEventListener('click', () => { pendingRecipeShopping = null; $('#recipeShoppingConfirmDialog').close(); }));
  $('#recipeShoppingConfirmDialog').addEventListener('click', event => { if (event.target === $('#recipeShoppingConfirmDialog')) { pendingRecipeShopping = null; $('#recipeShoppingConfirmDialog').close(); } });
  $('#confirmRecipeShopping').addEventListener('click', () => {
    const pending = pendingRecipeShopping; pendingRecipeShopping = null; $('#recipeShoppingConfirmDialog').close();
    if (!pending) return;
    const recipe = recipes.find(item => item.id === pending.recipeId), currentList = state().shoppingList || [];
    if (!recipe || excluded(recipe)) { app.toast('Beslenme tercihin değişti; malzemeler eklenmedi.'); return; }
    if (JSON.stringify(currentList) !== pending.snapshot) { app.toast('Alışveriş listen değişti. Tarifi yeniden açıp güncel miktarları gözden geçir.'); return; }
    const previous = JSON.parse(JSON.stringify(currentList)), next = buildRecipeShoppingList(recipe, pending.factor, currentList);
    if (next.length > 500) { app.toast('Alışveriş listesi 500 ürün sınırına ulaştı; değişiklik yapılmadı.'); return; }
    state().shoppingList = next;
    if (!app.save()) return;
    const savedSnapshot = JSON.stringify(state().shoppingList);
    window.dispatchEvent(new CustomEvent('iyibeslen:data-changed')); app.setScreen('shopping');
    app.toast('Tarif malzemeleri alışveriş listene eklendi', { label: 'Geri al', run: () => {
      if (JSON.stringify(state().shoppingList || []) !== savedSnapshot) { app.toast('Alışveriş listesinde yeni değişiklikler var; geri alma mevcut listeyi korudu.'); return; }
      state().shoppingList = previous;
      if (app.save()) { window.dispatchEvent(new CustomEvent('iyibeslen:data-changed')); app.setScreen('shopping'); app.toast('Tarif malzemeleri geri alındı'); }
    }});
  });
  document.querySelectorAll('.recipe-add-cancel').forEach(button => button.addEventListener('click', () => { pendingRecipeAddition = null; $('#recipeAddConfirmDialog').close(); }));
  $('#recipeAddConfirmDialog').addEventListener('click', event => { if (event.target === $('#recipeAddConfirmDialog')) { pendingRecipeAddition = null; $('#recipeAddConfirmDialog').close(); } });
  $('#confirmRecipeAdd').addEventListener('click', () => {
    const pending = pendingRecipeAddition; pendingRecipeAddition = null; $('#recipeAddConfirmDialog').close();
    if (!pending) return;
    const recipe = recipes.find(item => item.id === pending.recipeId);
    if (app.getSelectedDate() !== pending.date) { app.toast('Seçili gün değişti; tarif eklenmedi. Doğru gün için yeniden başlat.'); return; }
    if (!recipe || excluded(recipe)) { app.toast('Beslenme tercihin değişti; bu tarif eklenmedi.'); return; }
    const data = state(), previous = Array.isArray(data.days?.[pending.date]) ? [...data.days[pending.date]] : null;
    if (!app.saveMeal(pending.meal)) return;
    const savedState = JSON.stringify(state().days?.[pending.date] || []);
    app.setScreen('today'); window.dispatchEvent(new CustomEvent('iyibeslen:data-changed'));
    app.toast('Tarif seçili güne eklendi · yaklaşık değer', { label: 'Geri al', run: () => {
      if (JSON.stringify(state().days?.[pending.date] || []) !== savedState) { app.toast('Bu güne yeni değişiklikler yapıldığı için tarif kaydı silinmedi.'); return; }
      if (previous) state().days[pending.date] = previous; else delete state().days[pending.date];
      if (app.save()) { app.render(); window.dispatchEvent(new CustomEvent('iyibeslen:data-changed')); app.toast('Tarif kaydı geri alındı'); }
    }});
  });
  $('.meal-dialog-close').addEventListener('click', () => $('#mealDetailDialog').close());
  $('#mealDetailDialog').addEventListener('click', event => { if (event.target === $('#mealDetailDialog')) $('#mealDetailDialog').close(); });

  function renderShoppingList() {
    const data = state(); data.shoppingList = data.shoppingList || [];
    const list = $('#shoppingList'); list.replaceChildren();
    $('#shoppingCount').textContent = `${data.shoppingList.filter(item => !item.checked).length} ürün kaldı`;
    $('#clearCheckedShopping').disabled = !data.shoppingList.some(item => item.checked);
    $('#clearShopping').disabled = data.shoppingList.length === 0;
    $('#shoppingForm button[type="submit"]').disabled = data.shoppingList.length >= 500;
    if (!data.shoppingList.length) { const empty = document.createElement('div'); empty.className = 'empty'; empty.textContent = 'Listen boş. Tariflerden malzeme ekleyebilir veya ürün yazabilirsin.'; list.append(empty); }
    data.shoppingList.forEach((item, index) => {
      const row = document.createElement('div'); row.className = 'shopping-row' + (item.checked ? ' is-checked' : '');
      row.innerHTML = `<input type="checkbox" data-shopping-check="${index}" aria-label="${esc(item.name)} alındı" ${item.checked ? 'checked' : ''}><input class="field shopping-item-name" data-shopping-name="${index}" aria-label="Ürün adı" maxlength="120" value="${esc(item.name)}"><input class="field shopping-item-amount" data-shopping-amount="${index}" aria-label="Miktar" maxlength="40" value="${esc(item.amount || '')}"><button class="icon-btn" data-shopping-delete="${index}" type="button" aria-label="${esc(item.name)} ürününü sil">×</button>`;
      list.append(row);
    });
    list.querySelectorAll('[data-shopping-check]').forEach(input => input.addEventListener('change', () => { data.shoppingList[Number(input.dataset.shoppingCheck)].checked = input.checked; if (app.save()) renderShoppingList(); }));
    list.querySelectorAll('[data-shopping-delete]').forEach(button => button.addEventListener('click', () => { const previous = JSON.parse(JSON.stringify(data.shoppingList)); data.shoppingList.splice(Number(button.dataset.shoppingDelete), 1); if (app.save()) { renderShoppingList(); app.toast('Ürün listeden kaldırıldı', { label: 'Geri al', run: () => { state().shoppingList = previous; if (app.save()) { renderShoppingList(); app.toast('Ürün geri eklendi'); } } }); } }));
    list.querySelectorAll('[data-shopping-name],[data-shopping-amount]').forEach(input => input.addEventListener('change', () => {
      const index = Number(input.dataset.shoppingName ?? input.dataset.shoppingAmount), item = data.shoppingList[index]; if (!item) return;
      if (input.hasAttribute('data-shopping-name')) { const value = input.value.trim(); if (!value) { renderShoppingList(); app.toast('Ürün adı boş bırakılamaz'); return; } item.name = value; }
      else item.amount = input.value.trim().slice(0, 40);
      if (app.save()) renderShoppingList();
    }));
  }

  function renderPlanFreshness() {
    const result = $('#planResult'), button = $('#addPlanShopping'), data = state(), plan = data.lastPlan;
    result.querySelector('.plan-stale-notice')?.remove();
    if (!plan) { result.replaceChildren(); button.hidden = true; return; }
    const currentSignature = app.profileFingerprint(data.profile), stale = !!plan && (!data.planSignature || data.planSignature !== currentSignature);
    button.hidden = !plan || stale || !Array.isArray(data.planShoppingItems) || !data.planShoppingItems.length;
    if (stale) {
      const notice = document.createElement('div'); notice.className = 'notice plan-stale-notice'; notice.setAttribute('role', 'status');
      notice.textContent = 'Profilin, hedefin veya beslenme tercihlerin son plandan sonra değişti. Bu plan eski bilgileri yansıtabilir; alışverişe aktarmadan önce yeniden oluştur.';
      const regenerate = document.createElement('button'); regenerate.type = 'button'; regenerate.className = 'secondary tiny'; regenerate.textContent = 'Güncel plan oluştur'; regenerate.addEventListener('click', () => $('#makePlan').click());
      notice.append(document.createElement('br'), regenerate); result.prepend(notice);
    }
  }

  $('#addPlanShopping').addEventListener('click', () => {
    const data = state(); if (!data.lastPlan || data.planSignature !== app.profileFingerprint(data.profile)) { renderPlanFreshness(); app.toast('Önce güncel tercihlerinle plan oluştur'); return; }
    const previous = JSON.parse(JSON.stringify(data.shoppingList || [])), generated = (data.planShoppingItems || []).map(item => ({ id: `plan-generated-${item.id}`, name: item.name, amount: `${item.grams} g`, checked: false }));
    data.shoppingList = [...previous.filter(item => !String(item.id).startsWith('plan-generated-')), ...generated];
    if (!app.save()) return;
    renderShoppingList(); app.setScreen('shopping');
    app.toast('Plan malzemeleri alışveriş listene eklendi', { label: 'Geri al', run: () => { state().shoppingList = previous; if (app.save()) { renderShoppingList(); app.toast('Alışveriş listesi önceki hâline döndü'); } } });
  });

  function renderHabits() {
    const data = state(), key = app.getSelectedDate(), record = data.habits?.[key] || {};
    for (const [id, field] of [['habitSleep', 'sleep'], ['habitActivity', 'activity'], ['habitHunger', 'hunger'], ['habitMood', 'mood']]) {
      const element = $('#' + id); if (document.activeElement !== element) element.value = record[field] ?? '';
    }
    const rows = [];
    for (let daysAgo = 6; daysAgo >= 0; daysAgo--) { const date = new Date(key + 'T12:00:00'); date.setDate(date.getDate() - daysAgo); const item = data.habits?.[date.toLocaleDateString('sv-SE')]; if (item) rows.push(item); }
    const mean = values => values.length ? (values.reduce((sum, value) => sum + value, 0) / values.length).toLocaleString('tr-TR', { maximumFractionDigits: 1 }) : '—';
    const sleep = rows.map(row => Number(row.sleep)).filter(Number.isFinite), activity = rows.map(row => Number(row.activity)).filter(Number.isFinite), hunger = rows.map(row => Number(row.hunger)).filter(Number.isFinite), moods = rows.map(row => row.mood).filter(Boolean);
    $('#habitWeekSummary').innerHTML = `<div><span>Uyku ortalaması</span><strong>${sleep.length ? mean(sleep) + ' saat' : '—'}</strong><small>${sleep.length} kayıtlı gün</small></div><div><span>Hareket</span><strong>${activity.length ? mean(activity) + ' dk' : '—'}</strong><small>${activity.length} kayıtlı gün ortalaması</small></div><div><span>Ruh hâli notu</span><strong>${moods.length ? `${moods.filter(value => value === 'good').length} iyi · ${moods.length} kayıt` : '—'}</strong><small>Değerlendirme veya tanı değildir</small></div><div><span>Açlık hissi ortalaması</span><strong>${hunger.length ? mean(hunger) + ' / 5' : '—'}</strong><small>${hunger.length} kayıtlı gün</small></div>`;
  }

  const reportDate = date => date.toLocaleDateString('sv-SE');
  function reportRange(notify = true) {
    const from = $('#reportFrom').value, to = $('#reportTo').value, today = new Date().toLocaleDateString('sv-SE');
    if (!from || !to || from > to || to > today) { if (notify) app.toast('Tarih aralığını kontrol et. Gelecek gün seçilemez.'); return null; }
    const days = Math.round((new Date(to + 'T12:00:00') - new Date(from + 'T12:00:00')) / 86400000) + 1;
    if (days > 3660) { if (notify) app.toast('Tek rapor en fazla 10 yılı kapsayabilir.'); return null; }
    return { from, to, days };
  }
  function reportRows(range) {
    const data = state(), rows = [];
    for (let offset = 0; offset < range.days; offset++) {
      const date = new Date(range.from + 'T12:00:00'); date.setDate(date.getDate() + offset); const key = reportDate(date);
      const meals = data.days?.[key] || [], target = data.dayTargets?.[key] || {}, habit = data.habits?.[key] || {};
      const incomplete = meals.some(meal => meal.unknown || meal.requiresConfirm), knownMeals = meals.filter(meal => !meal.unknown && !meal.requiresConfirm);
      const calories = knownMeals.reduce((sum, meal) => sum + (Number.isFinite(meal.kcal) ? meal.kcal : 0), 0), protein = knownMeals.reduce((sum, meal) => sum + (Number.isFinite(meal.protein) ? meal.protein : 0), 0);
      if (meals.length) rows.push({ date:key, type:'Öğün toplamı', name:`${meals.length} kayıtlı öğün`, kcal:Math.round(calories), protein:Math.round(protein * 10) / 10, weight:'', details:incomplete ? 'Eksik öğün var; toplam yalnızca değeri bilinen kayıtları içerir' : 'Yalnızca kaydedilen öğünler; tahmini değerler', targetKcal:target.kcal ?? '', targetProtein:target.protein ?? '' });
      for (const meal of meals) rows.push({ date:key, type:'Öğün', name:meal.name, kcal:meal.unknown || meal.requiresConfirm ? '' : meal.kcal, protein:meal.unknown || meal.requiresConfirm ? '' : meal.protein, weight:'', details:[meal.unknown ? 'Besin değeri bilinmiyor' : '', meal.requiresConfirm ? 'Kullanıcı onayı bekliyor' : '', meal.assumption, meal.source].filter(Boolean).join(' · ') || (meal.approx ? 'Tahmini değer' : ''), targetKcal:'', targetProtein:'' });
      if (Object.prototype.hasOwnProperty.call(data.weights || {}, key)) rows.push({ date:key, type:'Kilo', name:'Kilo kaydı', kcal:'', protein:'', weight:data.weights[key], details:'kg', targetKcal:'', targetProtein:'' });
      if (Object.keys(habit).length) rows.push({ date:key, type:'Yaşam notu', name:'Günlük not', kcal:'', protein:'', weight:'', details:[habit.sleep != null ? `Uyku ${habit.sleep} saat` : '', habit.activity != null ? `Hareket ${habit.activity} dk` : '', habit.hunger != null ? `Açlık ${habit.hunger}/5` : '', habit.mood ? `Ruh hâli ${({good:'iyi',neutral:'nötr',low:'zor'})[habit.mood] || 'kaydedildi'}` : ''].filter(Boolean).join(' · '), targetKcal:'', targetProtein:'' });
      if (data.waterEntries?.[key]?.length) rows.push({ date:key, type:'Su', name:`${data.waterEntries[key].length} kayıt`, kcal:'', protein:'', weight:'', details:`Toplam ${data.waterEntries[key].reduce((sum, amount) => sum + amount, 0)} ml`, targetKcal:'', targetProtein:'' });
      if (data.notes?.[key]) rows.push({ date:key, type:'Kişisel not', name:'Günlük not', kcal:'', protein:'', weight:'', details:data.notes[key], targetKcal:'', targetProtein:'' });
    }
    return rows;
  }
  function renderReport() {
    const range = reportRange(false); if (!range) { $('#reportSummary').textContent = 'Tarih aralığını kontrol et. Bitiş, başlangıçtan önce veya bugünden sonra olamaz.'; return; }
    const rows = reportRows(range), dayRows = rows.filter(row => row.type === 'Öğün toplamı'), completeRows = dayRows.filter(row => !row.details.includes('Eksik öğün var')), sum = (key, source) => source.reduce((value, row) => value + Number(row[key] || 0), 0);
    const avgKcal = completeRows.length ? Math.round(sum('kcal', completeRows) / completeRows.length) : null, avgProtein = completeRows.length ? Math.round(sum('protein', completeRows) / completeRows.length * 10) / 10 : null;
    $('#reportSummary').innerHTML = rows.length ? `<div><b>${rows.length.toLocaleString('tr-TR')}</b><span>kayıt</span></div><div><b>${dayRows.length}</b><span>öğünlü gün</span></div><div><b>${avgKcal == null ? '—' : `${avgKcal} kcal`}</b><span>eksiksiz öğün kayıtlı gün ortalaması</span></div><div><b>${avgProtein == null ? '—' : `${avgProtein} g`}</b><span>eksiksiz öğün kayıtlı gün ortalaması</span></div><small>${completeRows.length} günün tüm öğün değerleri biliniyor · eksik öğünlü ve kayıtsız günler ortalamaya katılmadı.</small>` : '<div class="empty">Bu tarih aralığında kayıt bulunamadı. Aralığı değiştirip tekrar deneyebilirsin.</div>';
  }
  function exportReport() {
    const range = reportRange(); if (!range) return;
    const rows = reportRows(range); if (!rows.length) { app.toast('Dışa aktarılacak kayıt bulunamadı.'); return; }
    const columns = [['Tarih','date'],['Kayıt türü','type'],['Açıklama','name'],['Kalori (kcal)','kcal'],['Protein (g)','protein'],['Kilo (kg)','weight'],['Not ve varsayımlar','details'],['O günkü kalori hedefi (kcal)','targetKcal'],['O günkü protein hedefi (g)','targetProtein']];
    const cell = value => { let text = String(value ?? ''); if (/^[\s]*[=+@-]/.test(text)) text = `'${text}`; return `"${text.replaceAll('"','""')}"`; };
    const csv = '\uFEFF' + [columns.map(([label]) => cell(label)).join(','), ...rows.map(row => columns.map(([, key]) => cell(row[key])).join(','))].join('\r\n');
    const url = URL.createObjectURL(new Blob([csv], { type:'text/csv;charset=utf-8' })), link = document.createElement('a'); link.href = url; link.download = `iyibeslen-rapor-${range.from}-${range.to}.csv`; document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000); app.toast('CSV raporu bu cihaza indirildi.');
  }
  const reportTo = $('#reportTo'), reportFrom = $('#reportFrom'), reportToday = new Date(), reportStart = new Date(reportToday); reportStart.setDate(reportStart.getDate() - 29);
  reportFrom.value = reportDate(reportStart); reportTo.value = reportDate(reportToday); reportTo.max = reportDate(reportToday); reportFrom.max = reportDate(reportToday);
  $('#reportRefresh').addEventListener('click', renderReport); $('#reportExport').addEventListener('click', exportReport);
  for (const input of [reportFrom, reportTo]) input.addEventListener('change', renderReport);
  renderReport();

  function renderProfileSummary() {
    const box = $('#profileSummary'), profile = state().profile;
    if (!profile) { box.innerHTML = '<p class="subtle">Henüz profil oluşturmadın. İstersen temel bilgilerini girerek yaklaşık günlük hedef alabilirsin.</p>'; return; }
    const goal = { lose: 'Yavaşça kilo vermek', maintain: 'Kiloyu korumak', gain: 'Kilo almak', muscle: 'Kas gelişimini desteklemek', balanced: 'Daha dengeli beslenmek', track: 'Yalnızca kayıt tutmak' }[profile.goal] || 'Takip modu';
    const diet = { none: 'Özel tercih yok', vegetarian: 'Vejetaryen', vegan: 'Vegan', pescatarian: 'Pesketaryen' }[profile.diet] || 'Özel tercih yok';
    const target = app.goalForDay(), tracking = state().trackingPreferences || { calories: true, protein: true, weight: true };
    const kcalText = tracking.calories === false ? 'Kalori takibi kapalı' : profile.goal === 'track' ? 'Kişisel hedef gösterilmiyor' : target ? `${Math.round(target.kcalMin ?? target.kcal)}–${Math.round(target.kcalMax ?? target.kcal)} kcal` : 'Kalori hedefi uzmanla belirlenmeli';
    const proteinLow = target?.proteinMin ?? target?.protein, proteinHigh = target?.proteinMax ?? target?.protein;
    const proteinText = tracking.protein === false ? 'Protein takibi kapalı' : profile.goal === 'track' ? 'Kişisel hedef gösterilmiyor' : proteinLow != null ? `${Math.round(proteinLow)}${proteinLow === proteinHigh ? '' : `–${Math.round(proteinHigh)}`} g protein` : 'Protein hedefi uzmanla belirlenmeli';
    const targetParts = [];
    if (tracking.calories !== false) targetParts.push(`<span class="profile-calorie-value">${esc(kcalText)}</span>`);
    if (tracking.protein !== false) targetParts.push(`<span class="profile-protein-value">${esc(proteinText)}</span>`);
    const targetSummary = targetParts.length ? targetParts.join(' · ') : 'Günlük hedef özetleri Ayarlar bölümünde kapalı.';
    const weightGoal = profile.targetWeight && ['lose', 'gain'].includes(profile.goal) ? `Hedef kilo: ${Number(profile.targetWeight).toLocaleString('tr-TR')} kg${profile.goalWeeks ? ` · tercih edilen süre ${profile.goalWeeks} hafta` : ''}${profile.milestoneWeight ? ` · ara hedef ${Number(profile.milestoneWeight).toLocaleString('tr-TR')} kg` : ''}` : '';
    box.innerHTML = `<div class="profile-facts"><span>${esc(profile.age)} yaş</span><span>${esc(profile.height)} cm</span><span class="profile-weight-fact">${esc(profile.weight)} kg</span><span>${esc(goal)}</span></div><p class="subtle">Beslenme: ${esc(diet)}${profile.avoid ? ` · Kaçındıkların: ${esc(profile.avoid)}` : ''}</p>${weightGoal ? `<p class="subtle">${esc(weightGoal)} · tahmini kontrol; kalori formülünü değiştirmez.</p>` : ''}<p class="subtle">Günlük hedef: ${targetSummary}</p>`;
  }

  function renderGoalJourney() {
    const box = $('#goalJourney');
    if (!box) return;
    const data = state(), profile = data.profile;
    // Number(null) is 0. Treat an unset optional target as missing instead of
    // rendering a misleading 0 kg goal for older or imported profiles.
    const target = profile?.targetWeight == null ? NaN : Number(profile.targetWeight);
    const start = profile?.weight == null ? NaN : Number(profile.weight);
    const canShow = profile && ['lose', 'gain'].includes(profile.goal) && Number.isFinite(target) && target > 0 && Number.isFinite(start) && start > 0 && target !== start;
    if (!canShow) {
      $('#goalJourneySubtitle').textContent = 'İstersen profilden bir kilo hedefi ekle';
      box.innerHTML = `<div class="goal-journey-empty"><span aria-hidden="true">◎</span><div><strong>Henüz bir kilo hedefin yok</strong><p>Kilo takibi isteğe bağlıdır. Hedef eklersen başlangıç, son kayıt ve hedef arasındaki farkı burada görebilirsin.</p></div><button class="secondary tiny" type="button" id="goalJourneySetup">Hedef ekle</button></div>`;
      $('#goalJourneySetup').addEventListener('click', app.openProfile);
      return;
    }
    const dateKeys = Object.keys(data.weights || {}).filter(key => key <= app.getSelectedDate() && Number.isFinite(Number(data.weights[key]))).sort();
    const latestKey = dateKeys.at(-1);
    const current = latestKey ? Number(data.weights[latestKey]) : start;
    const direction = target < start ? -1 : 1;
    const total = Math.abs(target - start);
    const changed = Math.max(0, Math.min(total, direction * (current - start)));
    const remaining = Math.abs(target - current);
    const percent = Math.max(0, Math.min(100, changed / total * 100));
    const changeText = current === start ? 'Başlangıç kaydın' : `${current > start ? '+' : ''}${(current - start).toLocaleString('tr-TR', { maximumFractionDigits: 1 })} kg`;
    const goalLabel = direction < 0 ? 'Kilo verme hedefi' : 'Kilo alma hedefi';
    const reviewed = profile.goalReviewedAt ? new Date(`${profile.goalReviewedAt}T12:00:00`) : null;
    const due = reviewed && Number(profile.goalWeeks) > 0 ? new Date(reviewed.getTime() + Number(profile.goalWeeks) * 7 * 86400000) : null;
    const dueText = due ? due.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Süre seçilmedi';
    const currentLabel = latestKey ? `${current.toLocaleString('tr-TR', { maximumFractionDigits: 1 })} kg` : `${start.toLocaleString('tr-TR', { maximumFractionDigits: 1 })} kg · başlangıç`;
    $('#goalJourneySubtitle').textContent = latestKey ? `Son tartım: ${new Date(`${latestKey}T12:00:00`).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' })}` : 'Henüz tartım kaydı yok';
    box.innerHTML = `<div class="goal-journey-top"><div><span class="mini-label">${goalLabel}</span><strong>${currentLabel}</strong><small>${changeText} · başlangıç ${start.toLocaleString('tr-TR', { maximumFractionDigits: 1 })} kg</small></div><div class="goal-journey-target"><span>Hedef</span><b>${target.toLocaleString('tr-TR', { maximumFractionDigits: 1 })} kg</b></div></div><div class="goal-journey-progress" role="progressbar" aria-label="Kilo hedefi ilerlemesi" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(percent)}"><span style="width:${percent}%"></span></div><div class="goal-journey-stats"><div><span>Tamamlanan</span><strong>%${Math.round(percent)}</strong></div><div><span>Hedefe kalan</span><strong>${remaining.toLocaleString('tr-TR', { maximumFractionDigits: 1 })} kg</strong></div><div><span>Tercih edilen tarih</span><strong>${dueText}</strong></div></div><p class="estimate">Bu görünüm yalnızca kaydedilen tartımları karşılaştırır. Günlük dalgalanmalar normaldir; tek bir ölçüme göre hedefini sert biçimde değiştirme.</p>`;
  }

  function renderMealBalance() {
    const box = $('#mealBalance');
    if (!box) return;
    const data = state(), profile = data.profile, goal = app.goalForDay();
    const preferences = data.trackingPreferences || {};
    const entries = data.days?.[app.getSelectedDate()] || [];
    const known = entries.filter(item => !item.unknown && !item.requiresConfirm);
    const total = known.reduce((sum, item) => ({ kcal: sum.kcal + Number(item.kcal || 0), protein: sum.protein + Number(item.protein || 0) }), { kcal: 0, protein: 0 });
    const unknownCount = entries.length - known.length;
    const allSlots = [
      { id: 'breakfast', label: 'Kahvaltı' }, { id: 'lunch', label: 'Öğle' },
      { id: 'dinner', label: 'Akşam' }, { id: 'snack', label: 'Ara öğün' }
    ];
    const loggedCategories = new Set(entries.map(item => item.category));
    const remainingSlots = allSlots.filter(slot => !loggedCategories.has(slot.id));
    if (!profile || !goal || (preferences.calories === false && preferences.protein === false)) {
      $('#mealBalanceSubtitle').textContent = 'İsteğe bağlı günlük rehber';
      box.innerHTML = `<div class="meal-balance-empty"><span aria-hidden="true">◌</span><p>${!profile ? 'Profilini tamamladığında, günün kalan öğünleri için hedeflerine dayalı yaklaşık bir dağılım görebilirsin.' : 'Kalori ve protein takibi kapalı. Ayarlardan istediğin takibi yeniden açabilirsin.'}</p><button class="secondary tiny" type="button" id="mealBalanceSettings">${!profile ? 'Profilimi düzenle' : 'Ayarları aç'}</button></div>`;
      $('#mealBalanceSettings').addEventListener('click', () => !profile ? app.openProfile() : app.setScreen('settings'));
      return;
    }
    if (!remainingSlots.length) {
      $('#mealBalanceSubtitle').textContent = 'Bugün için kayıtlı ana öğünlerin tamamlandı';
      box.innerHTML = `<div class="meal-balance-empty"><span aria-hidden="true">✓</span><p>İstersen ara öğün veya içecek kaydı ekleyebilirsin. Kayıtların günlük toplamını otomatik günceller.</p><button class="secondary tiny" type="button" data-balance-add="other">Kayıt ekle</button></div>`;
      box.querySelector('[data-balance-add]').addEventListener('click', event => focusMealCategory(event.currentTarget.dataset.balanceAdd));
      return;
    }
    const targetKcal = Number(goal.kcal || goal.kcalMin || 0);
    const targetProtein = Number(goal.protein || 0);
    const remainingKcal = Math.max(0, Math.round(targetKcal - total.kcal));
    const remainingProtein = Math.max(0, Math.round(targetProtein - total.protein));
    const divider = remainingSlots.length;
    const showKcal = preferences.calories !== false;
    const showProtein = preferences.protein !== false && targetProtein > 0;
    $('#mealBalanceSubtitle').textContent = unknownCount ? `${unknownCount} kayıtta besin değeri eksik` : `${remainingSlots.length} öğün için tahmini paylaşım`;
    const slotRows = remainingSlots.map((slot, index) => {
      const kcal = showKcal ? Math.round(remainingKcal / divider + (index === 0 ? remainingKcal % divider : 0)) : null;
      const protein = showProtein ? Math.round(remainingProtein / divider + (index === 0 ? remainingProtein % divider : 0)) : null;
      const meta = [kcal !== null ? `~${kcal} kcal` : '', protein !== null ? `~${protein} g protein` : ''].filter(Boolean).join(' · ') || 'Takip kapalı';
      return `<button class="meal-balance-slot" type="button" data-balance-add="${slot.id}"><span>${slot.label}</span><b>${meta}</b><small>Öğün kaydını aç →</small></button>`;
    }).join('');
    const remainingSummary = [showKcal ? `~${remainingKcal} kcal` : '', showProtein ? `~${remainingProtein} g protein` : ''].filter(Boolean).join(' · ');
    box.innerHTML = `<div class="meal-balance-summary"><span>Günün kalan hedefi</span><strong>${remainingSummary}</strong></div><div class="meal-balance-slots">${slotRows}</div><p class="estimate">Bu dağılım kalan hedefi eksik öğünlere eşit böler; zorunlu bir plan değildir. ${unknownCount ? 'Besin değeri eksik kayıtlar nedeniyle toplam düşük görünebilir.' : ''}</p>`;
    box.querySelectorAll('[data-balance-add]').forEach(button => button.addEventListener('click', event => focusMealCategory(event.currentTarget.dataset.balanceAdd)));
  }

  function focusMealCategory(category) {
    app.setScreen('today');
    window.setTimeout(() => {
      const picker = $('#mealCategory');
      if (picker) picker.value = category || 'other';
      $('#mealInput')?.focus();
    }, 120);
  }

  document.querySelectorAll('[data-quick-food]').forEach(button => button.addEventListener('click', () => {
    const food = foodDB.find(item => item.id === button.dataset.quickFood);
    const grams = Number(button.dataset.quickGrams);
    if (!food || !Number.isFinite(grams) || grams <= 0) return;
    const meal = {
      name: `${food.planName || food.name} · ${grams} g`,
      kcal: Math.round(food.kcal100 * grams / 100),
      protein: Math.round(food.protein100 * grams / 10) / 10,
      emoji: food.emoji || '🍽️',
      category: $('#mealCategory')?.value || 'other',
      assumption: `Hızlı ekleme: ${grams} g. ${food.assumption}`,
      approx: true,
      requiresConfirm: false,
      source: `${foodSourceLabel(food)} · 100 g değerleri gram miktarına göre hesaplandı.`
    };
    if (app.saveMeal(meal)) app.toast(`${food.planName || food.name} eklendi · yaklaşık değer`);
  }));

  window.addEventListener('iyibeslen:tracking-change', () => { renderProfileSummary(); renderGoalJourney(); renderMealBalance(); renderHomeFlow(); });

  function renderHomeFlow() {
    const data = state(), date = app.getSelectedDate(), entries = data.days?.[date] || [], categories = new Set(entries.map(item => item.category));
    const slots = [
      { key: 'breakfast', label: 'Kahvaltı', before: 11 }, { key: 'lunch', label: 'Öğle yemeği', before: 16 },
      { key: 'dinner', label: 'Akşam yemeği', before: 21 }, { key: 'snack', label: 'Ara öğün', before: 24 }
    ];
    const hour = new Date().getHours(), remaining = slots.filter(slot => !categories.has(slot.key));
    const next = remaining.find(slot => hour < slot.before) || remaining[0];
    $('#homeNextMeal').textContent = next ? next.label : 'Bugünkü öğünlerin kaydedildi';
    $('#homeNextMealNote').textContent = next ? 'Yemek saati sana bağlı; istersen kaydını hazırla.' : 'İstersen bir içecek veya ara öğün de ekleyebilirsin.';
    $('#homeNextMealAction').dataset.mealCategory = next?.key || 'other';
    $('#homeNextMealAction').textContent = next ? `${next.label} kaydı aç` : 'İçecek veya ara öğün ekle';
    const plan = data.lastPlan;
    if (plan?.period === 'day') {
      $('#homePlanTitle').textContent = 'Günlük örnek planın hazır';
      $('#homePlanNote').textContent = `Son plan · ${plan.date} · porsiyon ve değerler yaklaşık.`;
    } else if (plan?.period === 'week') {
      $('#homePlanTitle').textContent = '7 günlük planın hazır';
      $('#homePlanNote').textContent = `Son plan · ${plan.date} · günlük toplamları Plan bölümünde gör.`;
    } else {
      $('#homePlanTitle').textContent = data.profile ? 'Bugün için örnek plan oluştur' : 'Önce profilini tamamla';
      $('#homePlanNote').textContent = 'Hedef ve beslenme tercihlerinle ücretsiz bir örnek hazırla.';
    }
    const loggedDays = [];
    for (let daysAgo = 6; daysAgo >= 0; daysAgo--) {
      const day = new Date(`${date}T12:00:00`); day.setDate(day.getDate() - daysAgo);
      const key = day.toLocaleDateString('sv-SE'), meals = data.days?.[key] || [];
      loggedDays.push({ key, label: day.toLocaleDateString('tr-TR', { weekday: 'short' }).replace('.', ''), dayNumber: day.getDate(), meals, known: meals.filter(item => !item.unknown && !item.requiresConfirm).length });
    }
    const recorded = loggedDays.filter(day => day.meals.length), completeDays = recorded.filter(day => day.known === day.meals.length), complete = completeDays.length;
    $('#homeWeekDays').innerHTML = loggedDays.map(day => {
      const status = !day.meals.length ? 'empty' : day.known === day.meals.length ? 'recorded' : 'partial';
      const title = !day.meals.length ? 'Kayıt yok' : `${day.meals.length} öğün kaydı${day.known < day.meals.length ? ` · ${day.meals.length - day.known} kayıtta değer eksik` : ''}`;
      return `<button class="home-week-day is-${status}${day.key === date ? ' is-selected' : ''}" type="button" data-week-date="${day.key}" aria-pressed="${day.key === date}" aria-label="${esc(new Date(`${day.key}T12:00:00`).toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long' }))}: ${esc(title)}"><span>${esc(day.label)}</span><i aria-hidden="true">${day.meals.length ? day.known === day.meals.length ? '✓' : '·' : '–'}</i><small>${day.dayNumber}</small></button>`;
    }).join('');
    $('#homeWeekDays').querySelectorAll('[data-week-date]').forEach(button => button.addEventListener('click', () => window.dispatchEvent(new CustomEvent('iyibeslen:select-day', { detail: button.dataset.weekDate }))));
    $('#homeWeekCount').textContent = recorded.length
      ? `Son 7 günde ${recorded.length} kayıtlı gün · ${complete} günün tüm kayıtlarında besin değeri var`
      : 'Son 7 günde henüz öğün kaydı yok';
    const tracking = data.trackingPreferences || {};
    const average = key => complete ? Math.round(completeDays.reduce((sum, day) => sum + day.meals.reduce((daySum, meal) => daySum + Number(meal[key] || 0), 0), 0) / complete) : null;
    const kcalAverage = tracking.calories === false ? 'Kalori özeti kapalı' : average('kcal') == null ? null : `~${average('kcal').toLocaleString('tr-TR')} kcal`;
    const proteinAverage = tracking.protein === false ? 'Protein özeti kapalı' : average('protein') == null ? null : `~${average('protein').toLocaleString('tr-TR')} g protein`;
    $('#homeWeekAverage').textContent = !recorded.length
      ? 'Ortalama için henüz kayıtlı gün yok.'
      : !complete ? 'Ortalama için en az bir günde tüm öğünlerin besin değerleri kayıtlı olmalı.'
        : `${complete} tam kayıtlı günün günlük ortalaması: ${[kcalAverage, proteinAverage].filter(Boolean).join(' · ') || 'takip özetleri kapalı'}. Eksik günler ortalamaya katılmadı.`;
  }

  function showMealDetail(index) {
    const meal = state().days?.[app.getSelectedDate()]?.[index];
    if (!meal) return;
    const detail = $('#mealDetailContent');
    detail.innerHTML = `<span class="eyebrow">${esc(({ breakfast: 'Kahvaltı', lunch: 'Öğle yemeği', dinner: 'Akşam yemeği', snack: 'Ara öğün', other: 'Atıştırmalık / içecek' }[meal.category] || 'Öğün'))} · ${esc(app.getSelectedDate())}</span><h2 id="mealDetailTitle">${esc(meal.name)}</h2><div class="meal-detail-macros"><div class="meal-detail-calories"><span>Enerji</span><b>${meal.unknown || meal.requiresConfirm ? 'Bilinmiyor' : `~${Math.round(meal.kcal)} kcal`}</b></div><div class="meal-detail-protein"><span>Protein</span><b>${meal.unknown || meal.requiresConfirm ? 'Bilinmiyor' : `~${Number(meal.protein).toLocaleString('tr-TR')} g`}</b></div></div><div class="privacy-points"><article><b>Porsiyon ve hesap varsayımı</b><p>${esc(meal.assumption || 'Bu kayıt için ayrıca varsayım belirtilmemiş.')}</p></article><article><b>Besin kaynağı</b><p>${esc(meal.source || 'Özel veri kaynağı belirtilmedi; değer tahminidir.')}</p></article></div><p class="notice">Bu kayıt yaklaşık değer içerir. Porsiyon, ürün markası ve pişirme şekli sonucu değiştirebilir.</p>`;
    $('#mealDetailDialog').showModal();
  }

  const mealList = $('#mealList');
  const addMealDetailActions = () => mealList.querySelectorAll('.meal').forEach((row, index) => {
    const actions = row.querySelector('.meal-actions');
    if (!actions || actions.querySelector('.meal-detail')) return;
    const button = document.createElement('button'); button.type = 'button'; button.className = 'icon-btn meal-detail'; button.dataset.index = String(index); button.setAttribute('aria-label', 'Öğün ayrıntılarını göster'); button.textContent = 'ⓘ';
    button.addEventListener('click', () => showMealDetail(Number(button.dataset.index)));
    actions.append(button);
  });
  new MutationObserver(addMealDetailActions).observe(mealList, { childList: true });
  new MutationObserver(renderMealBalance).observe(mealList, { childList: true });
  addMealDetailActions();

  document.addEventListener('click', event => {
    const route = event.target.closest('[data-go-screen]');
    if (route) app.setScreen(route.dataset.goScreen);
    const focusMeal = event.target.closest('[data-focus-meal]');
    if (focusMeal) focusMealCategory(focusMeal.dataset.mealCategory || 'other');
  });

  $('#welcomeSetup').addEventListener('click', app.openProfile);
  $('#settingsTheme').addEventListener('click', () => $('#themeToggle').click());
  $('#settingsProfile').addEventListener('click', app.openProfile);
  $('#settingsBackup').addEventListener('click', () => { app.setScreen('profile'); setTimeout(() => $('#backup')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80); });

  const REMINDER_KEY = 'iyibeslen-reminder-v1';
  const loadReminder = () => { try { const value = JSON.parse(localStorage.getItem(REMINDER_KEY) || '{}'); return value && typeof value === 'object' ? value : {}; } catch { return {}; } };
  function renderReminder() {
    const reminder = loadReminder();
    $('#reminderEnabled').checked = reminder.enabled === true;
    $('#reminderTime').value = /^([01]\d|2[0-3]):[0-5]\d$/.test(reminder.time || '') ? reminder.time : '19:00';
    $('#reminderStatus').textContent = !reminder.enabled ? 'Hatırlatıcı kapalı.' : ('Notification' in window && Notification.permission === 'granted' ? `Her gün ${reminder.time} için ayarlı · uygulama etkin olduğunda.` : 'Hatırlatıcı ayarlı; cihaz bildirim iznini kontrol et.');
  }
  $('#reminderForm').addEventListener('submit', async event => {
    event.preventDefault();
    const enabled = $('#reminderEnabled').checked, time = $('#reminderTime').value;
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) { $('#reminderStatus').textContent = 'Geçerli bir saat seç.'; return; }
    if (enabled) {
      if (!('Notification' in window) || !window.isSecureContext) { $('#reminderStatus').textContent = 'Bu tarayıcı yerel bildirimleri desteklemiyor. Hatırlatıcı kapalı kaldı.'; return; }
      let permission = Notification.permission;
      if (permission === 'default') permission = await Notification.requestPermission();
      if (permission !== 'granted') { $('#reminderStatus').textContent = 'Bildirim izni verilmedi; hatırlatıcı kapalı kaldı.'; return; }
    }
    try { localStorage.setItem(REMINDER_KEY, JSON.stringify({ enabled, time, lastDate: loadReminder().lastDate || '' })); renderReminder(); app.toast(enabled ? 'Yerel hatırlatıcı kaydedildi' : 'Hatırlatıcı kapatıldı'); }
    catch { $('#reminderStatus').textContent = 'Ayar kaydedilemedi. Tarayıcı depolama alanını kontrol et.'; }
  });
  renderReminder();
  window.addEventListener('iyibeslen:reset-theme', () => { try { localStorage.removeItem(REMINDER_KEY); } catch {} renderReminder(); });
  window.setInterval(() => {
    const reminder = loadReminder(), now = new Date(), today = now.toLocaleDateString('sv-SE');
    if (!reminder.enabled || reminder.lastDate === today || !('Notification' in window) || Notification.permission !== 'granted') return;
    if (`${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}` !== reminder.time) return;
    const title = 'Beslenme günlüğün'; const options = { body: 'İstersen bugünkü öğün kaydını tamamla.', icon: './icons/icon-192.svg', tag: 'iyibeslen-daily-reminder' };
    if (navigator.serviceWorker?.controller) navigator.serviceWorker.ready.then(registration => registration.showNotification(title, options)).catch(() => new Notification(title, options));
    else new Notification(title, options);
    try { localStorage.setItem(REMINDER_KEY, JSON.stringify({ ...reminder, lastDate: today })); } catch {}
  }, 30000);
  window.addEventListener('iyibeslen:select-day', renderHomeFlow);
  window.addEventListener('iyibeslen:data-changed', renderHomeFlow);
  window.addEventListener('iyibeslen:reset-theme', renderHomeFlow);

  $('#recipeSearch').addEventListener('input', renderRecipes);
  $('#pickRecipeBtn').addEventListener('click', chooseRecipeSuggestion);
  $('#recipeFilter').addEventListener('change', renderRecipes);
  $('#pantryForm').addEventListener('submit', event => {
    event.preventDefault(); const data = state(), previous = [...(data.pantryItems || [])];
    const items = [...new Set($('#pantryInput').value.split(/[,;\n]/).map(value => value.trim().slice(0, 40)).filter(Boolean))].slice(0, 20);
    if (!items.length) { data.pantryItems = []; if (app.save()) { renderRecipes(); app.toast('Evdeki malzeme listesi temizlendi', { label: 'Geri al', run: () => { state().pantryItems = previous; if (app.save()) renderRecipes(); } }); } return; }
    data.pantryItems = items;
    if (app.save()) { $('#recipeFilter').value = 'pantry'; renderRecipes(); app.toast(`${items.length} malzeme kaydedildi · tarifler güncellendi`, { label: 'Geri al', run: () => { state().pantryItems = previous; if (app.save()) { renderRecipes(); app.toast('Malzeme listen geri alındı'); } } }); }
  });
  $('#shoppingForm').addEventListener('submit', event => {
    event.preventDefault(); const data = state(); data.shoppingList = data.shoppingList || [];
    if (data.shoppingList.length >= 500) { app.toast('Alışveriş listesi en fazla 500 ürün içerebilir.'); return; }
    const name = $('#shoppingName').value.trim();
    if (!name) { $('#shoppingName').focus(); app.toast('Listeye eklemek için ürün adını yaz.'); return; }
    const previous = JSON.parse(JSON.stringify(data.shoppingList));
    data.shoppingList.push({ id: `manual-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, name, amount: $('#shoppingAmount').value.trim(), checked: false });
    if (app.save()) { $('#shoppingName').value = ''; $('#shoppingAmount').value = ''; renderShoppingList(); app.toast('Ürün eklendi', { label: 'Geri al', run: () => { state().shoppingList = previous; if (app.save()) { renderShoppingList(); app.toast('Ürün eklemesi geri alındı'); } } }); }
  });
  $('#clearCheckedShopping').addEventListener('click', () => { const data = state(), previous = JSON.parse(JSON.stringify(data.shoppingList || [])); data.shoppingList = (data.shoppingList || []).filter(item => !item.checked); if (app.save()) { renderShoppingList(); app.toast('Tamamlanan ürünler kaldırıldı', { label: 'Geri al', run: () => { state().shoppingList = previous; if (app.save()) renderShoppingList(); } }); } });
  $('#clearShopping').addEventListener('click', () => { const data = state(); if (!data.shoppingList?.length) return; if (confirm('Alışveriş listesindeki bütün ürünleri silmek istiyor musun?')) { const previous = JSON.parse(JSON.stringify(data.shoppingList)); data.shoppingList = []; if (app.save()) { renderShoppingList(); app.toast('Alışveriş listesi temizlendi', { label: 'Geri al', run: () => { state().shoppingList = previous; if (app.save()) { renderShoppingList(); app.toast('Alışveriş listesi geri yüklendi'); } } }); } } });
  $('#habitForm').addEventListener('submit', event => {
    event.preventDefault();
    const sleep = $('#habitSleep').value === '' ? null : Number($('#habitSleep').value), activity = $('#habitActivity').value === '' ? null : Number($('#habitActivity').value), hunger = $('#habitHunger').value === '' ? null : Number($('#habitHunger').value), mood = $('#habitMood').value;
    if ((sleep !== null && (!Number.isFinite(sleep) || sleep < 0 || sleep > 24)) || (activity !== null && (!Number.isInteger(activity) || activity < 0 || activity > 600)) || (hunger !== null && (!Number.isInteger(hunger) || hunger < 1 || hunger > 5))) { app.toast('Uyku, hareket veya açlık değerini belirtilen aralıkta kontrol et.'); return; }
    const record = {}; if (sleep !== null) record.sleep = sleep; if (activity !== null) record.activity = activity; if (hunger !== null) record.hunger = hunger; if (mood) record.mood = mood;
    const data = state(), key = app.getSelectedDate(); data.habits = data.habits || {};
    if (Object.keys(record).length) data.habits[key] = record; else delete data.habits[key];
    if (app.save()) { renderHabits(); app.toast('Günlük yaşam notları kaydedildi'); }
  });
  $('#profileEditButton').addEventListener('click', app.openProfile);
  window.addEventListener('iyibeslen:select-day', () => { renderHabits(); renderProfileSummary(); renderGoalJourney(); renderMealBalance(); renderReport(); });
  window.addEventListener('iyibeslen:reset-theme', () => { renderShoppingList(); renderRecipes(); renderHabits(); renderProfileSummary(); renderGoalJourney(); renderMealBalance(); renderReport(); });
  window.addEventListener('iyibeslen:data-changed', () => { renderShoppingList(); renderRecipes(); renderHabits(); renderProfileSummary(); renderGoalJourney(); renderMealBalance(); renderPlanFreshness(); renderReport(); });
  $('#deleteData').addEventListener('click', () => setTimeout(() => { renderShoppingList(); renderRecipes(); renderHabits(); renderProfileSummary(); renderGoalJourney(); renderMealBalance(); renderPlanFreshness(); renderReport(); }, 0));

  app.registerBackupExtension((value, backup) => {
    const isRecord = item => item && typeof item === 'object' && !Array.isArray(item);
    const dateKey = key => typeof key === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(key) && !Number.isNaN(new Date(key + 'T12:00:00').getTime()) && new Date(key + 'T12:00:00').toLocaleDateString('sv-SE') === key;
    let savedRecipes = [];
    if (value.savedRecipes != null) {
      if (!Array.isArray(value.savedRecipes) || value.savedRecipes.length > recipes.length || value.savedRecipes.some(id => !recipes.some(recipe => recipe.id === id))) return null;
      savedRecipes = [...new Set(value.savedRecipes)];
    }
    const habits = {};
    if (value.habits != null) {
      if (!isRecord(value.habits) || Object.keys(value.habits).length > 3650) return null;
      for (const [key, item] of Object.entries(value.habits)) {
        if (!dateKey(key) || !isRecord(item)) return null;
        const row = {};
        if (item.sleep != null) { if (typeof item.sleep !== 'number' || !Number.isFinite(item.sleep) || item.sleep < 0 || item.sleep > 24) return null; row.sleep = item.sleep; }
        if (item.activity != null) { if (!Number.isInteger(item.activity) || item.activity < 0 || item.activity > 600) return null; row.activity = item.activity; }
        if (item.hunger != null) { if (!Number.isInteger(item.hunger) || item.hunger < 1 || item.hunger > 5) return null; row.hunger = item.hunger; }
        if (item.mood != null) { if (!['good', 'neutral', 'low'].includes(item.mood)) return null; row.mood = item.mood; }
        habits[key] = row;
      }
    }
    const shoppingList = [];
    if (value.shoppingList != null) {
      if (!Array.isArray(value.shoppingList) || value.shoppingList.length > 500) return null;
      for (const item of value.shoppingList) {
        if (!isRecord(item) || typeof item.id !== 'string' || item.id.length > 120 || typeof item.name !== 'string' || !item.name.trim() || item.name.length > 120 || typeof (item.amount ?? '') !== 'string' || String(item.amount || '').length > 40 || typeof item.checked !== 'boolean') return null;
        shoppingList.push({ id: item.id, name: item.name.trim(), amount: item.amount || '', checked: item.checked });
      }
    }
    const planShoppingItems = [];
    if (value.planShoppingItems != null) {
      if (!Array.isArray(value.planShoppingItems) || value.planShoppingItems.length > 200) return null;
      for (const item of value.planShoppingItems) {
        if (!isRecord(item) || typeof item.id !== 'string' || !foodDB.some(food => food.id === item.id) || typeof item.name !== 'string' || !item.name.trim() || item.name.length > 120 || !Number.isInteger(item.grams) || item.grams < 1 || item.grams > 100000) return null;
        planShoppingItems.push({ id: item.id, name: item.name.trim(), grams: item.grams });
      }
    }
    const planSignature = typeof value.planSignature === 'string' && value.planSignature.length <= 32 ? value.planSignature : '';
    const pantryItems = [];
    if (value.pantryItems != null) {
      if (!Array.isArray(value.pantryItems) || value.pantryItems.length > 20 || value.pantryItems.some(item => typeof item !== 'string' || !item.trim() || item.length > 40)) return null;
      pantryItems.push(...[...new Set(value.pantryItems.map(item => item.trim()))]);
    }
    backup.savedRecipes = savedRecipes; backup.habits = habits; backup.shoppingList = shoppingList; backup.planShoppingItems = planShoppingItems; backup.planSignature = planSignature; backup.pantryItems = pantryItems;
    return backup;
  });
  app.registerSavedDataCheck(data => !!data && ((data.savedRecipes || []).length > 0 || Object.keys(data.habits || {}).length > 0 || (data.shoppingList || []).length > 0 || (data.planShoppingItems || []).length > 0 || (data.pantryItems || []).length > 0));
  const trackingKeys = [['trackCalories', 'calories'], ['trackProtein', 'protein'], ['trackWeight', 'weight']];
  const currentTracking = state().trackingPreferences || { calories: true, protein: true, weight: true };
  for (const [id, key] of trackingKeys) $(`#${id}`).checked = currentTracking[key] !== false;
  function updateTrackingStatus() {
    const prefs = state().trackingPreferences || {};
    const hidden = trackingKeys.filter(([, key]) => prefs[key] === false).map(([, key]) => ({ calories: 'kalori', protein: 'protein', weight: 'kilo' }[key]));
    $('#trackingStatus').textContent = hidden.length ? `${hidden.join(', ')} özetleri gizli. Eski kayıtların silinmez; yeniden açınca görünür.` : 'Kalori, protein ve kilo özeti gösteriliyor.';
    const savedPlan = $('.saved-plan-text'), planNotice = $('.saved-plan-hidden-notice');
    if (savedPlan) savedPlan.hidden = prefs.calories === false || prefs.protein === false;
    if ((prefs.calories === false || prefs.protein === false) && savedPlan && !planNotice) { const notice = document.createElement('p'); notice.className = 'estimate saved-plan-hidden-notice'; notice.textContent = 'Önceki plan özeti, kapalı besin takiplerinden değer gösterebileceği için gizlendi.'; $('#planResult').append(notice); }
    if (prefs.calories !== false && prefs.protein !== false) planNotice?.remove();
  }
  for (const [id, key] of trackingKeys) $(`#${id}`).addEventListener('change', () => {
    const previous = { ...(state().trackingPreferences || { calories: true, protein: true, weight: true }) };
    state().trackingPreferences = { ...previous, [key]: $(`#${id}`).checked };
    if (!app.save()) { state().trackingPreferences = previous; $(`#${id}`).checked = previous[key] !== false; return; }
    window.dispatchEvent(new CustomEvent('iyibeslen:tracking-change'));
    updateTrackingStatus();
    app.toast('Takip görünümü güncellendi. Kayıtların cihazında duruyor.');
  });
  const ASSISTANT_ENABLED_KEY = 'iyibeslen-local-assistant-enabled-v1';
  const assistantEnabled = () => { try { return localStorage.getItem(ASSISTANT_ENABLED_KEY) === 'true'; } catch { return false; } };
  function setAssistantReply(message, actions = []) {
    const reply = $('#assistantReply'), actionBox = $('#assistantActions');
    reply.textContent = message;
    actionBox.replaceChildren(...actions.map(({ label, run }) => {
      const button = document.createElement('button'); button.type = 'button'; button.className = 'secondary'; button.textContent = label;
      button.addEventListener('click', run); return button;
    }));
  }
  function assistantTotals() {
    const entries = state().days?.[app.getSelectedDate()] || [], known = entries.filter(item => !item.unknown && !item.requiresConfirm);
    return { entries, known, kcal: known.reduce((sum, item) => sum + Number(item.kcal || 0), 0), protein: known.reduce((sum, item) => sum + Number(item.protein || 0), 0) };
  }
  function assistantRecipe() {
    const pantry = (state().pantryItems || []).map(normalize), available = recipes.filter(recipe => !excluded(recipe));
    if (!pantry.length) return null;
    return available.filter(recipe => pantryMatches(recipe, pantry) > 0).sort((a, b) => pantryMatches(b, pantry) - pantryMatches(a, pantry) || a.minutes - b.minutes)[0] || null;
  }
  function askAssistant(question) {
    if (!assistantEnabled()) { setAssistantReply('Yerel asistan kapalı. İstersen aşağıdaki düğmeyle yeniden etkinleştir.'); return; }
    const text = normalize(question), selectedDate = app.getSelectedDate(), data = state(), profile = data.profile, goal = app.goalForDay(), totals = assistantTotals();
    const medical = /ilac|tedavi|tani|hastalik|hamile|emzir|bobrek|karaciger|yeme bozuk/.test(text);
    if (medical) { setAssistantReply('Bu konuda kişisel tıbbi yönlendirme veremem. Sağlık durumun veya ilaç kullanımı için doktor ya da diyetisyenle görüş. Uygulamadaki hedefler yalnızca tahmindir.'); return; }
    if (/ogun kaydet|kaydet/.test(text)) {
      const paddedText = ` ${text.replace(/[^a-z0-9]+/g, ' ').trim()} `;
      const matches = foodDB.flatMap(item => (item.terms || []).map(term => {
        const normalizedTerm = normalize(term).replace(/[^a-z0-9]+/g, ' ').trim();
        return normalizedTerm && paddedText.includes(` ${normalizedTerm} `) ? { item, normalizedTerm } : null;
      })).filter(Boolean).sort((a, b) => b.normalizedTerm.length - a.normalizedTerm.length);
      const bestLength = matches[0]?.normalizedTerm.length || 0;
      const bestMatches = [...new Set(matches.filter(match => match.normalizedTerm.length === bestLength).map(match => match.item))];
      const food = bestMatches.length === 1 ? bestMatches[0] : null;
      const gramsMatch = text.match(/(\d+(?:[.,]\d+)?)\s*(?:g|gr|gram)\b/);
      if (!food) { setAssistantReply(matches.length > 1 ? 'Birden fazla besin adı algıladım. Yanlış toplam oluşturmamak için tek mesajda tek bir besini ve gramını yaz; örneğin “150 g yoğurt öğün kaydet”.' : 'Yerel besin listesinde güvenilir bir besin eşleşmesi bulamadım; yanlış değer üretmemek için kayıt oluşturmadım. Ana ekrandaki öğün ekleme alanını kullanabilirsin.'); return; }
      if (!gramsMatch) { setAssistantReply(`${food.planName || food.name} için gram miktarını da yaz. Örnek: “150 g yoğurt öğün kaydet”. Kayıt ancak sonraki onayından sonra eklenir.`); return; }
      const grams = Number(gramsMatch[1].replace(',', '.'));
      if (!Number.isInteger(grams) || grams < 1 || grams > 5000) { setAssistantReply('Miktarı 1–5.000 tam gram arasında belirt; bu aralık dışındaki miktar için kayıt oluşturmadım.'); return; }
      const kcal = Math.round(food.kcal100 * grams / 100), protein = Math.round(food.protein100 * grams / 10) / 10;
      const factor = grams / 100, macroDetails = [['karbonhidrat', food.carbs100, 'g'], ['yağ', food.fat100, 'g'], ['lif', food.fiber100, 'g'], ['sodyum', food.sodium100, 'mg']].filter(([, amount]) => Number.isFinite(amount)).map(([label, amount, unit]) => `${(amount * factor).toLocaleString('tr-TR', { maximumFractionDigits: 1 })} ${unit} ${label}`);
      setAssistantReply(`${food.planName || food.name} · ${grams} g için yaklaşık ${kcal} kcal ve ${protein} g protein hesapladım.${macroDetails.length ? ` Tahmini ek bilgiler: ${macroDetails.join(' · ')}.` : ''} Kaynak: ${foodSourceLabel(food)}. Bu yaklaşık öğün kaydını eklemek ister misin?`, [{ label: 'Öğün kaydını eklemeyi onayla', run: () => {
        if (!assistantEnabled()) { setAssistantReply('Asistan izni kapatıldığı için kayıt eklenmedi.'); return; }
        if (app.getSelectedDate() !== selectedDate) { setAssistantReply('Seçili gün, hesaplama sonrasında değişti. Kayıt eklenmedi; doğru gün için isteğini yeniden gönder.'); return; }
        const meal = { name: `${food.planName || food.name} · ${grams} g`, kcal, protein, category: 'other', emoji: food.emoji || '🍽️', approx: true, requiresConfirm: false, assumption: `Yerel besin tablosundaki ${food.fdc} 100 g değeri ${grams} g ile ölçeklendi. ${food.assumption}${macroDetails.length ? ` Makro tahmini: ${macroDetails.join(' · ')}.` : ''}`, source: `${foodSourceLabel(food)} · değer yaklaşık.` };
        if (app.saveMeal(meal)) { window.dispatchEvent(new CustomEvent('iyibeslen:data-changed')); setAssistantReply(`${meal.name} seçili güne eklendi. Değerler yaklaşık.`, []); app.toast('Öğün kaydı eklendi'); }
      }}]); return;
    }
    if (/su/.test(text)) {
      const amount = Math.min(5000, Math.max(50, Number((question.match(/\d+/) || [250])[0])));
      setAssistantReply(`${amount} ml su kaydı eklemeyi önerebilirim. Bu işlem yalnızca seçili güne kaydedilir.`, [{ label: `${amount} ml su eklemeyi onayla`, run: () => {
        if (!assistantEnabled()) { setAssistantReply('Asistan izni kapatıldığı için kayıt eklenmedi.'); return; }
        if (app.getSelectedDate() !== selectedDate) { setAssistantReply('Seçili gün, onay beklerken değişti. Su kaydı eklenmedi; doğru gün için yeniden iste.'); return; }
        const current = state(), date = selectedDate; current.waterEntries = current.waterEntries || {}; current.waterEntries[date] = Array.isArray(current.waterEntries[date]) ? current.waterEntries[date] : [];
        if (current.waterEntries[date].length >= 100 || current.waterEntries[date].reduce((sum, item) => sum + item, 0) + amount > 50000) { setAssistantReply('Bu gün için su kayıt sınırına ulaşıldı; yeni kayıt eklenmedi.'); return; }
        current.waterEntries[date].push(amount);
        if (app.save()) { window.dispatchEvent(new CustomEvent('iyibeslen:data-changed')); setAssistantReply(`${amount} ml su kaydedildi.`, []); app.toast('Su kaydı eklendi'); }
      }}]); return;
    }
    if (/plan/.test(text)) { const weekly = /hafta|7 gun/.test(text); setAssistantReply(`Profilin uygunsa ${weekly ? 'haftalık' : 'günlük'} örnek plan oluşturabilirim. Plan tahmindir; alerji ve ürün etiketlerini ayrıca kontrol et.`, [{ label: `${weekly ? 'Haftalık' : 'Günlük'} plan oluşturmayı onayla`, run: () => { app.setScreen('plan'); setTimeout(() => { $('#planPeriod').value = weekly ? 'week' : 'day'; $('#makePlan').click(); }, 100); }}]); return; }
    if (/evde|tarif|yemek fikri|ne yap/.test(text)) {
      const recipe = assistantRecipe();
      if (!recipe) { const hasPantry = (data.pantryItems || []).length > 0; setAssistantReply(hasPantry ? 'Evdeki malzeme listen ve mevcut tercihlerinle eşleşen tarif bulamadım. Malzeme listen veya tarif filtrelerini gözden geçirebilirsin.' : 'Evdeki malzemelerine göre tarif seçebilmem için önce Tarifler bölümünde malzemelerini ekle. Şimdilik tarif listesini açabilirsin.', hasPantry ? [] : [{ label: 'Tarifler bölümünü aç', run: () => app.setScreen('recipes') }]); return; }
      const total = recipeTotal(recipe), pantryCount = pantryMatches(recipe, (data.pantryItems || []).map(normalize));
      setAssistantReply(`${recipe.name} önerisi: yaklaşık ${Math.round(total.kcal)} kcal ve ${Math.round(total.protein)} g protein, hazırlama süresi ${recipe.minutes} dakika. ${pantryCount ? `Evdeki listende ${pantryCount} malzeme eşleşiyor.` : 'Evdeki malzeme listesiyle eşleşme yok; malzemelerini Tarifler bölümünde ekleyebilirsin.'} Değerler yaklaşık.` , [{ label: 'Tarifi görüntüle', run: () => { app.setScreen('recipes'); setTimeout(() => { $('#recipeSearch').value = recipe.name; $('#recipeSearch').dispatchEvent(new Event('input')); }, 80); }}]); return;
    }
    if (/protein/.test(text)) {
      if (!profile || !goal?.protein) { setAssistantReply('Protein hedefini karşılaştırmak için profilini tamamlaman gerekir. İstersen Profil bölümünden hesaplayabilirsin.'); return; }
      const low = Number(goal.proteinMin ?? goal.protein), high = Number(goal.proteinMax ?? goal.protein), left = Math.max(0, Math.round(low - totals.protein));
      setAssistantReply(`Bugün bilinen kayıtlarda yaklaşık ${Math.round(totals.protein)} g protein var. Tahmini hedef aralığının alt sınırına ${left} g kaldı${totals.entries.length !== totals.known.length ? '; besin değeri eksik kayıtlar olduğu için gerçek toplam daha yüksek olabilir' : ''}. Bu tıbbi hedef değildir.`); return;
    }
    if (/ozet|bugun|kalori/.test(text)) {
      const kcalText = goal?.kcal ? `yaklaşık ${Math.max(0, Math.round(goal.kcal - totals.kcal))} kcal kaldı` : 'kalori hedefi profil tamamlanınca gösterilir';
      const proteinText = goal?.protein ? `protein alt sınırına yaklaşık ${Math.max(0, Math.round((goal.proteinMin ?? goal.protein) - totals.protein))} g kaldı` : 'protein hedefi henüz karşılaştırılamıyor';
      setAssistantReply(`Bugün ${totals.entries.length} öğün kaydı var; ${totals.known.length} kaydın enerji ve protein değeri biliniyor. Toplam yaklaşık ${Math.round(totals.kcal)} kcal ve ${Math.round(totals.protein)} g protein: ${kcalText}, ${proteinText}. Eksik kayıtlar varsa bu özet tahmindir.`); return;
    }
    setAssistantReply('Şunları sorabilirsin: “Bugün protein hedefime ne kadar kaldı?”, “Bugünümün özeti nedir?”, “150 g yoğurt öğün kaydet”, “Evdeki malzemelerle tarif öner”, “250 ml su eklemek istiyorum” veya “Bana haftalık plan oluştur”. Kayıt eklemeden önce onayını isterim. Sağlık, ilaç ve tedavi konularında uzman desteği gerekir.');
  }
  function renderAssistantToggle() { const enabled = assistantEnabled(); $('#assistantInput').disabled = !enabled; $('#assistantForm button').disabled = !enabled; document.querySelectorAll('[data-assistant-prompt]').forEach(button => button.disabled = !enabled); $('#assistantToggle').textContent = enabled ? 'Asistan iznini kapat' : 'Asistanı etkinleştir'; setAssistantReply(enabled ? 'Yerel asistan açık. Soruların ve önerilerin yalnızca bu cihazdaki uygulama verileriyle hazırlanır; sohbet geçmişi tutulmaz. Hazır bir soru seçebilir veya kendin yazabilirsin.' : 'Yerel asistan kapalı. Etkinleştirene kadar kayıtların değerlendirilmez.'); }
  $('#assistantForm').addEventListener('submit', event => { event.preventDefault(); const question = $('#assistantInput').value.trim(); if (!question) { setAssistantReply('Önce kısa bir soru yaz veya üstteki önerilerden birini seç.'); return; } askAssistant(question); });
  document.querySelectorAll('[data-assistant-prompt]').forEach(button => button.addEventListener('click', () => { $('#assistantInput').value = button.dataset.assistantPrompt; askAssistant(button.dataset.assistantPrompt); }));
  $('#assistantClear').addEventListener('click', () => { $('#assistantInput').value = ''; setAssistantReply('Bu ekran temizlendi. Sohbet geçmişi zaten cihazda saklanmaz.'); });
  $('#assistantToggle').addEventListener('click', () => { try { if (assistantEnabled()) localStorage.removeItem(ASSISTANT_ENABLED_KEY); else localStorage.setItem(ASSISTANT_ENABLED_KEY, 'true'); } catch {} renderAssistantToggle(); });
  window.addEventListener('iyibeslen:reset-theme', () => { try { localStorage.removeItem(ASSISTANT_ENABLED_KEY); } catch {} renderAssistantToggle(); });
  updateTrackingStatus();
  renderAssistantToggle(); renderRecipes(); renderShoppingList(); renderHabits(); renderProfileSummary(); renderGoalJourney(); renderMealBalance(); renderHomeFlow(); renderPlanFreshness();
})();
