"use client";

import { Renderer, type OpenUIError } from "@openuidev/react-lang";
import Link from "next/link";
import { useState } from "react";

import {
  generatedViewFixtures,
  type GeneratedViewFixture,
} from "@/openui/generated-view-fixtures";
import { generatedViewLibrary } from "@/openui/generated-view-library";

const streamingFixture = generatedViewFixtures.find(
  (fixture) => fixture.id === "canvas-animation",
);

function StreamingLifecycleFixture() {
  const [isStreaming, setIsStreaming] = useState(true);

  if (!streamingFixture) return null;

  return (
    <article className="mb-6 overflow-hidden rounded-3xl border border-indigo-200 bg-white shadow-sm">
      <header className="flex flex-col gap-4 border-b border-indigo-100 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-950">
            Streaming lifecycle
          </h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            ストリーミング中はiframeを作らず、完了後に最終HTMLで一度だけマウントします。
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsStreaming((current) => !current)}
          className="shrink-0 rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
        >
          {isStreaming ? "生成完了にする" : "ストリーミングに戻す"}
        </button>
      </header>
      <div className="bg-slate-50 p-5 sm:p-7">
        <Renderer
          library={generatedViewLibrary}
          response={streamingFixture.source}
          isStreaming={isStreaming}
        />
      </div>
    </article>
  );
}

function Fixture({ fixture }: { fixture: GeneratedViewFixture }) {
  const [errors, setErrors] = useState<OpenUIError[]>([]);

  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <header className="border-b border-slate-100 px-6 py-5">
        <h2 className="text-lg font-semibold text-slate-950">{fixture.title}</h2>
        <p className="mt-1 text-sm leading-6 text-slate-600">
          {fixture.description}
        </p>
      </header>

      <div className="bg-slate-50 p-5 sm:p-7">
        <Renderer
          library={generatedViewLibrary}
          response={fixture.source}
          isStreaming={false}
          onError={setErrors}
        />
      </div>

      {errors.length ? (
        <div className="border-t border-red-100 bg-red-50 px-6 py-4 text-sm text-red-700">
          <p className="font-semibold">OpenUI parse error</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {errors.map((error, index) => (
              <li key={`${error.code}-${index}`}>{error.message}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <details className="border-t border-slate-100">
        <summary className="cursor-pointer px-6 py-4 text-sm font-medium text-slate-600 hover:bg-slate-50">
          OpenUI Langを表示
        </summary>
        <pre className="overflow-x-auto border-t border-slate-100 bg-slate-950 p-5 text-xs leading-6 text-slate-200">
          <code>{fixture.source}</code>
        </pre>
      </details>
    </article>
  );
}

export default function GeneratedViewGalleryPage() {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">
              GeneratedView diagnostics
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              GeneratedView Gallery
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
              LLMやAPIを使わず、固定fixtureをOpenUI Rendererからsandboxed iframeへ描画します。
            </p>
          </div>

          <Link
            href="/generated"
            className="shrink-0 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:border-slate-400"
          >
            チャットに戻る
          </Link>
        </div>

        <StreamingLifecycleFixture />

        <div className="space-y-6">
          {generatedViewFixtures.map((fixture) => (
            <Fixture key={fixture.id} fixture={fixture} />
          ))}
        </div>
      </div>
    </main>
  );
}
