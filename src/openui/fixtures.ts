export type OpenUIGalleryFixture = {
  id: string;
  title: string;
  description: string;
  source: string;
};

export const openuiGalleryFixtures: OpenUIGalleryFixture[] = [
  {
    id: "text-block",
    title: "TextBlock",
    description: "短い導入文と、折り返しが発生する長めの文章を確認します。",
    source: `root = ResponseLayout([shortText, longText])
shortText = TextBlock("回答の導入や、カードを補足する短い文章です。")
longText = TextBlock("文章が長くなった場合の折り返しと行間を確認するためのサンプルです。実際の回答では、ユーザーの質問に対する前提やカードを見るときのポイントなどを簡潔に説明します。")`,
  },
  {
    id: "info-card-full",
    title: "InfoCard — full",
    description: "eyebrowと複数のtagsを含む、すべてのpropsを使った状態です。",
    source: `root = ResponseLayout([card])
card = InfoCard("小さく始める", "最小構成で試し、結果を見ながら必要な機能を追加します。", "おすすめ", ["低リスク", "短期間", "検証向け"])`,
  },
  {
    id: "info-card-minimal",
    title: "InfoCard — minimal",
    description: "任意のeyebrowとtagsを省略した最小構成です。",
    source: `root = ResponseLayout([card])
card = InfoCard("シンプルなカード", "タイトルと説明文だけでも表示できます。")`,
  },
  {
    id: "info-card-long",
    title: "InfoCard — long content",
    description: "長いタイトル、説明文、多数のタグが入ったときの崩れを確認します。",
    source: `root = ResponseLayout([card])
card = InfoCard("複数の条件を考慮しながら段階的に導入を進めるプラン", "既存の仕組みを残したまま小さな範囲から検証し、利用者のフィードバックと運用上の課題を確認したうえで対象範囲を広げていく進め方です。", "段階的な導入", ["既存環境を維持", "フィードバック重視", "運用検証", "段階的リリース", "長めのタグ表示"])`,
  },
  {
    id: "metric-card-tones",
    title: "MetricCard — tones",
    description: "標準、良好、注意を表す3種類のカラートーンです。",
    source: `root = ResponseLayout([defaultMetric, successMetric, warningMetric])
defaultMetric = MetricCard("完了率", "82%", "全10件中8件が完了しています。", "indigo")
successMetric = MetricCard("成功率", "96%", "目標値を6ポイント上回っています。", "emerald")
warningMetric = MetricCard("残り期間", "2日", "期限までの対応状況を確認してください。", "amber")`,
  },
  {
    id: "combined-response",
    title: "Combined response",
    description: "実際の回答に近い、文章・提案・数値を組み合わせた状態です。",
    source: `root = ResponseLayout([intro, recommendation, progress])
intro = TextBlock("現在の進捗と、次に取り組む内容をまとめました。")
recommendation = InfoCard("残りのタスクを優先する", "影響の大きいタスクから順に確認し、期限内の完了を目指します。", "次のアクション", ["優先順位", "期限重視"])
progress = MetricCard("現在の進捗", "80%", "全10件中8件が完了しています。", "emerald")`,
  },
];
