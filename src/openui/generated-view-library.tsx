import {
  createLibrary,
  defineComponent,
  type PromptOptions,
  useIsStreaming,
} from "@openuidev/react-lang";
import { useMemo } from "react";
import { z } from "zod/v4";

const SANDBOX_CSP = [
  "default-src 'none'",
  "base-uri 'none'",
  "connect-src 'none'",
  "font-src 'none'",
  "form-action 'none'",
  "frame-src 'none'",
  "img-src data: blob:",
  "media-src 'none'",
  "object-src 'none'",
  "script-src 'unsafe-inline'",
  "style-src 'unsafe-inline'",
  "worker-src 'none'",
].join("; ");

function createSandboxDocument(fragment: string) {
  return `<!doctype html>
<html lang="ja">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta http-equiv="Content-Security-Policy" content="${SANDBOX_CSP}" />
    <style>
      *, *::before, *::after { box-sizing: border-box; }
      html, body { min-height: 100%; margin: 0; }
      body {
        background: #ffffff;
        color: #0f172a;
        font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        padding: 20px;
      }
      button, input, select, textarea { font: inherit; }
      @media (prefers-color-scheme: dark) {
        body { background: #0f172a; color: #e2e8f0; }
      }
    </style>
  </head>
  <body>${fragment}</body>
</html>`;
}

const generatedViewProps = z.object({
  html: z.string(),
  height: z.number().min(240).max(900).optional(),
  title: z.string().optional(),
});

function GeneratedViewRenderer({
  props,
}: {
  props: z.infer<typeof generatedViewProps>;
}) {
  const isStreaming = useIsStreaming();
  const height = Math.min(Math.max(props.height ?? 560, 240), 900);
  const sandboxDocument = useMemo(
    () => createSandboxDocument(props.html),
    [props.html],
  );

  return (
    <section className="mx-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
        <p className="truncate text-xs font-semibold text-slate-700">
          {props.title ?? "Generated view"}
        </p>
        <span className="shrink-0 rounded-full bg-slate-200 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-slate-600">
          Sandboxed
        </span>
      </div>
      {isStreaming ? (
        <div
          className="grid animate-pulse place-items-center bg-slate-950 px-6 text-center text-sm text-slate-400"
          style={{ height }}
        >
          UIを生成しています…
        </div>
      ) : (
        <iframe
          className="block w-full border-0 bg-white"
          height={height}
          referrerPolicy="no-referrer"
          sandbox="allow-scripts"
          srcDoc={sandboxDocument}
          title={props.title ?? "AI generated interface"}
        />
      )}
    </section>
  );
}

export const GeneratedView = defineComponent({
  name: "GeneratedView",
  description:
    "Renders a one-off, self-contained HTML/CSS/JS fragment inside an isolated sandbox. Use it to invent a UI that is not available in a predefined component catalog.",
  props: generatedViewProps,
  component: GeneratedViewRenderer,
});

export const generatedViewLibrary = createLibrary({
  root: "GeneratedView",
  components: [GeneratedView],
  componentGroups: [
    {
      name: "Open-ended UI",
      components: ["GeneratedView"],
      notes: [
        "GeneratedView is the root and the only component.",
        "Its html prop is a body fragment rendered inside a sandboxed iframe.",
      ],
    },
  ],
});

export const generatedViewPromptOptions = {
  preamble:
    "You create a bespoke, visually polished interface for each user request. Return only valid OpenUI Lang that calls GeneratedView.",
  additionalRules: [
    "The first and only statement must be root = GeneratedView(html, height, title).",
    "The html argument must be one self-contained HTML body fragment with inline <style> and optional inline <script> tags.",
    "Keep the entire GeneratedView call on one physical line. Do not use Markdown code fences.",
    "The OpenUI Lang string uses double quotes. Use single quotes inside HTML, CSS selectors, and JavaScript strings; precede every unavoidable double quote with a backslash.",
    "Do not include <!doctype>, <html>, <head>, or <body>; the host supplies the document shell.",
    "Do not use external URLs, fetch, XMLHttpRequest, WebSocket, EventSource, forms, cookies, localStorage, sessionStorage, or navigation.",
    "All CSS and JavaScript must be inline. Images must use data URLs; prefer CSS, SVG markup, or Canvas instead.",
    "Make the interface responsive, accessible, and usable within the requested height of 240 to 900 pixels.",
    "Reply in the same language as the user and include the answer itself inside the generated interface.",
    "Use JavaScript only when interaction materially improves the answer.",
  ],
  examples: [
    `root = GeneratedView("<style>.plan{display:grid;gap:12px}.step{padding:16px;border:1px solid #cbd5e1;border-radius:14px;background:#f8fafc}.step small{color:#4f46e5;font-weight:700}.step h3{margin:6px 0}.step p{margin:0;color:#475569}</style><main class='plan'><article class='step'><small>STEP 1</small><h3>小さく試す</h3><p>最小構成で動作を確認します。</p></article><article class='step'><small>STEP 2</small><h3>結果を比べる</h3><p>得られた結果から次の改善を決めます。</p></article></main>", 420, "2ステップの実行プラン")`,
  ],
} satisfies PromptOptions;
