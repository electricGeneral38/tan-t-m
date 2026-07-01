# Kayseri Şehir Rehberi - Yayınlama Kılavuzu

Bu dizindeki dosyalar tamamen statik (HTML, CSS, JS ve Görseller) hale getirilmiştir. Bu sayede sunucu tarafı çalıştırma maliyetleri olmadan tamamen ücretsiz ve hızlı bir şekilde yayınlanabilir.

Aşağıda iki popüler yayınlama yöntemi adım adım açıklanmıştır:

---

## Yöntem 1: Netlify ile Saniyeler İçinde Yayınlama (En Hızlı ve Kurulumsuz)

Hiçbir kod veya araç kurmadan web sitenizi canlıya alabilirsiniz:

1. Tarayıcınızda **[Netlify Drop](https://app.netlify.com/drop)** sitesini açın.
2. Bu klasörü (`KayseriSehirRehberiStatic`) sürükleyip sayfadaki yükleme alanına bırakın.
3. Birkaç saniye içinde siteniz canlıya alınacak ve size özel bir `https://...netlify.app` adresi verilecektir.

---

## Yöntem 2: Firebase Hosting ile Yayınlama

Kendi bilgisayarınızda Firebase CLI kurulu olduğunda veya kurduktan sonra uygulamak için:

### 1. Hazırlık ve Kurulum
Bilgisayarınızda Node.js yüklü olmalıdır. Ardından terminalde şu komutu çalıştırarak Firebase CLI'ı kurun:
```bash
npm install -g firebase-tools
```

### 2. Firebase Girişi
Firebase hesabınıza bağlanın (tarayıcı açılacaktır):
```bash
firebase login
```

### 3. Firebase Projesini Başlatma
Bu klasörde (`KayseriSehirRehberiStatic`) terminal açın ve şu komutu yazın:
```bash
firebase init hosting
```
**Kurulum Seçenekleri**:
- Mevcut bir projeyi seçin veya yeni bir proje oluşturun.
- "What do you want to use as your public directory?" sorusuna **`.`** (bulunduğunuz klasör) veya **`./`** yanıtını verin (dosyalar doğrudan bu klasördedir).
- "Configure as a single-page app?" sorusuna **`N`** (Hayır) deyin (bizim 3 ayrı sayfamız var).
- "Set up automatic builds and deploys with GitHub?" sorusuna **`N`** (Hayır) deyin.
- Eğer `index.html` dosyasının üzerine yazılsın mı diye sorarsa kesinlikle **`N`** (Hayır) deyin.

### 4. Canlıya Gönderme (Deploy)
Kurulum tamamlandıktan sonra sitenizi yayınlamak için şu komutu çalıştırın:
```bash
firebase deploy
```
İşlem tamamlandığında Firebase size sitenizin canlı adresini (`https://proje-adi.web.app`) verecektir.
