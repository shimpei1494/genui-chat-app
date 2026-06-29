"use client";

import { Renderer, type OpenUIError } from "@openuidev/react-lang";
import Link from "next/link";
import { useState } from "react";

import { customLibrary } from "@/openui/custom-library";
import {
  openuiGalleryFixtures,
  type OpenUIGalleryFixture,
} from "@/openui/fixtures";

function FixturePreview({ fixture }: { fixture: OpenUIGalleryFixture }) {
  const [errors, setErrors] = useState<OpenUIError[]>([]);

  return (
    <article
      id={fixture.id}
      className="scroll-mt-6 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
    >
      <header className="border-b border-slate-100 px-6 py-5 sm:px-8">
        <h2 className="text-lg font-semibold text-slate-950">{fixture.title}</h2>
        <p className="mt-1 text-sm leading-6 text-slate-600">
          {fixture.description}
        </p>
      </header>

      <div className="bg-slate-50/70 px-6 py-7 sm:px-8">
        <Renderer
          library={customLibrary}
          response={fixture.source}
          isStreaming={false}
          onError={setErrors}
        />
      </div>

      {errors.length ? (
        <div className="border-t border-red-100 bg-red-50 px-6 py-4 text-sm text-red-700 sm:px-8">
          <p className="font-semibold">OpenUI parse error</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {errors.map((error, index) => (
              <li key={`${error.code}-${index}`}>{error.message}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <details className="group border-t border-slate-100">
        <summary className="cursor-pointer px-6 py-4 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-950 sm:px-8">
          OpenUI Langを表示
        </summary>
        <pre className="overflow-x-auto border-t border-slate-100 bg-slate-950 p-5 text-xs leading-6 text-slate-200 sm:px-8">
          <code>{fixture.source}</code>
        </pre>
      </details>
    </article>
  );
}

export default function CustomComponentGalleryPage() {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">
              OpenUI component catalog
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Custom Components Gallery
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
              固定のOpenUI LangをRendererで描画しています。LLMやチャットAPIを使わず、コンポーネントの見た目とスキーマの接続を確認できます。
            </p>
          </div>

          <Link
            href="/custom"
            className="shrink-0 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:border-slate-400 hover:text-slate-950"
          >
            チャットに戻る
          </Link>
        </div>

        <nav
          aria-label="Gallery sections"
          className="mb-8 flex flex-wrap gap-2"
        >
          {openuiGalleryFixtures.map((fixture) => (
            <a
              key={fixture.id}
              href={`#${fixture.id}`}
              className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-slate-600 ring-1 ring-slate-200 transition-colors hover:text-indigo-700 hover:ring-indigo-200"
            >
              {fixture.title}
            </a>
          ))}
        </nav>

        <div className="space-y-6">
          {openuiGalleryFixtures.map((fixture) => (
            <FixturePreview key={fixture.id} fixture={fixture} />
          ))}
        </div>
      </div>
    </main>
  );
}
