"use client";

import "@openuidev/react-ui/components.css";
import "@openuidev/react-ui/styles/index.css";

import {
  openAIMessageFormat,
  openAIReadableStreamAdapter,
} from "@openuidev/react-headless";
import { FullScreen } from "@openuidev/react-ui";

import {
  customLibrary,
  customPromptOptions,
} from "@/openui/custom-library";

const systemPrompt = customLibrary.prompt(customPromptOptions);

export default function CustomChatPage() {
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
        componentLibrary={customLibrary}
        agentName="Custom Components Chat"
        welcomeMessage={{
          title: "Custom Components Chat",
          description:
            "質問への回答を、独自のカードコンポーネントで組み立てます。",
        }}
        conversationStarters={{
          variant: "short",
          options: [
            {
              displayText: "学習方法を2案提案して",
              prompt: "TypeScriptの学習方法を2案提案して",
            },
            {
              displayText: "進捗を数値でまとめて",
              prompt:
                "全10件のタスクのうち8件が完了しました。進捗を短くまとめて",
            },
          ],
        }}
      />
    </div>
  );
}
