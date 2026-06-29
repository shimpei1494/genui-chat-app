"use client";

import "@openuidev/react-ui/components.css";
import "@openuidev/react-ui/styles/index.css";

import {
  openAIMessageFormat,
  openAIReadableStreamAdapter,
} from "@openuidev/react-headless";
import { FullScreen } from "@openuidev/react-ui";

import {
  generatedViewLibrary,
  generatedViewPromptOptions,
} from "@/openui/generated-view-library";

const systemPrompt = generatedViewLibrary.prompt(generatedViewPromptOptions);

export default function GeneratedViewChatPage() {
  return (
    <div className="h-screen w-screen overflow-hidden">
      <FullScreen
        processMessage={async ({ messages, abortController }) => {
          return fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              systemPrompt,
              messages: openAIMessageFormat.toApi(messages),
            }),
            signal: abortController.signal,
          });
        }}
        streamProtocol={openAIReadableStreamAdapter()}
        componentLibrary={generatedViewLibrary}
        agentName="Generated View Chat"
        welcomeMessage={{
          title: "Generated View Chat",
          description:
            "回答ごとにHTML・CSS・JavaScriptを生成し、隔離されたUIとして表示する実験ページです。",
        }}
        conversationStarters={{
          variant: "long",
          options: [
            {
              displayText: "惑星の公転を直感的に説明して",
              prompt:
                "惑星の公転を、操作できる小さなビジュアルを使って直感的に説明して",
            },
            {
              displayText: "3日間の京都旅行を見やすく整理して",
              prompt:
                "初めて京都へ行く人向けの3日間の旅行プランを、時間帯ごとの流れが分かるUIで提案して",
            },
            {
              displayText: "住宅ローン返済の違いを比較して",
              prompt:
                "3000万円を金利1.5%で借りる場合の、20年返済と35年返済の違いを分かりやすい比較UIで説明して",
            },
          ],
        }}
      />
    </div>
  );
}
