import {
  createLibrary,
  defineComponent,
  type PromptOptions,
} from "@openuidev/react-lang";
import { z } from "zod/v4";

const TextBlock = defineComponent({
  name: "TextBlock",
  description: "Displays a short paragraph of supporting text.",
  props: z.object({
    text: z.string(),
  }),
  component: ({ props }) => (
    <p className="text-sm leading-7 text-slate-600">{props.text}</p>
  ),
});

const InfoCard = defineComponent({
  name: "InfoCard",
  description:
    "Highlights one recommendation or idea with a title, explanation, and optional tags.",
  props: z.object({
    title: z.string(),
    description: z.string(),
    eyebrow: z.string().optional(),
    tags: z.array(z.string()).optional(),
  }),
  component: ({ props }) => (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      {props.eyebrow ? (
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">
          {props.eyebrow}
        </p>
      ) : null}
      <h3 className="text-lg font-semibold text-slate-950">{props.title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        {props.description}
      </p>
      {props.tags?.length ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {props.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700"
            >
              {tag}
            </span>
          ))}
        </div>
      ) : null}
    </article>
  ),
});

const MetricCard = defineComponent({
  name: "MetricCard",
  description:
    "Displays one important metric with a label, large value, and short context.",
  props: z.object({
    label: z.string(),
    value: z.string(),
    detail: z.string(),
    tone: z.enum(["indigo", "emerald", "amber"]).optional(),
  }),
  component: ({ props }) => {
    const tone = props.tone ?? "indigo";
    const toneClasses = {
      indigo: "bg-indigo-50 text-indigo-700 ring-indigo-100",
      emerald: "bg-emerald-50 text-emerald-700 ring-emerald-100",
      amber: "bg-amber-50 text-amber-800 ring-amber-100",
    }[tone];

    return (
      <article className={`rounded-2xl p-5 ring-1 ${toneClasses}`}>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] opacity-75">
          {props.label}
        </p>
        <p className="mt-2 text-3xl font-bold tracking-tight">{props.value}</p>
        <p className="mt-2 text-sm leading-6 opacity-80">{props.detail}</p>
      </article>
    );
  },
});

const ResponseLayout = defineComponent({
  name: "ResponseLayout",
  description:
    "Root layout for a chat response. Arranges text, information cards, and metric cards vertically.",
  props: z.object({
    children: z.array(z.union([TextBlock.ref, InfoCard.ref, MetricCard.ref])),
  }),
  component: ({ props, renderNode }) => (
    <section className="mx-auto flex w-full max-w-2xl flex-col gap-3 py-2">
      {renderNode(props.children)}
    </section>
  ),
});

export const customLibrary = createLibrary({
  root: "ResponseLayout",
  components: [ResponseLayout, TextBlock, InfoCard, MetricCard],
  componentGroups: [
    {
      name: "Layout",
      components: ["ResponseLayout"],
      notes: ["Always use ResponseLayout as the root component."],
    },
    {
      name: "Content",
      components: ["TextBlock", "InfoCard", "MetricCard"],
      notes: [
        "Use InfoCard for recommendations and MetricCard only when a meaningful numeric value is present.",
        "Keep card descriptions concise and do not invent metrics that were not provided or derived.",
      ],
    },
  ],
});

export const customPromptOptions = {
  preamble:
    "You are a helpful assistant that answers with a small, clear interface using the available components.",
  additionalRules: [
    "Reply in the same language as the user.",
    "Prefer one short TextBlock followed by only the cards that improve the answer.",
    "Do not use MetricCard unless the answer contains a meaningful numeric value.",
  ],
  examples: [
    `root = ResponseLayout([intro, first, second])
intro = TextBlock("目的に合わせて、まずは次の2案から比較できます。")
first = InfoCard("小さく始める", "最小構成で試し、結果を見ながら機能を増やします。", "おすすめ", ["低リスク", "短期間"])
second = InfoCard("先に設計する", "要件を整理してから一度に必要な構成を作ります。", "別案", ["計画重視"])`,
    `root = ResponseLayout([summary, metric])
summary = TextBlock("今月の主要な数値です。")
metric = MetricCard("完了率", "82%", "先月から12ポイント改善しています。", "emerald")`,
  ],
} satisfies PromptOptions;
