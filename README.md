# TestMaker Akademi - Öğretmen Masaüstü Uygulaması

TestMaker Akademi platformunun öğretmenler için geliştirilmiş resmi masaüstü uygulamasıdır. Bu uygulama, öğretmen panelini yerel bir uygulama konforunda sunar.

![TestMaker Logo](assets/icon.png)

## ✨ Özellikler

- **Cross-Platform Desteği:** Windows, macOS ve Linux işletim sistemleri ile tam uyumlu.
- **Premium Arayüz:** macOS için geliştirilmiş yerleşik başlık çubuğu ve modern tasarım.
- **Hızlı Erişim:** Doğrudan masaüstünden tek tıkla öğretmen paneline bağlantı.
- **Dış Bağlantı Yönetimi:** Linkler sistem tarayıcısında güvenle açılır.

## 🚀 Kurulum

Uygulamanın güncel sürümlerini ileride duyurulacak repo adresinden indirebilirsiniz.

### İşletim Sistemine Göre Kurulum:

- **macOS:** `.dmg` dosyasını indirin, açın ve uygulamayı Uygulamalar klasörüne sürükleyin.
  - *Not:* Eğer "uygulama hasarlı" uyarısı alırsanız terminalde şunu çalıştırın: `xattr -cr /Applications/TestMaker-Teacher.app`
- **Windows:** `.exe` dosyasını indirin ve kurulum talimatlarını takip edin.
- **Linux:** `.deb` dosyasını paket yöneticinizle kurun veya `.AppImage` dosyasını doğrudan çalıştırın.

## 🛠️ Geliştiriciler İçin

1. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```
2. Uygulamayı başlatın:
   ```bash
   npm start
   ```

### Derleme (Build) Komutları:

```bash
npm run build:mac    # macOS için (.dmg)
npm run build:win    # Windows için (.exe)
npm run build:linux  # Linux için (.deb ve .AppImage)
```

## 🌐 Bağlantı

Bu uygulama doğrudan öğretmen paneline bağlanmaktadır.

---
**Yalçın Kovancılar** tarafından geliştirilmiştir.
