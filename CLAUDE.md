# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## プロジェクト概要

Rails 8.0とVite.jsを統合したモダンなフロントエンド開発環境を持つアプリケーションです。使用技術：

- **バックエンド**: Ruby on Rails 8.0.2、SQLiteデータベース
- **フロントエンド**: Vite.js v7.0.5 + vite-plugin-ruby v5.1.1
- **アーキテクチャ**: 従来のRails MVCにViteによるモダンなJavaScriptツールを組み合わせ
- **モジュール**: ViteReactRails（React統合用に設定済み）

## 開発コマンド

### アプリケーション起動
- `bin/dev` - RailsサーバーとVite開発サーバーを同時起動（開発推奨、HMR有効）
- `bin/rails server` - Railsサーバーのみ起動（ポート3000）
- `bin/vite dev` - Vite開発サーバーのみ起動（ポート3036）

### アセット管理
- `bin/vite build` - プロダクション用アセットビルド
- `bin/vite` - Vite CLIコマンドアクセス

### テストと品質管理
- `bin/rails test` - Railsテストスイート実行
- `bin/brakeman` - セキュリティ分析実行
- `bin/rubocop` - Rubyコードスタイルチェック実行

### データベース
- `bin/rails db:create` - データベース作成
- `bin/rails db:migrate` - マイグレーション実行
- `bin/rails db:seed` - データベースシード実行

## コードアーキテクチャ

### Vite統合の重要なポイント
- **Vite設定**: `vite.config.ts`でRubyプラグイン使用、基本的な設定のみ
- **Vite Rails設定**: `config/vite.json`で環境別にポート設定（開発:3036、テスト:3037）
- **フロントエンドソース**: `app/frontend/`ディレクトリ配下（`config/vite.json`で指定）
- **エントリーポイント**: `app/frontend/entrypoints/application.js`

### HMR（Hot Module Replacement）設定
- Content Security Policy設定が必要（現在コメントアウト状態）
- HMRを有効にするには`config/initializers/content_security_policy.rb`でCSPを有効化し、以下を許可：
  - `unsafe_eval` - Viteクライアント用
  - `unsafe_inline` - インラインスクリプト用
  - `connect_src` - WebSocket接続用
- `vite_client_tag`と`vite_javascript_tag`がapplication.html.erbに必要

### Rails統合
- **レイアウト**: `app/views/layouts/application.html.erb`にViteタグが設定済み
- **アセットパイプライン**: ViteがJavaScript/CSS処理、Railsが従来アセット処理
- **開発環境**: `bin/dev`でRailsとVite両サーバー起動、ホットリロード対応

### ルーティング
- ルートパス("/")が設定されている場合は`HomeController#index`
- ヘルスチェック用エンドポイント`/up`が利用可能

### セキュリティ
- Brakeman導入済み
- Content Security Policy設定ファイル存在（現在無効化）
- HMR使用時はCSP設定の調整が必要

### 開発ワークフロー
1. `bin/dev`で両サーバー起動
2. フロントエンドファイルは`app/frontend/`配下で編集
3. HMRによりページリロード不要で変更反映
4. Railsビューは従来通り`app/views/`で編集

### 重要な注意点
- CSPを有効化する場合はサーバー再起動が必要
- Viteの設定変更時は開発サーバーの再起動が必要
- `package.json`は最小構成（Viteとvite-plugin-rubyのみ）