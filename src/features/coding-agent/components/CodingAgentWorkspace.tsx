"use client";

import React, { memo, useState, useCallback, useRef } from "react";

import type {
  ChatMessage,
  GeneratedFile,
  PreviewTab,
} from "../types/coding-agent.type";
import ChatPanel from "./ChatPanel";
import PreviewPanel from "./PreviewPanel";

// ─── Mock response data ─── //

function generateMockResponse(userPrompt: string): {
  message: string;
  html: string;
  files: GeneratedFile[];
} {
  const message = `네, "${userPrompt}" 화면을 만들어볼게요. HTML과 CSS로 기본 구조를 생성했어요. 미리보기에서 확인하고, 수정이 필요하면 말씀해주세요!`;

  const html = `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Generated Page</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Pretendard', -apple-system, sans-serif; background: #fafafa; color: #1a1a1a; }
    .hero { max-width: 800px; margin: 0 auto; padding: 80px 24px; text-align: center; }
    .hero h1 { font-size: 36px; font-weight: 700; line-height: 1.3; margin-bottom: 16px; background: linear-gradient(135deg, #7c3aed, #a78bfa); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .hero p { font-size: 16px; color: #666; line-height: 1.6; margin-bottom: 32px; }
    .cta { display: inline-flex; align-items: center; gap: 8px; padding: 14px 28px; background: #7c3aed; color: white; border: none; border-radius: 12px; font-size: 15px; font-weight: 600; cursor: pointer; transition: background 0.2s; }
    .cta:hover { background: #6d28d9; }
    .features { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; max-width: 800px; margin: 0 auto; padding: 0 24px 80px; }
    .feature-card { background: white; border: 1px solid #e5e7eb; border-radius: 16px; padding: 24px; text-align: left; }
    .feature-card .icon { width: 40px; height: 40px; background: #f3f0ff; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 20px; margin-bottom: 16px; }
    .feature-card h3 { font-size: 16px; font-weight: 600; margin-bottom: 8px; }
    .feature-card p { font-size: 14px; color: #666; line-height: 1.5; }
  </style>
</head>
<body>
  <section class="hero">
    <h1>${userPrompt}</h1>
    <p>AI가 생성한 프로토타입입니다. 채팅으로 수정을 요청해보세요.</p>
    <button class="cta">시작하기 &rarr;</button>
  </section>
  <section class="features">
    <div class="feature-card">
      <div class="icon">🚀</div>
      <h3>빠른 시작</h3>
      <p>몇 초 만에 원하는 화면을 생성하고 바로 수정할 수 있어요.</p>
    </div>
    <div class="feature-card">
      <div class="icon">🎨</div>
      <h3>깔끔한 디자인</h3>
      <p>모던하고 반응형인 디자인을 자동으로 적용해요.</p>
    </div>
    <div class="feature-card">
      <div class="icon">⚡</div>
      <h3>실시간 미리보기</h3>
      <p>코드 변경사항을 실시간으로 확인할 수 있어요.</p>
    </div>
  </section>
</body>
</html>`;

  const files: GeneratedFile[] = [
    {
      id: "app-tsx",
      name: "App.tsx",
      path: "src/App.tsx",
      language: "tsx",
      content: `import { Hero } from './components/Hero';
import { Features } from './components/Features';

export default function App() {
  return (
    <main>
      <Hero title="${userPrompt}" />
      <Features />
    </main>
  );
}`,
    },
    {
      id: "hero-tsx",
      name: "Hero.tsx",
      path: "src/components/Hero.tsx",
      language: "tsx",
      content: `interface HeroProps {
  title: string;
}

export function Hero({ title }: HeroProps) {
  return (
    <section className="hero">
      <h1>{title}</h1>
      <p>AI가 생성한 프로토타입입니다.</p>
      <button className="cta">시작하기 &rarr;</button>
    </section>
  );
}`,
    },
    {
      id: "features-tsx",
      name: "Features.tsx",
      path: "src/components/Features.tsx",
      language: "tsx",
      content: `const FEATURES = [
  { icon: "🚀", title: "빠른 시작", desc: "몇 초 만에 원하는 화면을 생성할 수 있어요." },
  { icon: "🎨", title: "깔끔한 디자인", desc: "모던하고 반응형인 디자인을 적용해요." },
  { icon: "⚡", title: "실시간 미리보기", desc: "코드 변경사항을 실시간으로 확인해요." },
];

export function Features() {
  return (
    <section className="features">
      {FEATURES.map((f) => (
        <div key={f.title} className="feature-card">
          <div className="icon">{f.icon}</div>
          <h3>{f.title}</h3>
          <p>{f.desc}</p>
        </div>
      ))}
    </section>
  );
}`,
    },
    {
      id: "index-html",
      name: "index.html",
      path: "index.html",
      language: "html",
      content: html,
    },
    {
      id: "index-css",
      name: "index.css",
      path: "src/styles/index.css",
      language: "css",
      content: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Pretendard', -apple-system, sans-serif;
  background: #fafafa;
  color: #1a1a1a;
}`,
    },
    {
      id: "theme-css",
      name: "theme.css",
      path: "src/styles/theme.css",
      language: "css",
      content: `:root {
  --primary: #7c3aed;
  --primary-hover: #6d28d9;
  --bg: #fafafa;
  --text: #1a1a1a;
  --text-muted: #666;
  --border: #e5e7eb;
  --radius: 12px;
}`,
    },
    {
      id: "package-json",
      name: "package.json",
      path: "package.json",
      language: "json",
      content: `{
  "name": "generated-app",
  "private": true,
  "version": "0.1.0",
  "scripts": {
    "dev": "vite",
    "build": "vite build"
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  }
}`,
    },
  ];

  return { message, html, files };
}

// ─── Main Workspace ─── //

let messageIdCounter = 0;
function createMessageId(): string {
  messageIdCounter += 1;
  return `msg-${Date.now()}-${messageIdCounter}`;
}

const CodingAgentWorkspace = memo(() => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [previewHtml, setPreviewHtml] = useState("");
  const [files, setFiles] = useState<GeneratedFile[]>([]);
  const [activeTab, setActiveTab] = useState<PreviewTab>("preview");
  const generatingRef = useRef(false);

  const hasContent = files.length > 0;

  const handleSubmit = useCallback(
    (text: string) => {
      if (generatingRef.current) return;

      const userMessage: ChatMessage = {
        id: createMessageId(),
        role: "user",
        content: text,
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, userMessage]);
      setInputValue("");
      setIsGenerating(true);
      generatingRef.current = true;

      // Mock generation with delay
      setTimeout(() => {
        const response = generateMockResponse(text);

        const assistantMessage: ChatMessage = {
          id: createMessageId(),
          role: "assistant",
          content: response.message,
          timestamp: Date.now(),
        };

        setMessages((prev) => [...prev, assistantMessage]);
        setPreviewHtml(response.html);
        setFiles(response.files);
        setActiveTab("preview");
        setIsGenerating(false);
        generatingRef.current = false;
      }, 6000);
    },
    [],
  );

  return (
    <div className="flex h-full w-full">
      {/* Chat Panel - left */}
      <div className="flex w-[480px] shrink-0 flex-col bg-background">
        <ChatPanel
          messages={messages}
          inputValue={inputValue}
          onInputChange={setInputValue}
          onSubmit={handleSubmit}
          isGenerating={isGenerating}
        />
      </div>

      {/* Preview Panel - right */}
      <div className="flex min-w-0 flex-1 flex-col border-l border-border bg-background">
        <PreviewPanel
          activeTab={activeTab}
          onTabChange={setActiveTab}
          previewHtml={previewHtml}
          files={files}
          hasContent={hasContent}
          isGenerating={isGenerating}
        />
      </div>
    </div>
  );
});
CodingAgentWorkspace.displayName = "CodingAgentWorkspace";

export default CodingAgentWorkspace;
