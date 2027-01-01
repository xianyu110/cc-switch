<div align="center">

# CC Switch

### Claude Code、Claude Desktop、Codex、Gemini CLI、Grok Build、OpenCode、OpenClaw、Hermes Agent、Pi、MiniMax Code、Kimi Code、DeepSeek Harness、Antigravity、Oh My Pi、GitHub Copilot CLI、WorkBuddy、WorkBuddy Code、ZCode、Qoder CLI、Step Code のオールインワン管理ツール

**ワンクリックで API プロバイダを切り替え、MCP・Skills・プロンプトを一元管理。JSON / TOML / YAML の設定ファイルを手作業で編集する必要はもうありません。**

[![Version](https://img.shields.io/github/v/release/farion1231/cc-switch?color=blue&label=version)](https://github.com/farion1231/cc-switch/releases)
[![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-lightgrey.svg)](https://github.com/farion1231/cc-switch/releases)
[![Built with Tauri](https://img.shields.io/badge/built%20with-Tauri%202-orange.svg)](https://tauri.app/)
[![Downloads](https://img.shields.io/github/downloads/farion1231/cc-switch/total)](https://github.com/farion1231/cc-switch/releases/latest)

<a href="https://trendshift.io/repositories/15372" target="_blank"><img src="https://trendshift.io/api/badge/repositories/15372" alt="farion1231%2Fcc-switch | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
<a href="https://www.star-history.com/#farion1231/cc-switch&Date"><picture><source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/badge?repo=farion1231/cc-switch&theme=dark" /><img alt="Star History Rank" src="https://api.star-history.com/badge?repo=farion1231/cc-switch" width="196" height="55" /></picture></a>

<a href="https://trendshift.io/repositories/15372?utm_source=trendshift-badge&amp;utm_medium=badge&amp;utm_campaign=badge-trendshift-15372" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/trendshift/repositories/15372/daily?language=Rust" alt="farion1231%2Fcc-switch | Trendshift" width="250" height="55"/></a>
<a href="https://trendshift.io/repositories/15372?utm_source=trendshift-badge&amp;utm_medium=badge&amp;utm_campaign=badge-trendshift-15372" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/trendshift/repositories/15372/weekly?language=Rust" alt="farion1231%2Fcc-switch | Trendshift" width="250" height="55"/></a>
<a href="https://trendshift.io/repositories/15372?utm_source=trendshift-badge&amp;utm_medium=badge&amp;utm_campaign=badge-trendshift-15372" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/trendshift/repositories/15372/monthly?language=Rust" alt="farion1231%2Fcc-switch | Trendshift" width="250" height="55"/></a>


[English](README.md) | [简体中文](README_ZH.md) | [繁體中文](README_ZH-TW.md) | 日本語 | [한국어](README_KO.md) | [Türkçe](README_TR.md) | [Русский](README_RU.md) | [Deutsch](README_DE.md) | [Português-BR](README_BR.md) | [Changelog](CHANGELOG.md)

**[ダウンロード](#ダウンロード--インストール) · [クイックスタート](#クイックスタート) · [特長](#特長) · [よくある質問](#よくある質問) · [ユーザーマニュアル](docs/user-manual/ja/README.md)**

</div>



## MomoAI

この配布では MomoAI 互換ゲートウェイプリセットを残しています：[momoai.asia](https://momoai.asia/)

## CC Switch を選ぶ理由

Claude Code、Codex、Gemini CLI などの AI コーディングツールは、それぞれ設定形式が異なります。API プロバイダを変えるたびに JSON、TOML、YAML、`.env` ファイルを手作業で編集しなければならず、MCP、Skills、プロンプトもツールごとに個別に管理する必要があります。

**CC Switch** は、こうした作業を 1 つのデスクトップアプリに集約します。プリセットを選んでキーを入力すれば、ワンクリックで切り替えられます。切り替え時に置き換えるのはアドレス、キー、モデルといった接続情報だけで、自分で追加したプラグイン、フック、MCP、コメントはそのまま残ります。

- **1 つのアプリで 20 のツール** — Claude Code、Claude Desktop、Codex、Gemini CLI、Grok Build、OpenCode、OpenClaw、Hermes、Pi、MiniMax Code、Kimi Code、DeepSeek Harness、Antigravity、Oh My Pi、GitHub Copilot CLI、WorkBuddy、WorkBuddy Code、ZCode、Qoder CLI、Step Code
- **手動編集は不要** — AWS Bedrock、NVIDIA NIM、コミュニティリレーなど 90 以上のプロバイダプリセットを内蔵
- **直接接続・ルーティング・集約を用途に応じて選択** — 直接接続はツールがプロバイダへ直接つなぎます。ルーティングはローカルで転送し、API 形式の変換と自動フェイルオーバーにより、Claude Code で GPT を、Codex で Claude を使えるようにします。集約は複数のプロバイダのモデルを Claude Code、Claude Desktop、Codex、Antigravity の 1 つのモデル一覧にまとめ、選んだモデルに応じてそのプロバイダへリクエストを送ります
- **MCP・Skills・プロンプトを一元管理** — MCP と Skills は一度追加すれば、ツールごとにチェックを入れて同期。プロンプトはツールごとに個別に管理
- **読みやすいセッション** — 各ツールのセッション記録を読みやすいページに整理。各ターンで何をしたか、どのファイルを変更したか、どのステップで失敗したかがひと目でわかります
- **使用量とクォータをひと目で確認** — ローカルルーティングを使わなくてもトークン使用量と費用を集計。サブスクリプションのクォータ残量とアカウント残高をプロバイダカードとトレイに直接表示
- **クロスプラットフォーム** — Tauri 2 で構築された Windows、macOS、Linux 対応のネイティブデスクトップアプリ

## スクリーンショット

<table>
<tr>
<td align="center" width="50%"><img src="assets/release-notes/v4.0.0/main-en.png" alt="メイン画面：サイドバー、直接接続 / ルーティング / 集約タブとプロバイダカード" width="400"><br>メイン画面</td>
<td align="center" width="50%"><img src="assets/release-notes/v4.0.0/apps-en.png" alt="アプリページ：各 AI コーディングツールのバージョン、インストール、アップグレードを一元管理" width="400"><br>アプリページ</td>
</tr>
<tr>
<td align="center"><img src="assets/release-notes/v4.0.0/agg-en.png" alt="集約モード：既定のプロバイダ 1 社に加え、複数のプロバイダを追加" width="400"><br>集約モード</td>
<td align="center"><img src="assets/release-notes/v4.0.0/agg-codex-en.png" alt="Codex のモデル選択画面に複数のプロバイダのモデルが並ぶ" width="400"><br>Codex の集約モデル一覧</td>
</tr>
<tr>
<td align="center"><img src="assets/release-notes/v4.0.0/session-en.png" alt="セッション閲覧ページ：実行過程の要約、ツール呼び出しの詳細、会話の目次" width="400"><br>セッション閲覧ページ</td>
<td align="center"><img src="assets/release-notes/v4.0.0/usage-en.png" alt="使用量：ヒートマップとリクエストログ" width="400"><br>使用量</td>
</tr>
</table>

## ダウンロード & インストール

### システム要件

- **Windows**: Windows 10 以上
- **macOS**: macOS 12 (Monterey) 以上
- **Linux**: x86_64 または ARM64、glibc 2.35 以上と WebKitGTK 4.1 が必要（例：Ubuntu 22.04+、Debian 12+、最近の Fedora）。RHEL / Rocky / Alma 8–9 は現在未対応

### Windows ユーザー

[Releases](../../releases) ページから最新版の `CC-Switch-v{version}-Windows.msi` インストーラー、またはポータブル版 `CC-Switch-v{version}-Windows-Portable.zip` をダウンロード。ARM 版 Windows では `CC-Switch-v{version}-Windows-arm64.msi` または `CC-Switch-v{version}-Windows-arm64-Portable.zip` をダウンロードしてください。

### macOS ユーザー

**方法 1: Homebrew でインストール（推奨）**

```bash
brew install --cask cc-switch
```

アップデート:

```bash
brew upgrade --cask cc-switch
```

**方法 2: 手動ダウンロード**

[Releases](../../releases) から `CC-Switch-v{version}-macOS.dmg`（推奨）または `.zip` をダウンロード。Apple Silicon と Intel Mac の両方でネイティブに動作する Universal ビルドです。

> **注意**: CC Switch の macOS 版は Apple によるコード署名と公証が完了しているため、そのままインストールして開けます。

### Arch Linux ユーザー

**paru でインストール（推奨）**

```bash
paru -S cc-switch-bin
```

### Linux ユーザー

[Releases](../../releases) から最新版の Linux ビルドをダウンロード：

- `CC-Switch-v{version}-Linux-x86_64.deb` / `-Linux-arm64.deb`（Debian/Ubuntu）
- `CC-Switch-v{version}-Linux-x86_64.rpm` / `-Linux-arm64.rpm`（WebKitGTK 4.1 を提供する Fedora などの RPM 系ディストリビューション）
- `CC-Switch-v{version}-Linux-x86_64.AppImage` / `-Linux-arm64.AppImage`（上記のシステム要件を満たすディストリビューション）

> **Flatpak**：公式リリースには含まれていません。`.deb` から自分でビルドできます — 手順は [`flatpak/README.md`](flatpak/README.md) を参照してください。

## クイックスタート

### 基本的な使い方

1. **プロバイダ追加**: サイドバーで管理するツールを選び、ページ右上の「+」（プロバイダーを追加）をクリック → プリセットを選ぶかカスタム設定を作成
2. **プロバイダ切り替え**:
   - メイン UI: プロバイダを選択 → 「有効化」をクリック（共存型のツールではボタンが「追加 / 削除」、Pi と Oh My Pi では「有効にする / 削除」になり、複数のプロバイダを同時に追加できます。どのツールが共存型かは下の機能表をご覧ください）
   - システムトレイ: ツールごとに 1 行（切り替え型のツールは「名前 · モード · プロバイダ · クォータ」、共存型のツールは追加済みの件数を表示）。サブメニューでプロバイダ名をクリックすると、切り替え型のツールはそのプロバイダに切り替わり、共存型のツールはそのプロバイダが追加されます（削除はメイン画面で行います）
3. **反映**: Claude Code は再起動不要。Codex、Gemini CLI、Grok Build はターミナルまたは CLI ツールを再起動、Antigravity は新しく起動した `agy` にすぐ反映され、デスクトップ版は再起動が必要、Claude Desktop はアプリ自体を再起動（詳しくはよくある質問を参照）
4. **公式ログインに戻す**: リストに含まれている公式プロバイダ（例：「Claude Official」）に切り替え、ツールを再起動してログイン/OAuth フローを実行
5. **ルーティングと集約（任意）**: Claude Code、Claude Desktop、Codex、Gemini CLI、Grok Build、Antigravity のページ上部には「直接接続 / ルーティング」タブがあり、そのうち Claude Code、Claude Desktop、Codex、Antigravity には「集約」タブもあります。タブを押しても表示内容が切り替わるだけで、設定は変わりません。実際に切り替えるにはページ上の「ルーティングを開始」または「集約に切り替え」を、直接接続に戻すには「直接接続に戻す」をクリックします。Claude Code で OpenAI 形式や Gemini 形式のプロバイダを使う場合や、Codex で Claude を使う場合はルーティングを、複数のプロバイダのモデルを 1 つのモデル一覧で使い分けたい場合は集約を使います
6. **ツール管理**: サイドバーの「アプリ」ページに、各 AI コーディングツールのバージョン、インストール場所、インストール元がまとめて表示されます。インストール、アップグレード、一括アップグレードができ、サイドバーに表示するツールも選べます

### MCP、プロンプト、Skills、プロジェクト & セッション

- **MCP**: サイドバーの「MCP」をクリック → テンプレートまたはカスタム設定でサーバーを追加（または「既存をインポート」）→ ツールごとの同期をトグルで切り替え
- **プロンプト**: サイドバーの「プロンプト」をクリック → Markdown エディタでプロンプトを作成 → 有効化すると、そのツールのプロンプトファイルに書き込み
- **Skills**: サイドバーの「Skills」をクリック → 「スキルを発見」 → skills.sh を検索、または GitHub リポジトリを閲覧 → 対応ツールへワンクリックでインストール
- **プロジェクト**: まず「設定 → 一般」で「プロジェクト切り替えを表示」をオンにします。そのうえで Claude Code、Claude Desktop、Codex のページで、上部のプロジェクトスイッチャーを開く → 「新規プロジェクト」で現在の設定を保存。以降はスイッチャーから選ぶだけで設定一式を切り替え
- **セッション**: サイドバーの「セッション」をクリック → 会話履歴を閲覧・検索し、閲覧ページを開いたり、各ツールのセッションを再開したり
- **アカウント**: サイドバーの「アカウント」をクリックし、Claude、GitHub Copilot、ChatGPT、xAI（Grok）、Kimi Code、DeepSeek Harness、Antigravity、WorkBuddy、WorkBuddy Code、Qoder のアカウントログインを管理し、サブスクリプションをプロバイダとして使えます。Kimi Code は複数の公式アカウントを保存でき、それぞれ独立した認証情報とネイティブプロバイダを使用します。最初のログインには Kimi 標準の認証情報スロットを使用します。追加、再ログイン、ログアウトはここで管理します。ネイティブ設定に存在する Kimi 公式 OAuth ノードはプロバイダ画面で保護されます。ネイティブノードが削除された後は、保存済みプロファイルを削除できます。

> **補足**: 初回起動時、CC Switch は Claude Code、Codex、Gemini CLI、Grok Build、Antigravity の既存設定を `default` という名前のプロバイダとして自動でインポートし、これらのツールと Claude Desktop に公式プロバイダを追加します。既存の設定が失われることはありません。

各機能の詳しい使い方については、**[ユーザーマニュアル](docs/user-manual/ja/README.md)** をご覧ください。プロバイダ管理、MCP/プロンプト/Skills、ローカルルーティングとフェイルオーバーなど、すべての機能を網羅しています。

## 特長

[完全な更新履歴](CHANGELOG.md) | [v4.0 リリースノート](docs/release-notes/v4.0.4-ja.md)

### ツール別の対応機能

| ツール | プロバイダ | ローカルルーティング | 集約 | トレイ | MCP | Skills | プロンプト | セッション | 使用量統計 |
| --- | --- | :---: | :---: | :---: | :---: | :---: | --- | :---: | :---: |
| Claude Code | 切り替え | ✓ | ✓ | 切り替え | ✓ | ✓ | CLAUDE.md | ✓ | ✓ |
| Claude Desktop | 切り替え | ✓ | ✓ | 切り替え | – | – | – | – | ルーティング時 |
| Codex | 切り替え | ✓ | ✓ | 切り替え | ✓ | ✓ | AGENTS.md | ✓ | ✓ |
| Gemini CLI | 切り替え | ✓ | – | 切り替え | ✓ | ✓ | GEMINI.md | ✓ | ✓ |
| Grok Build | 切り替え | ✓ | – | 切り替え | ✓ | ✓ | AGENTS.md | ✓ | ✓ |
| OpenCode | 共存 | – | – | 追加 | ✓ | ✓ | AGENTS.md | ✓ | ✓ |
| OpenClaw | 共存 | – | – | 追加 | – | – | ワークスペースエディタ | ✓ | – |
| Hermes | 共存 | – | – | 追加 | ✓ | ✓ | SOUL.md、メモリ | ✓ | – |
| Pi | 共存 | – | – | 追加 | ✓ | ✓ | AGENTS.md、SYSTEM.md、プロンプトテンプレート | ✓ | ✓ |
| MiniMax Code | 共存 | – | – | 追加 | ✓ | ✓ | AGENTS.md | ✓ | ✓ |
| Kimi Code | 共存 | – | – | 追加 | ✓ | ✓ | AGENTS.md | ✓ | ✓ |
| DeepSeek Harness | 共存 | – | – | 追加 | ✓ | ✓ | AGENTS.md | ✓ | ✓ |
| Antigravity | 切り替え | ✓ | ✓ | 切り替え | ✓ | ✓ | AGENTS.md | ✓ | ✓ |
| Oh My Pi | 共存 | – | – | 追加 | ✓ | ✓ | AGENTS.md | ✓ | ✓ |
| GitHub Copilot CLI | 共存 / ターミナルを開く | – | – | 追加 | ✓ | ✓ | copilot-instructions.md | ✓ | ✓ |
| WorkBuddy | 共存 | – | – | 追加 | ✓ | ✓ | MEMORY.md | ✓ | ✓ |
| WorkBuddy Code | 共存 | – | – | 追加 | ✓ | ✓ | CODEBUDDY.md | ✓ | ✓ |
| ZCode | 共存 | – | – | 追加 | ✓ | ✓ | AGENTS.md | ✓ | ✓ |
| Qoder CLI | 共存 | – | – | 追加 | ✓ | ✓ | AGENTS.md | ✓ | ✓ |
| Step Code | 共存 | – | – | 追加 | ✓ | ✓ | AGENTS.md | ✓ | ✓ |

- **切り替え**：同時に有効にできるプロバイダは 1 つだけです。**共存**：複数のプロバイダを同時にツール自身の設定に書き込み、ツール内で選んで使用します。GitHub Copilot CLI の自前モデルカード（BYOK）は共存型で、公式ログインカードはターミナルを開くことしかできません。このカードはツールの設定に書き込まず、カードから開いたターミナルがこのカードの設定でツールを起動します。
- **ローカルルーティング**：CC Switch がローカルでリクエストを転送し、API 形式を変換します。詳しくは下記の[ローカルルーティング & フェイルオーバー](#ローカルルーティング--フェイルオーバー)をご覧ください。Claude Desktop にも直接接続 / ルーティングの 2 つのモードがあり、同じローカルルーティングを経由しますが、フェイルオーバーは行いません。「モデルマッピング」のプロバイダ（Claude 以外のモデル）はルーティングモードでのみ使えます。
- **集約**：複数のプロバイダのモデルを 1 つのモデル一覧にまとめ、選んだモデルに応じてリクエストを振り分けます。詳しくは下記の[集約モード](#集約モード)をご覧ください。
- **トレイ**：切り替え型のツールはトレイからプロバイダを切り替え、共存型のツールはトレイからプロバイダを追加します（削除はメイン画面で行います）。
- **セッション**：会話履歴を閲覧・検索し、閲覧ページを開いたり、再開コマンドをコピーして会話を続けたりできます（OpenClaw、Hermes、DeepSeek Harness、WorkBuddy、ZCode のセッションは現在、再開に対応していません）。Hermes は直近 500 件のセッションのみ表示します。
- **使用量統計**：ローカルルーティングを使わない場合は、各ツールのローカルセッション記録から集計します。ローカルルーティングを経由したリクエストも集計に含まれます。
- Claude Desktop のページで開いた MCP、Skills、プロンプト、セッションの各パネルは、Claude Code に適用されます。

### プロバイダ管理

- **90 以上のプロバイダプリセット** — プリセットを選んでキーを入力するだけで追加。カスタム設定の作成も可能。追加パネルでは中国語名やドメインでも検索でき、同じプロバイダのプランや地域の違いは 1 行にまとめて表示
- **主要フィールドだけを変更** — 切り替え時に置き換えるのはリクエスト先アドレス、キー、モデルなどの接続情報だけ。プラグイン、フック、MCP、自分で追加した設定やコメントはそのまま残ります。エディタの下部には切り替え後の設定ファイルの内容が表示され、CC Switch が設定ファイルを初めて書き換える前には元のファイルを自動でバックアップします
- **プロジェクト** — Claude Code または Codex の現在のプロバイダ、MCP、Skills、プロンプトファイルを 1 つのプロジェクトとして保存（Claude Desktop はプロバイダのみ保存）。以降はページ上部のプロジェクトスイッチャーやトレイから設定一式をワンクリックで切り替え。別のプロジェクトに切り替えると、現在の状態は自動的に元のプロジェクトへ保存。プロジェクトスイッチャーはデフォルトで非表示のため、「設定 → 一般」で「プロジェクト切り替えを表示」をオンにしてください
- **アカウント（Beta）** — サイドバーの「アカウント」で Claude、GitHub Copilot、ChatGPT、xAI（Grok）、Kimi Code、Antigravity、WorkBuddy、WorkBuddy Code、Qoder の複数アカウント、および DeepSeek Harness の公式ログイン（単一アカウント）にログインし、サブスクリプションをプロバイダとして利用（Claude Code、Claude Desktop、Codex でクライアントをまたいで使う Copilot、Codex OAuth、xAI OAuth などのカードはルーティングモードでの利用が必要）。公式クライアント以外でサブスクリプションを使用すると、ベンダーの利用規約に違反する可能性があります。リスクはご自身で判断してください
- **Claude Desktop でサードパーティを利用** — Anthropic 互換エンドポイントに直接接続可能。Claude 以外のモデルは「モデルマッピング」を選び、ローカルルーティング経由で Sonnet、Opus、Haiku などのティアをプロバイダの実際のモデルにマッピング
- **ユニバーサルプロバイダ** — 1 つの設定を Claude Code、Codex、Gemini CLI に同期
- ワンクリック切り替え、システムトレイからのクイック切り替え（切り替え型のツールはプロバイダを切り替え、共存型のツールはプロバイダを追加）、ドラッグ＆ドロップ並び替え、インポート/エクスポート

### ローカルルーティング & フェイルオーバー

- **API 形式の変換** — ローカルルーティングが Anthropic Messages、OpenAI Chat Completions、OpenAI Responses、Gemini Native の間でリクエスト形式を変換。Claude Code と Claude Desktop は OpenAI 形式や Gemini 形式のプロバイダを、Codex と Grok Build は Chat Completions 形式、Anthropic Messages 形式、Gemini Native 形式のプロバイダを利用可能
- **ツールごとに有効化** — Claude Code、Claude Desktop、Codex、Gemini CLI、Grok Build、Antigravity はそれぞれ個別にルーティングモードに入れます。ページ上部の「ルーティング」タブで「ルーティングを開始」をクリックします。ルーティングモードでは、プロバイダの切り替えが以降のリクエストに即座に反映（切り替えでモデルが変わる場合、Codex、Gemini CLI、Grok Build は再起動が必要になることがあります。Claude Desktop と Antigravity のデスクトップ版は、再起動しないと新しいモデル一覧が表示されません）。CC Switch を終了するときは先に直接接続の設定を書き戻し、次回起動時に再接続します（Claude Desktop は例外です。起動時にしか設定を読まないため、ルーティングの設定はそのまま残ります。使用中は CC Switch を起動したままにしてください）
- **自動フェイルオーバー** — ツールごとにフェイルオーバーキューを設定し（Claude Desktop を除く）、リクエストが失敗するとキューの順に次のプロバイダへ自動で切り替え。サーキットブレーカーとプロバイダのヘルスモニタリングと連携
- **整流器** — 一部の上流と互換性のないリクエストを自動で修正（Thinking 署名、画像非対応時のフォールバックなど）
- 公式プロバイダ（Claude Official など）はローカルルーティングを経由できません（Codex の OpenAI Official を除く）
- ルーティングサービスの状態、待ち受けアドレス、フェイルオーバーのパラメータは「設定 → ローカルルーティング」にまとまっています
- 使い方ガイド：[Claude Code で GPT を使う](docs/guides/claude-codex-routing-guide-ja.md) · [Codex で Claude を使う](docs/guides/codex-claude-routing-guide-ja.md)

### 集約モード

- **1 つのモデル一覧に複数のプロバイダ** — Claude Code、Claude Desktop、Codex、Antigravity のページで「集約」に切り替えてプロバイダをいくつか追加すると、それぞれのモデルがクライアントのモデル選択画面にまとめて表示されます。選んだモデルに応じてそのプロバイダへリクエストが送られるので、CC Switch に戻って切り替える必要はありません
- **いつでも追加・削除** — プロバイダカードの「追加」または「削除」をクリックし、さらに 1 社を既定のプロバイダに選びます。集約モデルを指定していないリクエストはすべて既定のプロバイダに送られます。Codex の OpenAI Official は既定のプロバイダ専用です。集約モードは現在 Claude の公式サブスクリプションに対応していません。Antigravity では既定のプロバイダと同じプロトコルのプロバイダだけを追加できます
- **注意** — 集約ではフェイルオーバーを行いません。Claude Code は 2.1.243 以降が必要です。Codex、Claude Desktop、Antigravity は集約の一覧が変わると再起動が必要ですが、Claude Code は不要です。同じセッションの途中でモデルを変えると、新しいモデルでプロンプトキャッシュを作り直すため、最初のターンは費用がやや高くなります
- 集約モードの設計の多くは [opencodex](https://github.com/lidge-jun/opencodex) を参考にしています。作者とコントリビューターに感謝します
- ドキュメント：[集約モードのマニュアル](docs/user-manual/ja/4-proxy/4.6-aggregation.md) · [図解ガイド（中国語）](docs/guides/aggregation-mode-guide-zh.md)

### MCP、プロンプト & Skills

- **統一 MCP パネル** — すべての MCP サーバーを 1 か所で管理し、ツールごとにチェックを入れて同期（Claude Desktop と OpenClaw を除くすべてのツール）。各ツールの既存設定からのインポート、Deep Link インポートに対応
- **プロンプト** — ツールごとに管理するプロンプトライブラリ（Markdown エディタ付き）。有効化すると、そのツールのプロンプトファイル（CLAUDE.md / AGENTS.md / GEMINI.md）に書き込み。有効化の前にファイル内の既存の内容をプロンプトライブラリへ保存するため、内容が失われることはありません。Pi では SYSTEM.md、APPEND_SYSTEM.md、プロンプトテンプレートも編集可能
- **Skills** — skills.sh を検索、または GitHub リポジトリや ZIP ファイルからワンクリックでインストール。更新の確認とワンクリックでの一括更新に対応。各ツールへの同期方式は「自動」「シンボリックリンクのみ」「コピーのみ」から選べ、保存場所として `~/.agents/skills` も選択可能
- 3 つのパネルはいずれも検索に対応。MCP と Skills はツールごとにワンクリックで一括有効化・一括無効化も可能。プロバイダ、MCP、プロンプトはコンテンツ領域の全画面で編集し、未保存の変更があるままページを離れようとすると確認が表示されます

### 使用量 & コストトラッキング

- **使用量ダッシュボード** — ローカルルーティングを使わなくても集計可能。デフォルトで各ツールのローカルセッション記録を自動スキャンし、プロバイダとモデルごとにリクエスト数、トークン、キャッシュヒット率、出力速度、費用を集計。トレンドチャート、年間ヒートマップ、リクエスト単位のログを提供
- **クォータと残高** — プロバイダカードとトレイに、残量とリセットまでのカウントダウンを直接表示（例：「5時間 残り 94%」）。対象は公式サブスクリプションのクォータ（Claude、ChatGPT、Gemini、SuperGrok）、Coding Plan の 5 時間 / 週 / 月のクォータ（Kimi、Zhipu GLM、MiniMax、Volcengine Ark など）、アカウント残高（DeepSeek、OpenRouter、SiliconFlow など）。一部はプロバイダカードの「利用状況を設定」で事前に有効化が必要。その他のプロバイダではカスタム使用量スクリプトを作成可能。ChatGPT サブスクリプションでは、残りのリセット回数と Codex Credits の残高も表示
- **カスタム価格設定** — モデルごとに単価を設定。models.dev または modelinfo.dev からのインポートも可能

### セッション管理 & ワークスペース

- **セッション閲覧ページ** — 各ツールのセッション記録を構造化して表示。本文、思考、ツール呼び出し、ツール結果、画像を分けて表示し、各ターンの作業を 1 行の要約（ステップ数、変更したファイル数、失敗数）に折りたたみます。失敗したステップは赤で表示。右側には会話の目次があり、セッション内検索、Markdown へのエクスポート、1 ターンまたは会話全体のコピーに対応
- **一覧と再開** — プロジェクトまたは時間でグループ化し、タイトル、ディレクトリ、メッセージ、セッション ID で検索。一括削除にも対応。再開コマンドをコピーして会話を継続でき、macOS ではワンクリックでターミナルから再開可能
- **ワークスペースエディタ**（OpenClaw）— エージェントファイル（AGENTS.md、SOUL.md など）とデイリーメモリーを編集
- **メモリ**（Hermes）— Hermes の MEMORY.md と USER.md を編集

### システム & プラットフォーム

- **クラウド同期** — WebDAV（坚果云、Nextcloud、Synology NAS など）または S3 互換ストレージ（AWS S3、Cloudflare R2、Alibaba Cloud OSS、Tencent Cloud COS など）で複数のデバイス間を同期。CC Switch の設定ディレクトリを Dropbox、OneDrive、iCloud などのクラウドストレージのフォルダに置くことも可能
- **CLI ツール管理** — サイドバーの「アプリ」ページで Claude Code、Codex などのコマンドラインツールの現在のバージョンと最新バージョンを確認し、ワンクリックでインストール、アップグレード、一括アップグレード。重複インストールの診断にも対応。Windows では WSL 内のツールも管理可能（よくある質問を参照）
- **Deep Link**（`ccswitch://`）— リンクからプロバイダ、MCP サーバー、プロンプトをワンクリックでインポート、またはスキルリポジトリを追加。リンクは [オンライン生成ツール](https://github.com/xianyu110/cc-switch/blob/main/deplink.html) で作成可能。サイトにインポートボタンを置きたい運営者は [連携ガイド](https://github.com/farion1231/cc-switch/blob/main/docs/guides/deeplink-site-integration-guide-ja.md) を参照
- **便利ツール** — Claude Code の初回確認のスキップ、AI 署名の非表示、VS Code の Claude Code 拡張を CC Switch のプロバイダ切り替えに追従させる機能など
- ダーク / ライト / システムテーマ、自動起動、自動アップデーター、アトミック書き込み、自動バックアップ（「設定 → データ」ですべてのバックアップの場所と使用容量を確認可能）、多言語対応（簡体中文/繁體中文/英/日/韓/トルコ語/ロシア語/ドイツ語）

## よくある質問

<details>
<summary><strong>CC Switch はどの AI ツールに対応していますか？</strong></summary>

CC Switch は **Claude Code**、**Claude Desktop**、**Codex**、**Gemini CLI**、**Grok Build**、**OpenCode**、**OpenClaw**、**Hermes**、**Pi**、**MiniMax Code**、**Kimi Code**、**DeepSeek Harness**、**Antigravity**、**Oh My Pi**、**GitHub Copilot CLI**、**WorkBuddy**、**WorkBuddy Code**、**ZCode**、**Qoder CLI**、**Step Code** の 20 のツールに対応しています。各ツールに専用のプロバイダプリセットと設定管理が用意されています。ツールごとに対応している機能は[ツール別の対応機能](#ツール別の対応機能)をご覧ください。

</details>

<details>
<summary><strong>プロバイダを切り替えた後、ターミナルの再起動は必要ですか？</strong></summary>

ツールによって異なります：

- **Claude Code**：プロバイダデータのホットスイッチに対応しており、再起動は不要です。
- **Codex、Gemini CLI、Grok Build**：変更を反映するにはターミナルまたは CLI ツールを再起動してください（切り替え後に通知が表示されます）。ルーティングモードでは、リクエストは即座に新しいプロバイダへ転送されますが、切り替えでモデルが変わる場合は、この 3 つのツールは再起動が必要になることがあります。
- **Antigravity**：新しく起動した `agy` にはすぐ反映されます。Antigravity のデスクトップ版は起動時にしか設定を読まないため、再起動してください。
- **集約モード**：Claude Code の集約モデルの変更はすぐに反映されます。Codex は集約モードに入る・抜ける、または集約モデルの一覧を変更した後、完全に再起動する必要があります。次の質問をご覧ください。Claude Desktop と Antigravity も、再起動しないと新しいモデル一覧が表示されません。
- **Claude Desktop**：Claude Desktop を完全に終了してから再度開いてください。ルーティングモードで使う場合は、CC Switch を起動したままにしておく必要もあります。
- **共存型のツール**（OpenCode、OpenClaw、Hermes、Pi など、[ツール別の対応機能](#ツール別の対応機能)で「共存」となっているツール）：「追加」（Pi と Oh My Pi では「有効化」）をクリックするとプロバイダがツール自身の設定に書き込まれ、他のプロバイダと共存します。その後、ツール内で使用するモデルを選んでください。Kimi Code では「切り替え」ボタンでも選択でき、主モデルやサブエージェントから参照されているモデルは除去できません。設定とアカウントの詳細は [Kimi Code 接続ガイド](docs/kimi-code-integration-zh.md)（中国語）をご覧ください。

</details>

<details>
<summary><strong>Codex の集約モードで、/model に集約したモデルが表示されないのはなぜですか？</strong></summary>

Codex はモデル一覧を起動時にしか読み込みません。集約モードに入る・抜ける、集約するプロバイダを追加・削除する、あるいはいずれかのプロバイダの集約モデルを変更した後は、Codex を完全に再起動しないと新しい一覧は表示されません：

- **Codex CLI**：ターミナルを閉じて `codex` を開き直すだけでは不十分です。すべてのターミナルの `codex` は 1 つのバックグラウンドデーモンを共有しており、それを再起動しないと新しい一覧が読み込まれません。Codex がまだ古い一覧を使っていることを CC Switch が検出すると、Codex のページ上部にお知らせが表示されるので、その中の「Codex デーモンを再起動」をクリックしてください。再起動すると、デーモンで実行中のタスクは中断されます。
- **Codex デスクトップ版**：完全に終了してから開き直してください（macOS では ⌘Q。ウィンドウを閉じるだけでは不十分です）。
- **エディタ拡張**：エディタのウィンドウを開き直してください。

Claude Code は影響を受けず、集約モデルの変更はすぐに反映されます。

</details>

<details>
<summary><strong>プロバイダを切り替えると、プラグインやフックなどの設定も変わってしまいますか？</strong></summary>

変わりません。Claude Code、Codex、Gemini CLI、Grok Build、Antigravity でプロバイダを切り替えるとき、CC Switch が置き換えるのは設定ファイルの**主要フィールド**だけです。対象はリクエスト先アドレス、キー、モデル名、API プロトコル（Codex は推論レベル、Gemini CLI は認証方式も含む）と、プロバイダに合わせて切り替わる一部の互換オプション（Claude Code のコンテキストウィンドウなど）です。プラグイン、フック、権限、MCP、自分で追加した環境変数、コメント、書式はそのまま残り、すべてのプロバイダに適用されます。

これらの共有設定は、ツール内で変更しても、設定ファイルを直接編集しても構いません。CC Switch で任意のプロバイダを編集して変更することもできます。エディタには「このプロバイダに切り替えた後の設定ファイルの内容」が表示され、保存すると主要フィールドはそのプロバイダに保存され、それ以外の変更は設定ファイルに書き込まれてすべてのプロバイダに適用されます。

そのため、以前の「共通設定スニペット」は不要になり、関連するボタンは削除されました。アップグレード前にスニペットに入れていた設定は、切り替えの際にすでに設定ファイルへ書き込まれているので、そのまま残ります。また CC Switch は、各設定ファイルを初めて書き換える前に、元のファイルを `~/.cc-switch/backups/live-first-write/` にバックアップします。

</details>

<details>
<summary><strong>ツール内でモデルを変えたのに、別のプロバイダに切り替えて戻すと元に戻ってしまうのはなぜですか？</strong></summary>

モデルは主要フィールドで、プロバイダに属します。ツール内で変えたモデル（Claude Code の `/model` など）は次に切り替えるまで有効です。切り替えると、設定ファイルのモデルは切り替え先のプロバイダに保存されたものに置き換わり、ツール内で変えたモデルが元のプロバイダに保存し直されることはありません。特定のモデルを継続して使いたい場合は、CC Switch でそのプロバイダを編集してください。

以前のバージョンは、別のプロバイダへ切り替えるときに設定ファイル全体をプロバイダに保存し直していましたが、現在はそうしていません。その方式では、プラグインなどの共有設定が 1 つのプロバイダに固定されてしまい、別のプロバイダに切り替えると失われていたためです。

</details>

<details>
<summary><strong>使用中のプロバイダを削除できないのはなぜですか？</strong></summary>

CC Switch は「最小限の介入」という設計原則に従っています。アプリをアンインストールしても、各ツールは正常に動作し続けます。

そのため、同時に 1 つのプロバイダのみ有効なツール（Claude Code、Claude Desktop、Codex、Gemini CLI、Grok Build、Antigravity）では、すべての設定を削除すると対応するツールが使用できなくなるため、システムは常に使用中の設定を 1 つ保持します。削除したい場合は、先に別のプロバイダに切り替えてください。集約モードの既定のプロバイダも同様に削除できないので、先に別のプロバイダを既定にしてください。OpenCode、OpenClaw、Hermes、Pi、MiniMax Code などの共存型ツールにはこの制限がなく、どのプロバイダでも直接削除できます。あまり使わないツールがある場合は、サイドバーの「アプリ」ページでサイドバーから非表示にできます。公式ログインに戻す方法は、次の質問をご覧ください。

</details>

<details>
<summary><strong>公式ログインに戻すにはどうすればよいですか？</strong></summary>

Claude Code、Claude Desktop、Codex、Gemini CLI、Grok Build のプロバイダリストには、公式プロバイダ（**Claude Official**、**Claude Desktop Official**、**OpenAI Official**、**Google Official**、**Grok Official**）があらかじめ含まれています。削除してしまった場合は、プリセットから追加し直してください。公式プロバイダに切り替えた後、ツール自身のログインフロー（Claude Code の `/login`、Codex の `codex login` など）を実行すれば、以降は公式プロバイダとサードパーティプロバイダを自由に切り替えられます。

Codex では、CC Switch 内の「ChatGPT でログイン」から複数の ChatGPT アカウントにログインし、**OpenAI Official** カードごとに「使用するアカウント」を選べるため、複数の Plus、Pro、Team アカウントをワンクリックで切り替えられます。「Codex のログインに追従」を選んだカードは、Codex CLI 自身のログインをそのまま使用します。

注意：公式サブスクリプションはツール自身のログインを使い、ローカルルーティングを経由しません。ルーティングモードでは公式プロバイダに切り替えられないので（Codex の OpenAI Official カードを除く）、先に直接接続に戻してください。

</details>

<details>
<summary><strong>ルーティングを開始すると、設定ファイルのアドレスが 127.0.0.1 に変わるのはなぜですか？</strong></summary>

ルーティングモードでは、ツールのリクエストはまず CC Switch のローカルルーティング（デフォルトは `http://127.0.0.1:15721`）に送られ、そこから CC Switch が選択中のプロバイダへ転送します。そのため、ツールの設定ファイルにはローカルアドレスとプレースホルダーのキー `PROXY_MANAGED` だけが書き込まれます。Claude Code のモデル名も `claude-sonnet-5` のような固定のエイリアスになります（`/model` メニューには実際のモデル名が表示されます）。実際のプロバイダのアドレス、キー、モデルはすべて CC Switch に保存されています。集約モードでも同様です。

サイドバーの「使用量」のリクエストログでは、各リクエストの「リクエストモデル → 実際のモデル」を確認できます。

ルーティングモードで切り替わるのは、ルーティングが使うプロバイダです。ルーティングに入る前に使っていたプロバイダは変わらず、カードに「直接接続」と表示されます。「直接接続に戻す」をクリックすると、設定ファイルはこの直接接続のプロバイダの設定に書き戻されます。CC Switch を終了するときも先に直接接続のプロバイダを書き戻し、次回起動時に接続し直します。ただし Claude Desktop は起動時にしか設定を読まないため、CC Switch を終了してもルーティングの設定はそのまま残ります。

</details>

<details>
<summary><strong>Claude Code で OpenAI 互換 API、Gemini、ローカルモデルを使えますか？</strong></summary>

使えますが、ルーティングを使う必要があります。プロバイダを編集する際に、「詳細オプション」の「上流フォーマット」でプロバイダに合った API 形式を選んでください。Chat Completions API のみを提供するサービス（多くのローカルモデルサービスがこれに当たります）は「OpenAI Chat Completions」、Responses API を提供するサービスは「OpenAI Responses API」、Gemini は「Gemini Native generateContent」を選びます。その後、Claude Code のページの「ルーティング」タブで「ルーティングを開始」をクリックしてください。形式の選択を誤ったり、ルーティングを開始していなかったりすると、通常は 404 または 405 エラーになります。

逆に、Codex や Grok Build の「上流フォーマット」で「Chat Completions」「Anthropic Messages」「Gemini Native」を選ぶと、それぞれ対応する形式のプロバイダを使えます。この場合もルーティングが必要です。詳しくは [Claude Code で GPT を使う](docs/guides/claude-codex-routing-guide-ja.md) と [Codex で Claude を使う](docs/guides/codex-claude-routing-guide-ja.md) をご覧ください。

</details>

<details>
<summary><strong>「接続チェック」は成功したのに、リクエストが失敗するのはなぜですか？</strong></summary>

プロバイダカードの「接続チェック」は、プロバイダのアドレスに接続できるかどうかだけを確認し、実際のモデルリクエストは送信しません。そのため、API キーやモデル名が正しいかどうかは検証できません。リクエストが失敗する場合は、キー、モデル名、上流フォーマットを確認してください。ルーティングを経由したリクエストは、サイドバーの「使用量」のリクエストログで具体的なエラー内容も確認できます。

</details>

<details>
<summary><strong>データはどこに保存されますか？</strong></summary>

デフォルトでは、すべてユーザーのホームディレクトリにある `.cc-switch` フォルダ（Windows では `C:\Users\<ユーザー名>\.cc-switch`）に保存されます：

- **データベース**: `cc-switch.db`（SQLite — プロバイダ、MCP、プロンプト、Skills、プロジェクト、使用量記録など）
- **ローカル設定**: `settings.json`（デバイスレベルの設定。各ツールの設定ディレクトリ、バックアップポリシー、クラウド同期の接続情報など）
- **バックアップ**: `backups/`（デフォルトでは 24 時間ごとに自動バックアップし、最新 10 件を保持。「設定 → データ → バックアップと復元」で変更可能。その下の「その他のバックアップ」には、それ以外のバックアップの場所とサイズが一覧表示され、種類ごとに削除できます）
- **Skills**: `skills/`（設定で `~/.agents/skills` に変更可能）。デフォルトではシンボリックリンクで各ツールに同期し、失敗した場合はコピーに切り替え
- **Skill バックアップ**: `skill-backups/`（スキルのアンインストールまたは更新の前に自動作成、最新 20 件を保持）
- **OAuth・アカウント認証情報**: `copilot_auth.json`、`codex_oauth_auth.json`、`xai_oauth_auth.json`、`claude_accounts.json`、`agy_accounts.json`、`kimi_accounts.json`、`qoder_accounts.json`、`codebuddy_accounts.json`、`workbuddy_accounts.json`、および `claude-accounts/`
- **セッション検索インデックス**: `session-index.db`（セッション管理のローカル全文検索インデックス）
- **ログ**: `logs/cc-switch.log` と `crash.log`（問題を報告する際は添付してください）
- **この端末の状態**: `live-state.json`（各ツールが現在、直接接続・ルーティング・集約のどれか、前回何を書き込んだか）、`codex-login-stash.json`（サードパーティのプロバイダに切り替えたときに退避した Codex の公式ログイン。公式プロバイダに戻すと復元されます）
- **設定ファイルの原本**: `backups/live-first-write/`（CC Switch が各ツールの設定ファイルを初めて書き換える前の元のファイル）

「設定 → データ → 保存場所」で「CC Switch 設定ディレクトリ」を変更すると、`settings.json`、この端末の状態、設定ファイルの原本以外の上記ファイルはすべて新しいディレクトリに保存されるようになります。CC Switch は既存のファイルを自動では移動しないため、先に手動でコピーしておいてください。`settings.json`、この端末の状態、設定ファイルの原本はこのコンピュータ専用のもので、常にデフォルトのディレクトリに置かれ、クラウド同期の対象にもなりません。

</details>

<details>
<summary><strong>Windows で WSL 内のツールを管理するには？</strong></summary>

CC Switch は WSL を自動では認識しません。「設定 → アプリ設定」で、対象ツールの設定ディレクトリを WSL 内のパス（例：`\\wsl.localhost\Ubuntu\home\<ユーザー名>\.claude`）に変更して保存すると、CC Switch は WSL 内の設定を読み書きするようになります（どのツールの設定ディレクトリもここで変更できます）。設定後は、サイドバーの「アプリ」ページでも対応する WSL ディストリビューション内でそのツールを検出・アップグレードします。

注意：ルーティングと集約が設定に書き込むアドレスは `127.0.0.1` です。WSL2 のデフォルトである NAT ネットワークモードでは、WSL 内の `127.0.0.1` から Windows 上のローカルルーティングに接続できないため、WSL の mirrored ネットワークモードに切り替える必要があります。

</details>

<details>
<summary><strong>コマンドライン版やヘッドレス版はありますか？</strong></summary>

CC Switch 本体が提供しているのは、グラフィカル環境が必要なデスクトップ版のみです（システム要件は[ダウンロード & インストール](#ダウンロード--インストール)を参照）。サーバー、SSH リモート、デスクトップ環境のないマシンでは、コミュニティがメンテナンスしている **[CC Switch CLI](https://github.com/SaladDay/cc-switch-cli)** をおすすめします。対話型のターミナル UI（TUI）とコマンドラインの両方で使え、Claude Code、Codex、Gemini CLI、OpenCode、OpenClaw、Hermes、Pi に対応しています。Homebrew（`brew install cc-switch-cli`）またはインストールスクリプトでインストールできます。

CC Switch CLI はデフォルトでデスクトップ版とデータディレクトリ `~/.cc-switch` を共有し、デスクトップ版の WebDAV 同期とも互換性があります。2 つのプロジェクトは別々にリリースされるため、CLI 版が対応するデータベースのバージョンがデスクトップ版より遅れることがあります。「データベースのバージョンが新しすぎます」という表示が出た場合は、CLI 版をアップグレードするか、CLI 版の対応を待ってください。

</details>

<details>
<summary><strong>Linux（Wayland + NVIDIA）：Web コンテンツがクリックできない・リサイズで黒画面になる</strong></summary>

AppImage は過去のネイティブ Wayland クラッシュを避けるため `GDK_BACKEND=x11`（XWayland）を強制します。新しい Wayland + NVIDIA 環境ではこれが原因で Web コンテンツ領域がクリックできなくなり（タイトルバーのボタンは動作します）、リサイズ時に黒画面になることがあります。内蔵のエスケープハッチでネイティブ Wayland に戻せます：

```bash
CC_SWITCH_GDK_BACKEND=wayland ./CC-Switch-*.AppImage
```

デスクトップアイコンから起動する場合は、`.desktop` の `Exec=` 行に追記するか（例：`env CC_SWITCH_GDK_BACKEND=wayland /path/to/AppImage`）、セッション環境で設定してください。この変数は汎用です：タイル型 Wayland コンポジタ（sway/Hyprland）でクリックが効かない場合は、逆に `CC_SWITCH_GDK_BACKEND=x11` を試してください。未設定の場合は既定の動作のままです。

</details>

<details>
<summary><strong>Linux：WebView をソフトウェアレンダリングに切り替える</strong></summary>

WebKitGTK 2.54.4 以降で GPU レンダリングデバイスが使える場合、CC Switch は WebView のアクセラレーションを有効にし、共有メモリで画面を転送します。画面が真っ白になる、描画が乱れる、ウィンドウのリサイズでクラッシュするといった場合は、CC Switch を終了して `CC_SWITCH_DISABLE_GPU=1` を付けて起動し直してください。

```bash
CC_SWITCH_DISABLE_GPU=1 ./CC-Switch-*.AppImage
```

</details>

その他の質問については、ユーザーマニュアルの[よくある質問](docs/user-manual/ja/5-faq/5.2-questions.md)をご覧ください。

## 貢献

Issue でのバグ報告やご提案を歓迎します！新機能を開発する前に、まず Issue を作成して実装方針をご相談ください。プロジェクトに合わない機能の PR はクローズされる場合があります。

開発環境、提出前のチェック、アーキテクチャの説明は [CONTRIBUTING.md](CONTRIBUTING.md)（英語）をご覧ください。使い方に関する質問は、まず [SUPPORT.md](SUPPORT.md) をご確認ください。セキュリティ上の脆弱性は、[SECURITY.md](SECURITY.md) に従って非公開で報告してください。

**技術スタック**：Tauri 2 · Rust · React 18 · TypeScript · SQLite

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=farion1231/cc-switch&type=Date)](https://www.star-history.com/#farion1231/cc-switch&Date)

## ライセンス

MIT © Jason Young
