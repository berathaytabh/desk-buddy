# Desk Buddy temaları

Her tema bu klasörde bir `.json` dosyasıdır. Yeni tema eklemek için:
1. Bir dosyayı kopyala (ör. `klasik.json` → `benim.json`) ve değerleri değiştir.
2. Dosya adını `liste.json` içine ekle.

| Alan | Ne yapar | Örnek |
|---|---|---|
| `ad` | Menüde görünen isim | `"Kedi"` |
| `renk` | Göz rengi (hex) | `"#ffd23f"` |
| `kose` | Köşe yuvarlaklığı: 0.05 kare … 0.5 yuvarlak | `0.3` |
| `bebek` | Göz bebeği: `yok`, `nokta`, `kedi` | `"nokta"` |
| `genis` | Göz genişliği çarpanı | `1.1` |
| `agiz` | Ağız çizilsin mi | `true` |
| `piksel` | LED/piksel görünümü | `true` |
| `anten` | Karides antenleri | `true` |
| `guvenlik` | Fütüristik tek göz (Güvenlik teması) | `true` |

Tabletde temayı değiştirmek için ekranın altındaki saate dokun.


## Esinlenilen açık kaynak yüzler
- **Stack-chan** teması: [stack-chan/stack-chan](https://github.com/stack-chan/stack-chan) (Apache-2.0) yüzünden esinlenilerek yeniden çizildi.
- **Emoji** teması: [78/xiaozhi-esp32](https://github.com/78/xiaozhi-esp32) (MIT) gibi duyguya göre emoji gösterir; emojiler cihazın kendi emoji yazı tipinden gelir.
- **RoboEyes** teması: [FluxGarage/RoboEyes](https://github.com/FluxGarage/RoboEyes) göz kütüphanesinin görünümünden esinlenilerek sıfırdan yazıldı.

## Sesler
- `sesler/` klasöründeki robot tepki sesleri **Kenney.nl** "Digital Audio" ve "Sci-fi Sounds" paketlerinden alındı (CC0, serbest lisans). Ayrıntı: `sesler/LICENSE-kenney.txt`.
