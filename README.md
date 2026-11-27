# 📋 Günlük İş Raporu Oluşturucu (MissionTexter)

Günlük iş ve teknik destek raporlarını tek tek elle yazma angaryasını ortadan kaldıran; soruları adım adım cevaplayıp standart mesaj şablonuna dönüştüren ve tek tıkla kopyalamanızı sağlayan hafif, modern ve **gizlilik odaklı** bir web aracıdır.

---

## 🌟 Öne Çıkan Özellikler

- **🔒 Sıfır Veri Kaydı & Tam Gizlilik:**
  - Girdiğiniz hiçbir veri (personel adı, müşteri isimleri, yapılan işlemler, notlar) tarayıcı hafızasına (`localStorage`) veya sunucuya **kaydedilmez**.
  - Sayfa yenilendiğinde veya kapatıldığında veriler otomatik olarak temizlenir.
- **⚡ Anlık Canlı Önizleme:**
  - Formu doldurdukça sağ paneldeki rapor metni anında Discord/Slack/WhatsApp standart formatında şekillenir.
- **📋 Tek Tıkla Kopyala:**
  - "Raporu Kopyala" butonuna bastığınız anda tüm formatlanmış metin panonuza kopyalanır. Doğrudan `Ctrl + V` ile mesaj kutusuna yapıştırabilirsiniz.
- **🎨 7 Farklı Renk Teması:**
  - **Siyah & Kırmızı (Varsayılan):** Koyu kömür siyahı ve canlı neon kırmızı vurgular.
  - **Siber Mavi:** Gece mavisi ve neon camgöbeği.
  - **Matrix Zümrüt:** Koyu zümrüt ve neon yeşil tonları.
  - **Neon Mor:** Derin mor ve fütüristik lavanta.
  - **Discord Klasik:** Orijinal Discord arayüz renkleri.
  - **Kehribar Altın:** Koyu antrasit ve sıcak altın sarısı.
  - **Sade Aydınlık:** Gündüz kullanımına uygun temiz açık tema.
- **📱 %100 Responsive (Mobil & Masaüstü Uyumlu):**
  - Masaüstünde yan yana iki sütunlu çalışma alanı.
  - Telefon ve tabletlerde tek sütunlu pratik akış ve ekranın altında sabit **"Raporu Kopyala"** çubuğu.
- **⌨️ Hızlı Klavye Desteği:**
  - Kutularda bilgi girdikten sonra `Enter` tuşuna basarak hızlıca listeye ekleme yapabilirsiniz.
- **✅ Otomatik "Yok" Kuralı:**
  - Boş bırakılan veya o gün işlem yapılmayan bölümler şablon kuralına uygun olarak otomatik `Yok` ifadesiyle doldurulur.

---

## 📁 Proje Dosya Yapısı

```text
MissionTexter/
├── index.html       # Semantik ve erişilebilir HTML5 arayüzü
├── style.css        # Tema değişkenleri, animasyonlar ve responsive tasarım kuralları
├── app.js           # Dinamik metin formatlayıcı ve arayüz mantığı
└── README.md        # Proje tanıtım ve kullanım kılavuzu
```

---

## 🚀 Nasıl Çalıştırılır?

Herhangi bir kurulum, ek kütüphane veya yerel sunucu (Node.js, Python vb.) gerektirmez.

1. `MissionTexter` klasörünü açın.
2. `index.html` dosyasına çift tıklayın.
3. Varsayılan tarayıcınızda (Google Chrome, Microsoft Edge, Brave, Firefox vb.) hemen açılacaktır.

---

## 📝 Üretilen Rapor Formatı

Sitede girdiğiniz veriler aşağıdaki standart formata dönüştürülür:

```text
GÜNLÜK İŞ RAPORU
Personel Adı Soyadı: [Ad Soyad]
Rapor Tarihi: [GG.AA.YYYY]

1. Teknik Destek Verilenler
• Müşteri / Firma: [Firma Adı]
• Verilen destek: [Yapılan Destek]
• Sonuç: [Çözüldü / Takipte]

2. Tamamlanan İşler
• Yapılan işlem: [Tamamlanan Görev]
• İlgili müşteri / Firma: [İlgili Birim]

3. Bekleyen / Sarkan İşler
• Yapılacak işlem: [Bekleyen Görev]
• Mevcut durum: [Şu anki Durum]
• Bekleme / Gecikme nedeni: [Gecikme Sebebi]

4. Genel Değerlendirme (İsteğe Bağlı)
• Gün içerisindeki genel değerlendirme, karşılaşılan sorunlar veya öneriler: [Notlar / Yok]

5.Ek Not (İsteğe Bağlı):
[Ekstra Not / Yok]
```
*(Hiçbir işlem girilmeyen bölümlerde doğrudan `Yok` yazar.)*

---

## 💡 İpuçları

- Aynı gün içerisinde birden fazla teknik destek veya tamamlanan iş varsa, her biri için bilgileri girip **"➕ Bu İşi Rapora Ekle"** butonuna basarak alt alta listeleyebilirsiniz.
- Yanlış eklediğiniz bir madde olursa yanındaki **✕** simgesine tıklayarak anında silebilirsiniz.
- Ekran görüntüsü veya tarayıcı geçmişi kapandığında gizliliğiniz korunur.
