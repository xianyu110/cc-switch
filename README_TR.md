<div align="center">

# CC Switch

### Claude Code, Claude Desktop, Codex, Gemini CLI, Grok Build, OpenCode, OpenClaw, Hermes Agent, Pi, MiniMax Code, Kimi Code, DeepSeek Harness, Antigravity, Oh My Pi, GitHub Copilot CLI, WorkBuddy, WorkBuddy Code, ZCode, Qoder CLI ve Step Code için Hepsi Bir Arada Yönetici

**API sağlayıcılarını tek tıkla değiştirin; MCP, Skills ve Prompts'u tek yerden yönetin — JSON / TOML / YAML yapılandırma dosyalarını elle düzenlemeye son.**

[![Version](https://img.shields.io/github/v/release/farion1231/cc-switch?color=blue&label=version)](https://github.com/farion1231/cc-switch/releases)
[![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-lightgrey.svg)](https://github.com/farion1231/cc-switch/releases)
[![Built with Tauri](https://img.shields.io/badge/built%20with-Tauri%202-orange.svg)](https://tauri.app/)
[![Downloads](https://img.shields.io/github/downloads/farion1231/cc-switch/total)](https://github.com/farion1231/cc-switch/releases/latest)

<a href="https://trendshift.io/repositories/15372" target="_blank"><img src="https://trendshift.io/api/badge/repositories/15372" alt="farion1231%2Fcc-switch | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
<a href="https://www.star-history.com/#farion1231/cc-switch&Date"><picture><source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/badge?repo=farion1231/cc-switch&theme=dark" /><img alt="Star History Rank" src="https://api.star-history.com/badge?repo=farion1231/cc-switch" width="196" height="55" /></picture></a>

<a href="https://trendshift.io/repositories/15372?utm_source=trendshift-badge&amp;utm_medium=badge&amp;utm_campaign=badge-trendshift-15372" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/trendshift/repositories/15372/daily?language=Rust" alt="farion1231%2Fcc-switch | Trendshift" width="250" height="55"/></a>
<a href="https://trendshift.io/repositories/15372?utm_source=trendshift-badge&amp;utm_medium=badge&amp;utm_campaign=badge-trendshift-15372" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/trendshift/repositories/15372/weekly?language=Rust" alt="farion1231%2Fcc-switch | Trendshift" width="250" height="55"/></a>
<a href="https://trendshift.io/repositories/15372?utm_source=trendshift-badge&amp;utm_medium=badge&amp;utm_campaign=badge-trendshift-15372" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/trendshift/repositories/15372/monthly?language=Rust" alt="farion1231%2Fcc-switch | Trendshift" width="250" height="55"/></a>


[English](README.md) | [简体中文](README_ZH.md) | [繁體中文](README_ZH-TW.md) | [日本語](README_JA.md) | [한국어](README_KO.md) | Türkçe | [Русский](README_RU.md) | [Deutsch](README_DE.md) | [Português-BR](README_BR.md) | [Değişiklik Günlüğü](CHANGELOG.md)

**[İndir](#kurulum) · [Hızlı Başlangıç](#hızlı-başlangıç) · [Özellikler](#özellikler) · [SSS](#sss) · [Kullanım Kılavuzu](docs/user-manual/en/README.md)**

</div>



## MomoAI

Bu dağıtım MomoAI uyumlu ağ geçidi ön ayarını tutar: [momoai.asia](https://momoai.asia/)

## Neden CC Switch?

Claude Code, Codex ve Gemini CLI gibi yapay zeka kodlama araçlarının her birinin kendi yapılandırma biçimi vardır. API sağlayıcısını değiştirmek JSON, TOML, YAML veya `.env` dosyalarını elle düzenlemek anlamına gelir; MCP, Skills ve istemlerin de her araçta ayrı ayrı bakımı yapılmalıdır.

**CC Switch** bunların hepsini tek bir masaüstü uygulamasında toplar: bir hazır ayar seçin, anahtarınızı girin ve tek tıkla geçin. Geçiş yalnızca bağlantı ayrıntılarını — uç nokta, anahtar ve model — değiştirir; böylece eklentileriniz, hook'larınız, MCP'leriniz ve kendi eklediğiniz yorumlar olduğu gibi kalır.

- **Tek Uygulama, Yirmi Araç** — Claude Code, Claude Desktop, Codex, Gemini CLI, Grok Build, OpenCode, OpenClaw, Hermes, Pi, MiniMax Code, Kimi Code, DeepSeek Harness, Antigravity, Oh My Pi, GitHub Copilot CLI, WorkBuddy, WorkBuddy Code, ZCode, Qoder CLI ve Step Code
- **Elle Düzenlemeye Son** — AWS Bedrock, NVIDIA NIM ve topluluk aktarma hizmetleri dahil 90'dan fazla sağlayıcı hazır ayarı
- **Doğrudan, Yönlendirme veya Birleştirme — Seçim Sizin** — Doğrudan, aracı doğrudan sağlayıcıya bağlar; Yönlendirme, istekleri makineniz üzerinden iletir, API biçimlerini dönüştürür ve otomatik yük devri yapar; böylece Claude Code'da GPT'yi, Codex'te Claude'u kullanabilirsiniz; Birleştirme ise birden fazla sağlayıcının modellerini Claude Code, Claude Desktop, Codex veya Antigravity'de tek bir model listesine koyar ve her istek seçtiğiniz modelin sağlayıcısına gider
- **Merkezi MCP, Skills ve İstemler** — MCP sunucularını ve Skills'i bir kez ekleyin, ardından hangi araçlarla eşitleneceğini seçin; istemler her araç için ayrı ayrı tutulur
- **Okunabilir Oturumlar** — Her aracın oturum günlüklerini bir okuma görünümüne dönüştürür: her turun ne yaptığı, hangi dosyaların değiştiği ve hangi adımın başarısız olduğu tek bakışta görünür
- **Kullanım ve Kotalar Bir Bakışta** — Yerel yönlendirme olmadan bile token kullanımını ve harcamayı izleyin; kalan abonelik kotası ve hesap bakiyeleri doğrudan sağlayıcı kartlarında ve tepsi menüsünde görünür
- **Çapraz Platform** — Tauri 2 ile geliştirilmiş, Windows, macOS ve Linux için yerel masaüstü uygulaması

## Ekran Görüntüleri

<table>
<tr>
<td align="center" width="50%"><img src="assets/release-notes/v4.0.0/main-en.png" alt="Ana arayüz: kenar çubuğu, Doğrudan / Yönlendirme / Birleştirme sekmeleri ve sağlayıcı kartları" width="400"><br>Ana Arayüz</td>
<td align="center" width="50%"><img src="assets/release-notes/v4.0.0/apps-en.png" alt="Uygulamalar sayfası: tüm yapay zeka kodlama araçlarının sürümleri, kurulumu ve yükseltmeleri tek yerde" width="400"><br>Uygulamalar Sayfası</td>
</tr>
<tr>
<td align="center"><img src="assets/release-notes/v4.0.0/agg-en.png" alt="Birleştirme modu: bir varsayılan sağlayıcı ve eklenmiş birkaç sağlayıcı" width="400"><br>Birleştirme Modu</td>
<td align="center"><img src="assets/release-notes/v4.0.0/agg-codex-en.png" alt="Codex'in model seçicisi, birden fazla sağlayıcının modellerini listeliyor" width="400"><br>Codex'te Birleştirilmiş Model Listesi</td>
</tr>
<tr>
<td align="center"><img src="assets/release-notes/v4.0.0/session-en.png" alt="Oturum okuma görünümü: adım özetleri, araç çağrısı ayrıntıları ve konuşma anahatları" width="400"><br>Oturum Okuma Görünümü</td>
<td align="center"><img src="assets/release-notes/v4.0.0/usage-en.png" alt="Kullanım: ısı haritası ve istek günlükleri" width="400"><br>Kullanım</td>
</tr>
</table>

## Kurulum

### Sistem Gereksinimleri

- **Windows**: Windows 10 ve üzeri
- **macOS**: macOS 12 (Monterey) ve üzeri
- **Linux**: glibc 2.35+ ve WebKitGTK 4.1 bulunan x86_64 veya ARM64 — ör. Ubuntu 22.04+, Debian 12+ ve güncel Fedora sürümleri; RHEL / Rocky / Alma 8–9 henüz desteklenmiyor

### Windows Kullanıcıları

[Releases](../../releases) sayfasından en son `CC-Switch-v{version}-Windows.msi` yükleyicisini veya `CC-Switch-v{version}-Windows-Portable.zip` taşınabilir sürümünü indirin. Windows on ARM için `CC-Switch-v{version}-Windows-arm64.msi` veya `CC-Switch-v{version}-Windows-arm64-Portable.zip` dosyasını indirin.

### macOS Kullanıcıları

**Yöntem 1: Homebrew ile kurulum (Önerilir)**

```bash
brew install --cask cc-switch
```

Güncelleme:

```bash
brew upgrade --cask cc-switch
```

**Yöntem 2: Elle indirme**

[Releases](../../releases) sayfasından `CC-Switch-v{version}-macOS.dmg` (önerilir) veya `.zip` dosyasını indirin. Bu bir Universal derlemedir ve hem Apple Silicon hem de Intel Mac'lerde yerel olarak çalışır.

> **Not**: macOS için CC Switch, Apple tarafından kod imzalı ve noter onaylıdır. Doğrudan kurup açabilirsiniz.

### Arch Linux Kullanıcıları

**paru ile kurulum (Önerilir)**

```bash
paru -S cc-switch-bin
```

### Linux Kullanıcıları

En son Linux derlemesini [Releases](../../releases) sayfasından indirin:

- `CC-Switch-v{version}-Linux-x86_64.deb` / `-Linux-arm64.deb` (Debian/Ubuntu)
- `CC-Switch-v{version}-Linux-x86_64.rpm` / `-Linux-arm64.rpm` (Fedora ve WebKitGTK 4.1 içeren diğer RPM dağıtımları)
- `CC-Switch-v{version}-Linux-x86_64.AppImage` / `-Linux-arm64.AppImage` (yukarıdaki gereksinimleri karşılayan herhangi bir dağıtım)

> **Flatpak**: Resmi sürümlere dahil değildir. `.deb` dosyasından kendiniz derleyebilirsiniz — talimatlar için [`flatpak/README.md`](flatpak/README.md) dosyasına bakın.

## Hızlı Başlangıç

### Temel Kullanım

1. **Sağlayıcı Ekle**: Kenar çubuğundan yönetmek istediğiniz aracı seçin, ardından sayfanın sağ üst köşesindeki "+" (Sağlayıcı Ekle) düğmesine tıklayın → Bir hazır ayar seçin veya özel bir yapılandırma oluşturun
2. **Sağlayıcıyı Değiştir**:
   - Ana arayüz: Sağlayıcıyı seçin → "Etkinleştir"e tıklayın (birlikte yaşama modundaki araçlarda düğme "Ekle" / "Kaldır", Pi ve Oh My Pi için "Etkinleştir" / "Kaldır"dır ve aynı anda birden fazla sağlayıcı ekleyebilirsiniz; hangi araçların birlikte yaşama modunda olduğunu aşağıdaki tablo gösterir)
   - Sistem Tepsisi: Her araç için tek bir satır (geçiş modundaki araçlar "ad · mod · sağlayıcı · kota", birlikte yaşama modundaki araçlar eklenen sağlayıcı sayısını gösterir); alt menüdeki bir sağlayıcı adına tıklamak geçiş modundaki araçta o sağlayıcıya geçer, birlikte yaşama modundaki araçta onu ekler (kaldırma ana pencerede yapılır)
3. **Etkili Olma**: Claude Code yeniden başlatma gerektirmez; Codex, Gemini CLI ve Grok Build için terminalinizi veya CLI aracını yeniden başlatın; Antigravity'de yeni başlatılan `agy` değişikliği hemen alır, masaüstü uygulaması ise yeniden başlatılmalıdır; Claude Desktop için uygulamanın kendisini yeniden başlatın (bkz. SSS)
4. **Resmi Girişe Dönüş**: Listedeki yerleşik resmi sağlayıcıya (ör. "Claude Official") geçin, aracı yeniden başlatın, ardından giriş/OAuth akışını izleyin
5. **Yönlendirme ve Birleştirme (isteğe bağlı)**: Claude Code, Claude Desktop, Codex, Gemini CLI, Grok Build ve Antigravity sayfalarının üstünde "Doğrudan" / "Yönlendirme" sekmeleri, Claude Code, Claude Desktop, Codex ve Antigravity'de ayrıca "Birleştirme" sekmesi bulunur. Bir sekmeye tıklamak yalnızca baktığınız görünümü değiştirir, yapılandırmanıza dokunmaz; gerçekten geçmek için sayfadaki "Yönlendirmeyi başlat" veya "Birleştirme moduna geç" düğmesine, geri dönmek için "Doğrudan bağlantıya dön"e tıklayın. Claude Code'da OpenAI veya Gemini biçimli sağlayıcıları ya da Codex'te Claude'u kullanmak için Yönlendirme'yi; birden fazla sağlayıcının modellerini tek bir model listesinde karıştırmak için Birleştirme'yi kullanın
6. **Araçları Yönet**: Kenar çubuğundaki "Uygulamalar" sayfası her yapay zeka kodlama aracının sürümünü, kurulum konumunu ve kaynağını tek yerde gösterir; kurabilir, yükseltebilir veya tümünü yükseltebilir, ayrıca hangi araçların kenar çubuğunda görüneceğini seçebilirsiniz

### MCP, İstemler, Skills, Projeler ve Oturumlar

- **MCP**: Kenar çubuğunda "MCP"ye tıklayın → Şablonlarla veya özel yapılandırmayla sunucu ekleyin (veya "Mevcut Olanı İçe Aktar") → Her araç için eşitlemeyi açıp kapatın
- **İstemler**: Kenar çubuğunda "İstemler"e tıklayın → Markdown düzenleyiciyle istem oluşturun → Bir istemi etkinleştirerek o aracın istem dosyasına yazın
- **Skills**: Kenar çubuğunda "Skills"e tıklayın → "Becerileri Keşfedin" → skills.sh'de arama yapın veya GitHub depolarına göz atın → Desteklenen araçlara tek tıkla kurun
- **Projeler**: Önce "Ayarlar → Genel"de "Proje değiştiriciyi göster"i açın, ardından Claude Code, Claude Desktop veya Codex sayfasında üstteki proje değiştiriciyi açın → Mevcut yapılandırmayı kaydetmek için "Yeni proje"; daha sonra tüm kurulumu bir anda değiştirmek için değiştiriciden seçin
- **Oturumlar**: Kenar çubuğunda "Oturumlar"a tıklayın → Konuşma geçmişine göz atın ve arayın, okuma görünümünü açın veya her aracın oturumlarını geri yükleyin
- **Hesaplar**: Claude, GitHub Copilot, ChatGPT, xAI (Grok), Kimi Code, DeepSeek Harness, Antigravity, WorkBuddy, WorkBuddy Code ve Qoder hesaplarındaki oturumları yönetmek ve aboneliklerinizi sağlayıcı olarak kullanmak için kenar çubuğunda "Hesaplar"a tıklayın. Kimi Code, her biri ayrı kimlik bilgilerine ve yerel bir sağlayıcıya sahip birden fazla resmi hesabı destekler; ilk giriş Kimi'nin yerel varsayılan kimlik bilgisi yuvasını kullanır. Oturum açma, yeniden kimlik doğrulama ve oturum kapatmayı buradan yönetin. Yerel yapılandırmada hâlâ bulunan resmi Kimi OAuth düğümleri sağlayıcı sayfasında korunur; kayıtlı profiller, yerel düğümleri kaldırıldıktan sonra silinebilir.

> **Not**: İlk açılışta CC Switch, mevcut Claude Code, Codex, Gemini CLI, Grok Build ve Antigravity yapılandırmanızı `default` adlı bir sağlayıcı olarak otomatik içe aktarır ve bu araçların ile Claude Desktop'ın her biri için bir resmi sağlayıcı ekler; böylece yapılandırdığınız hiçbir şey kaybolmaz.

Sağlayıcı yönetimi, MCP/İstemler/Skills, yerel yönlendirme ve yük devri ve daha fazlasını kapsayan, her özelliğe ilişkin ayrıntılı kılavuzlar için **[Kullanım Kılavuzu](docs/user-manual/en/README.md)**'na göz atın.

## Özellikler

[Tam Değişiklik Günlüğü](CHANGELOG.md) | [v4.0 Sürüm Notları](docs/release-notes/v4.0.4-en.md)

### Araç Bazında Desteklenen Özellikler

| Araç | Sağlayıcılar | Yerel Yönlendirme | Birleştirme | Tepsi | MCP | Skills | İstemler | Oturumlar | Kullanım İstatistikleri |
| --- | --- | :---: | :---: | :---: | :---: | :---: | --- | :---: | :---: |
| Claude Code | Geçiş | ✓ | ✓ | Geçiş | ✓ | ✓ | CLAUDE.md | ✓ | ✓ |
| Claude Desktop | Geçiş | ✓ | ✓ | Geçiş | – | – | – | – | Yalnızca Yönlendirmede |
| Codex | Geçiş | ✓ | ✓ | Geçiş | ✓ | ✓ | AGENTS.md | ✓ | ✓ |
| Gemini CLI | Geçiş | ✓ | – | Geçiş | ✓ | ✓ | GEMINI.md | ✓ | ✓ |
| Grok Build | Geçiş | ✓ | – | Geçiş | ✓ | ✓ | AGENTS.md | ✓ | ✓ |
| OpenCode | Birlikte | – | – | Ekle | ✓ | ✓ | AGENTS.md | ✓ | ✓ |
| OpenClaw | Birlikte | – | – | Ekle | – | – | Çalışma alanı düzenleyicisi | ✓ | – |
| Hermes | Birlikte | – | – | Ekle | ✓ | ✓ | SOUL.md, Bellek | ✓ | – |
| Pi | Birlikte | – | – | Ekle | ✓ | ✓ | AGENTS.md, SYSTEM.md, istem şablonları | ✓ | ✓ |
| MiniMax Code | Birlikte | – | – | Ekle | ✓ | ✓ | AGENTS.md | ✓ | ✓ |
| Kimi Code | Birlikte | – | – | Ekle | ✓ | ✓ | AGENTS.md | ✓ | ✓ |
| DeepSeek Harness | Birlikte | – | – | Ekle | ✓ | ✓ | AGENTS.md | ✓ | ✓ |
| Antigravity | Geçiş | ✓ | ✓ | Geçiş | ✓ | ✓ | AGENTS.md | ✓ | ✓ |
| Oh My Pi | Birlikte | – | – | Ekle | ✓ | ✓ | AGENTS.md | ✓ | ✓ |
| GitHub Copilot CLI | Birlikte / Terminal aç | – | – | Ekle | ✓ | ✓ | copilot-instructions.md | ✓ | ✓ |
| WorkBuddy | Birlikte | – | – | Ekle | ✓ | ✓ | MEMORY.md | ✓ | ✓ |
| WorkBuddy Code | Birlikte | – | – | Ekle | ✓ | ✓ | CODEBUDDY.md | ✓ | ✓ |
| ZCode | Birlikte | – | – | Ekle | ✓ | ✓ | AGENTS.md | ✓ | ✓ |
| Qoder CLI | Birlikte | – | – | Ekle | ✓ | ✓ | AGENTS.md | ✓ | ✓ |
| Step Code | Birlikte | – | – | Ekle | ✓ | ✓ | AGENTS.md | ✓ | ✓ |

- **Geçiş**: aynı anda yalnızca bir sağlayıcı etkindir; **Birlikte**: birden fazla sağlayıcı aynı anda aracın kendi yapılandırmasına yazılır ve birini aracın içinden seçersiniz. GitHub Copilot CLI'nin kendi modelini getir (BYOK) kartları birlikte yaşar, resmi giriş kartı ise yalnızca terminal açar: kart aracın yapılandırmasına yazmaz, karttan açılan terminal aracı bu kartla başlatır.
- **Yerel Yönlendirme**: CC Switch istekleri makinenizde iletir ve API biçimlerini dönüştürür; aşağıdaki [Yerel Yönlendirme ve Yük Devretme](#yerel-yönlendirme-ve-yük-devretme) bölümüne bakın. Claude Desktop'ın da Doğrudan ve Yönlendirme modları vardır ve aynı yerel yönlendirmeden geçer, ancak yük devri yapılmaz; "Model Eşleme" sağlayıcıları (Claude dışı modeller) yalnızca Yönlendirme modunda çalışır.
- **Birleştirme**: Birden fazla sağlayıcının modellerini tek bir model listesine koyar ve her isteği seçtiğiniz modelin sağlayıcısına gönderir; aşağıdaki [Birleştirme Modu](#birleştirme-modu) bölümüne bakın.
- **Tepsi**: Geçiş modundaki araçlar tepsiden sağlayıcı değiştirir; birlikte yaşama modundaki araçlar tepsiden sağlayıcı ekler, kaldırma ana pencerede yapılır.
- **Oturumlar**: Konuşma geçmişine göz atın ve arayın, okuma görünümünü açın ve bir konuşmayı sürdürmek için devam komutunu kopyalayın (OpenClaw, Hermes, DeepSeek Harness, WorkBuddy ve ZCode oturumlarını sürdürme henüz desteklenmiyor). Hermes yalnızca en son 500 oturumu gösterir.
- **Kullanım İstatistikleri**: Yerel yönlendirme olmadan kullanım, her aracın yerel oturum günlüklerinden toplanır; yerel yönlendirmeden geçen istekler de sayılır.
- Claude Desktop sayfasından açılan MCP, Skills, İstemler ve Oturumlar panelleri Claude Code için geçerlidir.

### Sağlayıcı Yönetimi

- **90'dan fazla sağlayıcı hazır ayarı** — Bir hazır ayar seçip anahtarınızı girerek sağlayıcı ekleyin veya özel bir yapılandırma oluşturun. Ekleme paneli ad (Çince adlar dahil) ve alan adına göre aramaya izin verir; bir sağlayıcının farklı planları ve bölgeleri tek satırda birleştirilir
- **Yalnızca anahtar alanlar** — Geçiş yalnızca uç nokta, anahtar ve model gibi bağlantı ayrıntılarını değiştirir; eklentiler, hook'lar, MCP, kendi eklediğiniz ayarlar ve yorumlar olduğu gibi kalır. Düzenleyici, geçişten sonra yapılandırma dosyasının nasıl görüneceğini gösterir ve CC Switch her yapılandırma dosyasını ilk kez yeniden yazmadan önce otomatik yedekler
- **Projeler** — Claude Code'un veya Codex'in mevcut sağlayıcı, MCP, Skills ve istem dosyalarını bir proje olarak kaydedin (Claude Desktop için yalnızca sağlayıcı kaydedilir), ardından sayfanın üstündeki proje değiştiriciden veya tepsiden tüm kurulumu tek tıkla değiştirin; başka bir projeye geçtiğinizde mevcut durum otomatik olarak önceki projeye geri kaydedilir. Proje değiştirici varsayılan olarak gizlidir; "Ayarlar → Genel"de "Proje değiştiriciyi göster"i açın
- **Hesaplar (Beta)** — Kenar çubuğundaki "Hesaplar"da birden fazla Claude, GitHub Copilot, ChatGPT, xAI (Grok), Kimi Code, Antigravity, WorkBuddy, WorkBuddy Code ve Qoder hesabında ve DeepSeek Harness resmî hesabında (tek hesap) oturum açın ve bu abonelikleri sağlayıcı olarak kullanın (Claude Code, Claude Desktop ve Codex'te ters vekil olarak kullanılan Copilot, Codex OAuth ve xAI OAuth kartları Yönlendirme modunda kullanılmalıdır). Bir aboneliği resmi istemci dışında kullanmak sağlayıcının hizmet şartlarını ihlal edebilir; riski kendiniz değerlendirin
- **Claude Desktop için üçüncü taraf sağlayıcılar** — Anthropic uyumlu uç noktalara doğrudan bağlanın; Claude olmayan modeller için "Model Eşleme"yi seçerek Sonnet, Opus ve Haiku gibi katmanları yerel yönlendirme üzerinden sağlayıcının gerçek modellerine eşleyin
- **Evrensel sağlayıcılar** — Tek bir yapılandırma Claude Code, Codex ve Gemini CLI ile eşitlenir
- Tek tıkla geçiş, sistem tepsisinden hızlı geçiş (geçiş modundaki araçlar sağlayıcı değiştirir, birlikte yaşama modundaki araçlar sağlayıcı ekler), sürükle-bırak sıralama, içe/dışa aktarma

### Yerel Yönlendirme ve Yük Devretme

- **API biçimi dönüştürme** — Yerel yönlendirme, istekleri Anthropic Messages, OpenAI Chat Completions, OpenAI Responses ve Gemini Native arasında dönüştürür: Claude Code ve Claude Desktop, OpenAI veya Gemini biçimli sağlayıcıları; Codex ve Grok Build ise Chat Completions, Anthropic Messages veya Gemini Native sağlayıcılarını kullanabilir
- **Araç başına anahtar** — Claude Code, Claude Desktop, Codex, Gemini CLI, Grok Build ve Antigravity ayrı ayrı Yönlendirme moduna girebilir: sayfanın üstündeki "Yönlendirme" sekmesinde "Yönlendirmeyi başlat"a tıklayın. Yönlendirme modunda sağlayıcı değiştirmek sonraki istekler için hemen geçerli olur (geçiş modeli değiştiriyorsa Codex, Gemini CLI ve Grok Build'in yine de yeniden başlatılması gerekebilir; Claude Desktop ve Antigravity masaüstü uygulaması yeni model listesini görmek için yeniden başlatılmalıdır). CC Switch'ten çıktığınızda önce doğrudan yapılandırmayı geri yazar ve bir sonraki açılışta yeniden bağlanır (Claude Desktop hariç: yapılandırmasını yalnızca açılışta okuduğu için yönlendirme yapılandırması yerinde kalır; kullandığınız sürece CC Switch'i açık tutun)
- **Otomatik yük devri** — Her araç için bir yük devri kuyruğu yapılandırın (Claude Desktop hariç); bir istek başarısız olduğunda CC Switch otomatik olarak kuyruktaki sonraki sağlayıcıya geçer; devre kesici ve sağlayıcı sağlık izleme ile desteklenir
- **Düzeltici** — Bazı yukarı akışların işleyemediği belirli istekleri otomatik düzeltir (ör. Thinking imzaları veya görseller desteklenmediğinde geri dönüş)
- Resmi sağlayıcılar (ör. Claude Official) yerel yönlendirmeden geçemez (Codex'in OpenAI Official'ı hariç)
- Yönlendirme hizmetinin durumu, dinleme adresi ve yük devri ayarlarının tümü "Ayarlar → Yerel yönlendirme"de bulunur
- Kılavuzlar: [Claude Code'da GPT Kullanımı](docs/guides/claude-codex-routing-guide-en.md) · [Codex'te Claude Kullanımı](docs/guides/codex-claude-routing-guide-en.md)

### Birleştirme Modu

- **Tek model listesi, birçok sağlayıcı** — Claude Code, Claude Desktop, Codex veya Antigravity sayfasında "Birleştirme"ye geçin ve birkaç sağlayıcı ekleyin; modelleri istemcinin model seçicisinde birlikte görünür. Her istek seçtiğiniz modelin sağlayıcısına gider, CC Switch'te geçiş yapmanıza gerek kalmaz
- **İstediğiniz zaman ekleyin ve kaldırın** — Bir sağlayıcı kartında "Ekle" veya "Kaldır"a tıklayın, ardından bir sağlayıcıyı varsayılan seçin; birleştirilmiş bir model belirtmeyen istekler ona gider. Codex'in OpenAI Official'ı yalnızca varsayılan sağlayıcı olabilir; Claude resmi abonelikleri şu anda Birleştirme'de desteklenmiyor; Antigravity yalnızca varsayılan sağlayıcıyla aynı protokolü kullanan sağlayıcıları kabul eder
- **Notlar** — Birleştirme yük devri sağlamaz; Claude Code 2.1.243 veya üzeri sürüm gerektirir; Codex, Claude Desktop ve Antigravity, birleştirilmiş liste değiştikten sonra yeniden başlatma gerektirir, Claude Code gerektirmez. Bir oturum içinde model değiştirdiğinizde yeni model istem önbelleğini yeniden oluşturmak zorunda kalır, bu yüzden ilk tur biraz daha pahalıya gelir
- Birleştirme modunun tasarımının büyük bölümü [opencodex](https://github.com/lidge-jun/opencodex)'ten esinlenmiştir — yazarına ve katkıda bulunanlara teşekkürler
- Belgeler: [Birleştirme modu kılavuzu](docs/user-manual/en/4-proxy/4.6-aggregation.md) · [Resimli rehber (Çince)](docs/guides/aggregation-mode-guide-zh.md)

### MCP, İstemler ve Skills

- **Birleşik MCP paneli** — Tüm MCP sunucularını tek yerden yönetin, her birinin hangi araçlarla eşitleneceğini seçin (Claude Desktop ve OpenClaw dışındaki tüm araçlar), her aracın mevcut yapılandırmalarını içe aktarın ve Deep Link ile içe aktarın
- **İstemler** — Markdown düzenleyicili, araç başına bir istem kitaplığı; bir istemi etkinleştirmek onu aracın istem dosyasına (CLAUDE.md / AGENTS.md / GEMINI.md) yazar ve dosyanın mevcut içeriği önce kitaplığa kaydedilir, böylece hiçbir şey kaybolmaz. Pi ayrıca SYSTEM.md, APPEND_SYSTEM.md ve istem şablonlarını düzenleyebilir
- **Skills** — skills.sh'de arayın veya GitHub depolarından ya da ZIP dosyalarından tek tıkla kurun; güncellemeleri denetleyin ve tümünü tek tıkla güncelleyin; her araca otomatik olarak, yalnızca sembolik bağlarla veya yalnızca kopyalarla eşitleyin; isteğe bağlı olarak `~/.agents/skills` içinde saklayabilirsiniz
- Her üç panel de aramayı destekler; MCP ve Skills ayrıca araç başına tek seferde etkinleştirilip devre dışı bırakılabilir; sağlayıcılar, MCP sunucuları ve istemler içerik alanında tam sayfa düzenlenir ve kaydedilmemiş değişikliklerle ayrılmadan önce uyarılırsınız

### Kullanım ve Maliyet Takibi

- **Kullanım panosu** — Yerel yönlendirme olmadan çalışır: varsayılan olarak her aracın yerel oturum günlüklerini otomatik tarar ve istekleri, token'ları, önbellek isabet oranını, çıktı hızını ve harcamayı sağlayıcı ve model bazında; trend grafikleri, tüm yılı kapsayan ısı haritası ve istek başına günlüklerle izler
- **Kotalar ve bakiyeler** — Sağlayıcı kartları ve tepsi, kalanı ve sıfırlanma geri sayımını gösterir, ör. "5h 94% left": resmi abonelik kotaları (Claude, ChatGPT, Gemini, SuperGrok), Coding Plan 5 saatlik / haftalık / aylık kotaları (Kimi, Zhipu GLM, MiniMax, Volcengine Ark vb.) ve hesap bakiyeleri (DeepSeek, OpenRouter, SiliconFlow vb.); bazıları önce sağlayıcı kartındaki "Kullanım sorgusunu yapılandırma" ile açılmalıdır, diğer sağlayıcılar için özel bir kullanım betiği yazabilirsiniz. ChatGPT abonelikleri ayrıca kalan limit sıfırlamalarını ve Codex Credits bakiyesini gösterir
- **Özel fiyatlandırma** — Model başına fiyat belirleyin veya models.dev veya modelinfo.dev'den içe aktarın

### Oturum Yöneticisi ve Çalışma Alanı

- **Oturum okuma görünümü** — Her aracın oturum günlüklerini yapılandırılmış içeriğe ayrıştırır: metin, düşünme, araç çağrıları, araç sonuçları ve görseller ayrı ayrı gösterilir; her çalışma turu tek satırlık bir özete daralır (kaç adım, kaç dosya değişti, kaç hata), başarısız adımlar kırmızıyla işaretlenir; sağda bir konuşma anahattı bulunur, ayrıca oturum içi arama, Markdown dışa aktarma ve tek bir turu veya tüm konuşmayı kopyalama vardır
- **Listeleme ve sürdürme** — Projeye veya zamana göre gruplayın, başlıklarda, dizinlerde, mesajlarda veya oturum kimliklerinde arayın ve toplu silin; bir konuşmayı sürdürmek için devam komutunu kopyalayın, macOS'ta tek tıkla terminalde sürdürün
- **Çalışma alanı düzenleyicisi** (OpenClaw) — Ajan dosyalarını (AGENTS.md, SOUL.md vb.) ve günlük belleği düzenleyin
- **Bellek** (Hermes) — Hermes'in MEMORY.md ve USER.md dosyalarını düzenleyin

### Sistem ve Platform

- **Bulut eşitleme** — WebDAV (Jianguoyun, Nextcloud, Synology NAS vb.) veya S3 uyumlu depolama (AWS S3, Cloudflare R2, Alibaba Cloud OSS, Tencent Cloud COS vb.) üzerinden cihazlar arasında eşitleyin; CC Switch yapılandırma dizinini Dropbox, OneDrive veya iCloud gibi bir bulut sürücü klasörüne de koyabilirsiniz
- **CLI araç yönetimi** — Kenar çubuğundaki "Uygulamalar" sayfasında Claude Code ve Codex gibi komut satırı araçlarının mevcut ve en son sürümlerini görün, tek tıkla kurun, yükseltin veya tümünü yükseltin ve yinelenen kurulumları teşhis edin; Windows'ta WSL içindeki araçları da yönetebilir (bkz. SSS)
- **Deep Link** (`ccswitch://`) — Bir bağlantıyla tek tıkta sağlayıcıları, MCP sunucularını ve istemleri içe aktarın ya da skill depoları ekleyin; bağlantıları [çevrimiçi oluşturucu](https://github.com/xianyu110/cc-switch/blob/main/deplink.html) ile oluşturun; içe aktarma düğmesi isteyen site sahipleri [entegrasyon kılavuzunu](https://github.com/farion1231/cc-switch/blob/main/docs/guides/deeplink-site-integration-guide-en.md) izleyebilir
- **Yerleşik yardımcı araçlar** — Claude Code'un ilk çalıştırma onayını atlayın, yapay zeka atıfını gizleyin, VS Code Claude Code uzantısının CC Switch'in sağlayıcı geçişlerini izlemesini sağlayın ve daha fazlası
- Koyu / Açık / Sistem teması, otomatik başlatma, otomatik güncelleyici, atomik yazma, otomatik yedekler (her yedeğin nerede olduğunu ve ne kadar yer kapladığını "Ayarlar → Veri"de görün), i18n (Basitleştirilmiş Çince, Geleneksel Çince, İngilizce, Japonca, Korece, Türkçe, Rusça, Almanca)

## SSS

<details>
<summary><strong>CC Switch hangi yapay zeka araçlarını destekliyor?</strong></summary>

CC Switch yirmi aracı destekler: **Claude Code**, **Claude Desktop**, **Codex**, **Gemini CLI**, **Grok Build**, **OpenCode**, **OpenClaw**, **Hermes**, **Pi**, **MiniMax Code**, **Kimi Code**, **DeepSeek Harness**, **Antigravity**, **Oh My Pi**, **GitHub Copilot CLI**, **WorkBuddy**, **WorkBuddy Code**, **ZCode**, **Qoder CLI**, **Step Code**. Her aracın kendine ait sağlayıcı hazır ayarları ve yapılandırma yönetimi vardır; her birinin neleri desteklediği için [Araç Bazında Desteklenen Özellikler](#araç-bazında-desteklenen-özellikler) bölümüne bakın.

</details>

<details>
<summary><strong>Sağlayıcı değiştirdikten sonra terminali yeniden başlatmam gerekir mi?</strong></summary>

Araca bağlıdır:

- **Claude Code**: sağlayıcı verilerinin anlık değiştirilmesini destekler — yeniden başlatma gerekmez.
- **Codex, Gemini CLI, Grok Build**: değişikliklerin etkili olması için terminalinizi veya CLI aracını yeniden başlatın (CC Switch geçişten sonra sizi hatırlatır). Yönlendirme modunda istekler hemen yeni sağlayıcıya gider, ancak geçiş modeli değiştiriyorsa üç araç da yine de yeniden başlatma gerektirebilir.
- **Antigravity**: yeni başlatılan `agy` değişikliği hemen alır; Antigravity masaüstü uygulaması yapılandırmasını yalnızca açılışta okur, bu yüzden onu yeniden başlatın.
- **Birleştirme modu**: Claude Code'un birleştirilmiş modellerindeki değişiklikler hemen geçerli olur; Codex'te Birleştirme'ye girmek veya çıkmak ve birleştirilmiş model listesini değiştirmek tam yeniden başlatma gerektirir — sonraki maddeye bakın. Claude Desktop ve Antigravity de yeni model listesini görmek için yeniden başlatılmalıdır.
- **Claude Desktop**: Claude Desktop'ı tamamen kapatıp yeniden açın; Yönlendirme modunda CC Switch'i de çalışır durumda tutun.
- **Birlikte yaşama modundaki araçlar** (OpenCode, OpenClaw, Hermes, Pi ve [Araç Bazında Desteklenen Özellikler](#araç-bazında-desteklenen-özellikler) tablosunda "Birlikte" olarak işaretlenen diğer araçlar): "Ekle"ye (Pi ve Oh My Pi için "Etkinleştir") tıklamak sağlayıcıyı diğerlerinin yanında aracın kendi yapılandırmasına yazar; ardından istediğiniz modeli aracın içinden seçersiniz. Kimi Code ayrıca bir sağlayıcının modelini seçmek için "Geçiş yap" düğmesi sunar; birincil veya ikincil model olarak hâlâ başvurulan modeller kaldırılamaz. Yapılandırma ve hesap ayrıntıları için [Kimi Code entegrasyon kılavuzuna](docs/kimi-code-integration-zh.md) (Çince) bakın.

</details>

<details>
<summary><strong>Birleştirme modunda birleştirilmiş modeller neden Codex'in /model listesinde görünmüyor?</strong></summary>

Codex model listesini yalnızca başlangıçta okur. Birleştirme moduna girdikten veya çıktıktan, birleştirilmiş bir sağlayıcı ekleyip kaldırdıktan ya da bir sağlayıcının birleştirilmiş modellerini değiştirdikten sonra yeni listeyi görmek için Codex'i tamamen yeniden başlatın:

- **Codex CLI**: Terminali kapatıp `codex`'i yeniden çalıştırmak yetmez. Her terminaldeki her `codex` tek bir arka plan programını (daemon) paylaşır ve yeni listeyi alması için yeniden başlatılması gerekir. CC Switch, Codex'in hâlâ eski listeyi kullandığını algıladığında Codex sayfasının üstünde bir bildirim gösterir; bildirimdeki "Codex arka plan programını yeniden başlatın"a tıklayın. Yeniden başlatma, arka plan programında çalışan görevleri keser.
- **Codex masaüstü uygulaması**: Tamamen kapatıp yeniden açın (macOS'ta ⌘Q'ya basın; pencereyi kapatmak yetmez).
- **Editör uzantıları**: Editör penceresini yeniden açın.

Claude Code etkilenmez: birleştirilmiş modellerdeki değişiklikler hemen geçerli olur.

</details>

<details>
<summary><strong>Sağlayıcı değiştirmek eklentilerimi, hook'larımı veya diğer ayarlarımı değiştirir mi?</strong></summary>

Hayır. Claude Code, Codex, Gemini CLI, Grok Build veya Antigravity için sağlayıcı değiştirdiğinizde CC Switch yapılandırma dosyasında yalnızca **anahtar alanları** değiştirir: uç nokta, anahtar, model adı ve API protokolü (ayrıca Codex için akıl yürütme düzeyi ve Gemini CLI için kimlik doğrulama yöntemi) ile sağlayıcıya ait birkaç uyumluluk seçeneği (ör. Claude Code'un bağlam penceresi). Eklentiler, hook'lar, izinler, MCP, kendi eklediğiniz ortam değişkenleri, yorumlar ve biçimlendirme olduğu gibi kalır ve her sağlayıcı için geçerlidir.

Bu ortak ayarları aracın kendisinde veya yapılandırma dosyasını elle düzenleyerek değiştirebilirsiniz. CC Switch'te de herhangi bir sağlayıcıyı düzenleyebilirsiniz: düzenleyici "bu sağlayıcıya geçtikten sonra yapılandırma dosyasının nasıl görüneceğini" gösterir. Kaydettiğinizde anahtar alanlar o sağlayıcıda saklanır, diğer tüm değişiklikler ise yapılandırma dosyasına yazılır ve her sağlayıcı için geçerli olur.

Dolayısıyla eski "Ortak Yapılandırma Parçacığı" artık gerekmez ve düğmeleri kaldırılmıştır. Yükseltmeden önce parçacığınızda bulunan ayarlar geçiş yaptığınızda yapılandırma dosyasına zaten yazılmıştı, bu yüzden kalırlar. CC Switch ayrıca her yapılandırma dosyasını ilk kez yeniden yazmadan önce özgün hâlini `~/.cc-switch/backups/live-first-write/` dizinine yedekler.

</details>

<details>
<summary><strong>Modeli aracın içinden değiştirdim — başka bir sağlayıcıya geçip geri döndüğümde neden eski hâline dönüyor?</strong></summary>

Model bir anahtar alandır ve sağlayıcıya aittir. Aracın içinden seçtiğiniz bir model (ör. Claude Code'da `/model` ile) bir sonraki geçişe kadar geçerli kalır; geçiş yaptığınızda yapılandırma dosyasındaki model, hedef sağlayıcıda kayıtlı olanla değiştirilir ve CC Switch seçtiğiniz modeli önceki sağlayıcıya geri kaydetmez. Bir modeli uzun vadede kullanmaya devam etmek için o sağlayıcıyı CC Switch'te düzenleyin.

Eski sürümler, başka bir sağlayıcıya geçerken tüm yapılandırma dosyasını sağlayıcıya geri kaydederdi. Bu artık olmuyor: eklentileri ve diğer ortak ayarları tek bir sağlayıcıya donduruyor, başka birine geçtiğinizde kayboluyorlardı.

</details>

<details>
<summary><strong>Kullanımdaki sağlayıcıyı neden silemiyorum?</strong></summary>

CC Switch "asgari müdahale" tasarım ilkesini izler — uygulamayı kaldırsanız bile araçlarınız normal çalışmaya devam eder.

Bu nedenle aynı anda tek bir etkin sağlayıcı kullanan araçlarda (Claude Code, Claude Desktop, Codex, Gemini CLI, Grok Build, Antigravity) sistem her zaman kullanımda bir yapılandırma tutar, çünkü tüm yapılandırmaları silmek ilgili aracı kullanılamaz hâle getirir; silmek için önce başka bir sağlayıcıya geçin. Aynı şekilde Birleştirme modundaki varsayılan sağlayıcı da kaldırılamaz; önce başka bir sağlayıcıyı varsayılan yapın. Birlikte yaşama modundaki araçlar (OpenCode, OpenClaw, Hermes, Pi, MiniMax Code ve bu moddaki diğer araçlar) bu kısıtlamaya tabi değildir — herhangi bir sağlayıcıyı doğrudan silebilirsiniz. Bir aracı nadiren kullanıyorsanız "Uygulamalar" sayfasında kenar çubuğundan gizleyebilirsiniz. Resmi girişe geri dönmek için sonraki soruya bakın.

</details>

<details>
<summary><strong>Resmi girişe nasıl geri dönerim?</strong></summary>

CC Switch'te Claude Code, Claude Desktop, Codex, Gemini CLI ve Grok Build sağlayıcı listelerinin her biri yerleşik bir resmi sağlayıcı içerir (**Claude Official**, **Claude Desktop Official**, **OpenAI Official**, **Google Official**, **Grok Official**); sildiyseniz hazır ayarlardan yeniden ekleyin. Resmi sağlayıcıya geçtikten sonra aracın kendi giriş akışını izleyin (ör. Claude Code'da `/login`, Codex için `codex login`); ardından resmi sağlayıcı ile üçüncü taraf sağlayıcılar arasında serbestçe geçiş yapabilirsiniz.

Codex için ayrıca CC Switch içinde "Sign in with ChatGPT" ile birden fazla ChatGPT hesabında oturum açabilir ve her **OpenAI Official** kartı için bir "Kullanılacak hesap" seçebilirsiniz; böylece birden fazla Plus, Pro veya Team hesabı arasında geçiş tek tık sürer; "Codex girişini takip edin" olarak ayarlanan kartlar Codex CLI'nin kendi girişini kullanmaya devam eder.

Not: resmi abonelikler aracın kendi girişini kullanır ve yerel yönlendirmeden geçmez. Resmi sağlayıcılar Yönlendirme modunda seçilemez (Codex'in OpenAI Official kartları istisnadır); önce Doğrudan moda geri dönün.

</details>

<details>
<summary><strong>Yönlendirmeyi başlattıktan sonra yapılandırma dosyam neden 127.0.0.1'i gösteriyor?</strong></summary>

Yönlendirme modunda aracın istekleri önce CC Switch'in yerel yönlendirmesine (varsayılan olarak `http://127.0.0.1:15721`) gider, ardından CC Switch bunları seçtiğiniz sağlayıcıya iletir. Aracın yapılandırma dosyasında yalnızca yerel adres ve `PROXY_MANAGED` yer tutucu anahtarının bulunmasının nedeni budur; Claude Code için model adı da `claude-sonnet-5` gibi sabit bir takma ad olarak yazılır (`/model` menüsü yine gerçek model adını gösterir). Gerçek sağlayıcı adresi, anahtarı ve modeli CC Switch'te saklanır. Birleştirme modu da aynı şekilde çalışır.

Kenar çubuğundaki "Kullanım" altındaki istek günlüklerinde her istek için "istenen model → gerçek model" bilgisini görebilirsiniz.

Yönlendirme modunda geçiş yapmak, yönlendirmenin kullandığı sağlayıcıyı değiştirir; Yönlendirme'ye girmeden önce kullandığınız sağlayıcı aynı kalır ve kartında "Doğrudan" etiketiyle işaretlenir. "Doğrudan bağlantıya dön"e tıkladığınızda yapılandırma dosyası bu doğrudan sağlayıcının yapılandırmasına geri yazılır. CC Switch'ten çıkmak da önce doğrudan sağlayıcıyı geri yazar ve bir sonraki CC Switch açılışında yeniden bağlanır. Claude Desktop istisnadır: yapılandırmasını yalnızca açılışta okuduğu için CC Switch kapanırken onun yönlendirme yapılandırmasını yerinde bırakır.

</details>

<details>
<summary><strong>Claude Code'da OpenAI uyumlu API'leri, Gemini'yi veya yerel modelleri kullanabilir miyim?</strong></summary>

Evet, ancak Yönlendirme'yi kullanmanız gerekir. Sağlayıcıyı düzenlerken "Gelişmiş Seçenekler" altındaki "Yukarı Akış Formatı"nı sağlayıcının API'sine uyacak şekilde ayarlayın: yalnızca Chat Completions uç noktası sunan hizmetler için (birçok yerel model sunucusunda olduğu gibi) "OpenAI Sohbet Tamamlamaları"nı, Responses uç noktası sunan hizmetler için "OpenAI Yanıtları API"yi, Gemini için "Gemini yerel generateContent"i seçin. Ardından Claude Code sayfasının "Yönlendirme" sekmesinde "Yönlendirmeyi başlat"a tıklayın. Yanlış biçimi seçmek veya yönlendirmeyi başlatmamak genellikle 404 veya 405 hatasıyla sonuçlanır.

Tersine, Codex veya Grok Build'de "Yukarı Akış Formatı" olarak "Chat Completions", "Anthropic Mesajlar" veya "Gemini Native" seçmek bu biçimlerdeki sağlayıcıları kullanmanızı sağlar; bu da Yönlendirme gerektirir. Ayrıntılar için [Claude Code'da GPT Kullanımı](docs/guides/claude-codex-routing-guide-en.md) ve [Codex'te Claude Kullanımı](docs/guides/codex-claude-routing-guide-en.md) kılavuzlarına bakın.

</details>

<details>
<summary><strong>"Bağlantı kontrolü" geçti, peki istekler neden hâlâ başarısız oluyor?</strong></summary>

Sağlayıcı kartındaki "Bağlantı kontrolü" yalnızca sağlayıcı adresine ulaşılıp ulaşılamadığını denetler; gerçek bir model isteği göndermez, bu yüzden API anahtarının ve model adının doğru olup olmadığını doğrulayamaz. İstekler başarısız olduğunda anahtarı, model adını ve yukarı akış biçimini kontrol edin; Yönlendirme'den geçen istekler için kesin hatayı kenar çubuğundaki "Kullanım" altındaki istek günlüklerinde de görebilirsiniz.

</details>

<details>
<summary><strong>Verilerim nerede saklanıyor?</strong></summary>

Varsayılan olarak her şey ana dizininizdeki `.cc-switch` klasöründe saklanır (Windows'ta `C:\Users\<user>\.cc-switch`):

- **Veritabanı**: `cc-switch.db` (SQLite — sağlayıcılar, MCP, istemler, Skills, projeler, kullanım kayıtları vb.)
- **Yerel ayarlar**: `settings.json` (her aracın yapılandırma dizini, yedekleme ilkesi ve bulut eşitleme bağlantı ayrıntıları gibi cihaz düzeyi ayarlar)
- **Yedekler**: `backups/` (varsayılan olarak her 24 saatte bir otomatik yedeklenir, en son 10 yedek tutulur; "Ayarlar → Veri → Yedekleme ve Geri Yükleme"den ayarlanabilir; altındaki "Diğer Yedeklemeler" diğer tüm yedeklerin konumunu ve boyutunu listeler, bunları kategoriye göre temizleyebilirsiniz)
- **Skills**: `skills/` (Ayarlar'da `~/.agents/skills` olarak değiştirilebilir), varsayılan olarak sembolik bağlarla her araca eşitlenir, başarısız olursa kopyalamaya geri döner
- **Skill Yedekleri**: `skill-backups/` (bir skill kaldırılmadan veya güncellenmeden önce otomatik oluşturulur, en son 20 yedek tutulur)
- **OAuth ve hesap giriş kimlik bilgileri**: `copilot_auth.json`, `codex_oauth_auth.json`, `xai_oauth_auth.json`, `claude_accounts.json`, `agy_accounts.json`, `kimi_accounts.json`, `qoder_accounts.json`, `codebuddy_accounts.json`, `workbuddy_accounts.json` ve `claude-accounts/`
- **Oturum arama dizini**: `session-index.db` (Oturum Yöneticisi için yerel tam metin arama dizini)
- **Günlükler**: `logs/cc-switch.log` ve `crash.log` — sorun bildirirken lütfen ekleyin
- **Cihaz durumu**: `live-state.json` (her aracın şu anda Doğrudan, Yönlendirme veya Birleştirme modunda olup olmadığı ve en son nelerin yazıldığı), `codex-login-stash.json` (üçüncü taraf bir sağlayıcıya geçtiğinizde kenara alınan resmi Codex girişi; resmi bir sağlayıcıya geri döndüğünüzde geri yüklenir)
- **Özgün yapılandırma dosyaları**: `backups/live-first-write/` (CC Switch'in ilk kez yeniden yazmasından önceki hâliyle her aracın yapılandırma dosyası)

"Ayarlar → Veri → Konum"da "CC Switch Yapılandırma Dizini"ni değiştirdikten sonra, `settings.json`, cihaz durumu ve özgün yapılandırma dosyaları dışındaki yukarıdaki tüm dosyalar yeni dizinde saklanır. CC Switch mevcut dosyaları otomatik taşımaz, bu yüzden önce elle kopyalayın. `settings.json`, cihaz durumu ve özgün yapılandırma dosyaları yalnızca bu bilgisayara aittir: her zaman varsayılan dizinde kalır ve bulut eşitlemeye dahil edilmez.

</details>

<details>
<summary><strong>Windows'ta WSL içindeki araçları nasıl yönetirim?</strong></summary>

CC Switch WSL'yi otomatik algılamaz. "Ayarlar → Uygulama yapılandırması"nda ilgili aracın yapılandırma dizinini WSL içindeki bir yola değiştirin, ör. `\\wsl.localhost\Ubuntu\home\<user>\.claude`; kaydettikten sonra CC Switch yapılandırmayı WSL içinde okur ve yazar (her aracın yapılandırma dizini burada değiştirilebilir). Bu ayarlandıktan sonra kenar çubuğundaki "Uygulamalar" sayfası da o aracı ilgili WSL dağıtımında algılar ve yükseltir.

Not: Yönlendirme ve Birleştirme, adres olarak `127.0.0.1`'i yapılandırmaya yazar. WSL2'nin varsayılan NAT ağ modunda WSL içindeki `127.0.0.1` Windows'taki yerel yönlendirmeye ulaşamaz; bunun yerine WSL'yi yansıtmalı (mirrored) ağ moduna geçirin.

</details>

<details>
<summary><strong>Komut satırı veya başsız (headless) bir sürüm var mı?</strong></summary>

CC Switch'in kendisi yalnızca grafik arayüz gerektiren bir masaüstü uygulaması olarak sunulur (sistem gereksinimleri için [Kurulum](#kurulum) bölümüne bakın). Sunucular, SSH oturumları veya masaüstü ortamı olmayan makineler için topluluk tarafından sürdürülen **[CC Switch CLI](https://github.com/SaladDay/cc-switch-cli)**'yi öneririz: hem etkileşimli bir terminal arayüzü (TUI) hem de komut satırı modu sunar, Claude Code, Codex, Gemini CLI, OpenCode, OpenClaw, Hermes ve Pi'yi destekler ve Homebrew (`brew install cc-switch-cli`) veya bir kurulum betiği ile kurulabilir.

CC Switch CLI varsayılan olarak `~/.cc-switch` veri dizinini masaüstü uygulamasıyla paylaşır ve masaüstü uygulamasının WebDAV eşitlemesiyle uyumludur. İki proje ayrı yayımlanır ve CLI'nin desteklediği veritabanı sürümü zaman zaman masaüstü uygulamasının gerisinde kalır; "database version is too new" mesajı görürseniz CLI'yi yükseltin veya yetişmesini bekleyin.

</details>

<details>
<summary><strong>Linux (Wayland + NVIDIA): tıklamalar çalışmıyor ve pencere yeniden boyutlandırılınca ekran kararıyor</strong></summary>

AppImage, geçmişteki yerel Wayland çökmesini önlemek için `GDK_BACKEND=x11` (XWayland) değerini zorlar. Daha yeni Wayland + NVIDIA kurulumlarında bu, web içeriği alanının tıklanamaz kalmasına (başlık çubuğu düğmeleri çalışmaya devam eder) ve yeniden boyutlandırmada ekranın kararmasına yol açabilir. Yerel Wayland'e geri dönmek için isteğe bağlı kaçış yolunu kullanarak başlatın:

```bash
CC_SWITCH_GDK_BACKEND=wayland ./CC-Switch-*.AppImage
```

Bir masaüstü simgesinden başlatıyorsanız bunu `.desktop` dosyasındaki `Exec=` satırına ekleyin (ör. `env CC_SWITCH_GDK_BACKEND=wayland /path/to/AppImage`) veya oturum ortamınızda ayarlayın. Değişken geneldir: tıklamaların çalışmadığı döşemeli Wayland birleştiricilerinde (sway/Hyprland) bunun yerine `CC_SWITCH_GDK_BACKEND=x11` deneyin. Ayarlamadan bırakmak varsayılan davranışı korur.

</details>

<details>
<summary><strong>Linux: WebView'i yazılım işlemeye geçirme</strong></summary>

WebKitGTK 2.54.4 veya daha yeni sürümlerde erişilebilir GPU işleme aygıtı varsa CC Switch WebView hızlandırmasını açar ve kareleri paylaşılan bellekle aktarır. Boş pencere, çizim bozuklukları ya da pencere yeniden boyutlandırılırken çökme görürseniz CC Switch'ten çıkıp `CC_SWITCH_DISABLE_GPU=1` ile yeniden başlatın.

```bash
CC_SWITCH_DISABLE_GPU=1 ./CC-Switch-*.AppImage
```

</details>

Daha fazla soru için Kullanım Kılavuzu'ndaki [SSS](docs/user-manual/en/5-faq/5.2-questions.md) bölümüne bakın.

## Katkıda Bulunma

Sorunlar ve öneriler memnuniyetle karşılanır! Yeni bir özellik geliştirmeden önce lütfen yaklaşımı tartışmak için önce bir issue açın; projeye uygun olmayan özellik PR'ları kapatılabilir.

Geliştirme ortamı, göndermeden önceki denetimler ve mimari notlar için [CONTRIBUTING.md](CONTRIBUTING.md) dosyasına bakın; kullanım soruları için önce [SUPPORT.md](SUPPORT.md) dosyasına göz atın; güvenlik açıklarını [SECURITY.md](SECURITY.md) dosyasında açıklandığı gibi özel olarak bildirin.

**Teknoloji yığını**: Tauri 2 · Rust · React 18 · TypeScript · SQLite

## Yıldız Geçmişi

[![Star History Chart](https://api.star-history.com/svg?repos=farion1231/cc-switch&type=Date)](https://www.star-history.com/#farion1231/cc-switch&Date)

## Lisans

MIT © Jason Young
