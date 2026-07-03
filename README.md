# OpenUI Generative UI Demo

[OpenUI](https://www.openui.com/)を使い、LLMの回答をテキストだけでなくUIとして表示する方法を試すNext.jsアプリです。

OpenUIのクイックスタートをベースに、次の3つの構成を比較できます。

- OpenUI組み込みコンポーネントを使うデフォルトチャット
- 少数の独自Reactコンポーネントだけを使うチャット
- HTML・CSS・JavaScriptを生成し、sandbox化したiframeで表示する実験的なチャット

独自コンポーネントとiframe表示については、LLMを呼び出さずに固定データで確認できるギャラリーページも用意しています。

## 必要な環境

- Node.js 20.9.0以上
- npm
- OpenAI APIキー

APIでは`gpt-5.2`を使用しています。利用するOpenAIプロジェクトで、このモデルを使用できる必要があります。

## セットアップ

依存パッケージをインストールします。

```bash
npm install
```

プロジェクトルートに`.env`を作成し、OpenAI APIキーを設定します。

```dotenv
OPENAI_API_KEY=sk-your-api-key
```

`.env`は`.gitignore`に含まれています。APIキーをGitへコミットしないでください。

開発サーバーを起動します。

```bash
npm run dev
```

[http://localhost:3000](http://localhost:3000)を開くと、デフォルトのチャット画面を確認できます。

## ページ一覧

| URL | 内容 |
| --- | --- |
| `/` | OpenUI組み込みの`openuiLibrary`を使うデフォルトチャット |
| `/custom` | `TextBlock`、`InfoCard`、`MetricCard`などの独自コンポーネントを使うチャット |
| `/custom/gallery` | 固定したOpenUI Langで独自コンポーネントの表示パターンを確認するギャラリー |
| `/generated` | LLMが生成したHTML・CSS・JavaScriptをiframeで表示する実験ページ |
| `/generated/gallery` | 静的HTML、CSS、JavaScript、Canvas、ストリーミング完了時の表示を確認するギャラリー |

ギャラリーページはOpenAI APIを呼び出さないため、APIキーがなくてもコンポーネントの描画部分を確認できます。

## 処理の流れ

```text
コンポーネントライブラリ
  → LLM向けシステムプロンプトを生成
  → /api/chatからOpenAIへ送信
  → OpenUI Langをストリーミング
  → パーサーとRendererがReactコンポーネントとして描画
```

すべてのチャット画面は同じ`/api/chat`を使います。画面ごとに変更しているのは、主にLLMへ渡すシステムプロンプトと、出力の描画に使うコンポーネントライブラリです。

APIルートはOpenAI Chat Completions APIからストリームを返し、フロントエンドでは`openAIReadableStreamAdapter()`を使って処理しています。

## 主なファイル

```text
src/
├── app/
│   ├── page.tsx                         # デフォルトチャット
│   ├── api/chat/route.ts                # 共通のOpenAI APIルート
│   ├── custom/page.tsx                  # 独自コンポーネントのチャット
│   ├── custom/gallery/page.tsx          # 独自コンポーネントのギャラリー
│   ├── generated/page.tsx               # iframeを使うOpen-Ended型チャット
│   └── generated/gallery/page.tsx       # GeneratedViewのギャラリー
└── openui/
    ├── custom-library.tsx               # 独自コンポーネントとプロンプト設定
    ├── fixtures.ts                      # 独自コンポーネント用の固定OpenUI Lang
    ├── generated-view-library.tsx       # GeneratedView、iframe、CSP、プロンプト設定
    └── generated-view-fixtures.ts       # GeneratedView用の固定OpenUI Lang
```

### 独自コンポーネント

`src/openui/custom-library.tsx`では、ZodスキーマとReactの表示実装を`defineComponent`で結び付け、`createLibrary`でOpenUIのコンポーネントライブラリを作成しています。

`customLibrary.prompt(customPromptOptions)`から、コンポーネントの型・説明・追加ルール・出力例を含むシステムプロンプトを生成します。

### GeneratedView

`src/openui/generated-view-library.tsx`では、OpenUIのコンポーネントとして`GeneratedView`を1つだけ登録しています。LLMはその引数としてHTML・CSS・JavaScriptを出力し、React側の`GeneratedViewRenderer`がiframeの`srcDoc`へ渡します。

ストリーミング中はiframeを作成せず、生成完了後に完成したHTMLを一度だけマウントします。

## GeneratedViewの安全性について

`/generated`は、LLMが生成したJavaScriptをブラウザ上で動かす実験的なページです。現在は主に次の制限を設定しています。

- iframeは`sandbox="allow-scripts"`のみを許可
- `allow-same-origin`は付与しない
- iframe内のCSPで外部通信、フォーム送信、外部フレームなどを制限
- 外部URLやストレージ、ナビゲーションを使わないようプロンプトでも指示

これらはリスクを減らすための対策であり、完全な安全性を保証するものではありません。本番利用では、生成内容やサイズの検査、実行時間の制限、Permission Policy、別オリジンでの配信などを追加で検討してください。

## npm scripts

| コマンド | 内容 |
| --- | --- |
| `npm run dev` | 開発サーバーを起動 |
| `npm run build` | プロダクションビルドを作成 |
| `npm run start` | ビルド済みアプリを起動 |
| `npm run lint` | ESLintを実行 |

## 関連資料

- [OpenUI Documentation](https://www.openui.com/docs/openui-lang)
- [OpenUI Quick Start](https://www.openui.com/docs/openui-lang/quickstart)
- [OpenUI GitHub](https://github.com/thesysdev/openui)
- [検証内容をまとめた記事](./zenn-blog/blog.md)
