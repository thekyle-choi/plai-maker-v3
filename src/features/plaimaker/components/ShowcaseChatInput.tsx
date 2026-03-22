"use client";

import { useState, useEffect, useCallback, useRef } from "react";

import { ArrowUp } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import {
  Avatar,
  AvatarImage,
  AvatarFallback,
} from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type AICharacter = {
  id: string;
  name: string;
  role: string;
  roleKo: string;
  profileImage: string;
};

const aiCharacters: AICharacter[] = [
  {
    id: "ally",
    name: "Ally",
    role: "Ideation Coach",
    roleKo: "아이디어 코치",
    profileImage: "/plaimaker/ally.png",
  },
  {
    id: "kyle",
    name: "Kyle",
    role: "Product Manager",
    roleKo: "기획자",
    profileImage: "/plaimaker/kyle.png",
  },
  {
    id: "ian",
    name: "Ian",
    role: "AI Engineer",
    roleKo: "개발자",
    profileImage: "/plaimaker/ian.png",
  },
  {
    id: "heather",
    name: "Heather",
    role: "UX Designer",
    roleKo: "디자이너",
    profileImage: "/plaimaker/heather.png",
  },
];

interface ShowcaseChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (text: string) => void;
  disabled?: boolean;
  className?: string;
}

export function ShowcaseChatInput({
  value,
  onChange,
  onSubmit,
  disabled = false,
  className,
}: ShowcaseChatInputProps) {
  const [placeholderTypewriterText, setPlaceholderTypewriterText] =
    useState("");
  const [currentPlaceholderIndex, setCurrentPlaceholderIndex] = useState(0);

  const placeholderSuffixes = [
    "점포 데이터 리포트를 자동으로 만들고 싶어.",
    "고객 문의를 AI가 대신 답변하도록 설정해줘.",
    "재고 관리를 더 스마트하게 개선하고 싶어.",
  ];

  useEffect(() => {
    let index = 0;
    let isDeleting = false;
    let pauseTimeout: NodeJS.Timeout | null = null;
    const currentSuffix = placeholderSuffixes[currentPlaceholderIndex];

    const timer = setInterval(() => {
      if (!isDeleting) {
        if (index <= currentSuffix.length) {
          setPlaceholderTypewriterText(currentSuffix.slice(0, index));
          index++;
        } else if (!pauseTimeout) {
          pauseTimeout = setTimeout(() => {
            isDeleting = true;
            pauseTimeout = null;
          }, 2000);
        }
      } else {
        if (index > 0) {
          index--;
          setPlaceholderTypewriterText(currentSuffix.slice(0, index));
        } else {
          setCurrentPlaceholderIndex(
            (prev) => (prev + 1) % placeholderSuffixes.length,
          );
          isDeleting = false;
        }
      }
    }, 50);

    return () => {
      clearInterval(timer);
      if (pauseTimeout) clearTimeout(pauseTimeout);
    };
  }, [currentPlaceholderIndex]);

  const handleSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (!value.trim()) return;
      const textToSend = value.trim();
      onChange("");
      onSubmit(textToSend);
    },
    [value, onSubmit, onChange],
  );

  const showcaseTextareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const textarea = showcaseTextareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      const minHeight = 72;
      const maxHeight = 200;
      const newHeight = Math.max(
        minHeight,
        Math.min(textarea.scrollHeight, maxHeight),
      );
      textarea.style.height = `${newHeight}px`;
    }
  }, [value]);

  return (
    <form onSubmit={handleSubmit} className={className}>
      <Card className="border-0 py-0 gap-0 shadow-xl">
        {/* AI Team Avatars header */}
        <CardHeader className="flex flex-row items-center gap-2 border-b p-4">
          <div className="-space-x-2 flex rounded-full bg-background px-2 py-1">
            {aiCharacters.map((char) => (
              <Tooltip key={char.id}>
                <TooltipTrigger asChild>
                  <div>
                    <Avatar
                      className={cn(
                        "size-8 cursor-pointer border-2 border-background bg-background transition-transform hover:z-10 hover:scale-110",
                        char.id === "heather" && "pointer-events-none blur-xs",
                      )}
                    >
                      <AvatarImage src={char.profileImage} alt={char.name} />
                      <AvatarFallback>{char.name[0]}</AvatarFallback>
                    </Avatar>
                  </div>
                </TooltipTrigger>
                <TooltipContent className="max-w-xs">
                  <p className="mb-1 font-semibold">{char.name}</p>
                  <p className="mb-2 text-xs text-gray-300">
                    {char.roleKo} · {char.role}
                  </p>
                  <p className="text-xs leading-relaxed">
                    {char.id === "heather" &&
                      "준비 중이에요. 곧 멋진 디자인으로 찾아뵐게요!"}
                    {char.id === "ian" &&
                      "기획과 디자인을 실제로 작동하는 앱으로 구현합니다"}
                    {char.id === "kyle" &&
                      "필요한 핵심 기능을 제안하고 체계적으로 기획합니다"}
                    {char.id === "ally" &&
                      "문제를 함께 정리하고 다양한 아이디어를 제안합니다"}
                  </p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
          <div className="ml-2 flex items-center gap-1.5">
            <div className="size-1.5 animate-pulse rounded-full bg-green-500" />
            <span className="text-xs text-muted-foreground">
              AI 팀이 대기 중이에요
            </span>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <div className="flex flex-col">
            {/* Textarea Area */}
            <div className="px-6 pb-2 pt-4">
              <Textarea
                ref={showcaseTextareaRef}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onKeyDown={(e) => {
                  if (
                    e.key === "Enter" &&
                    !e.shiftKey &&
                    !e.nativeEvent.isComposing &&
                    !(e.nativeEvent as unknown as { isComposing: boolean })
                      .isComposing
                  ) {
                    e.preventDefault();
                    if (value.trim()) {
                      const textToSend = value.trim();
                      onChange("");
                      onSubmit(textToSend);
                    }
                  }
                }}
                placeholder={`플레이메이커에게 요청해보세요. ${placeholderTypewriterText}`}
                className="w-full resize-none border-none bg-transparent !p-0 shadow-none focus-visible:ring-0 placeholder:text-muted-foreground/50"
                style={{ minHeight: "72px", maxHeight: "200px" }}
                disabled={disabled}
              />
            </div>

            {/* Bottom Controls */}
            <div className="flex items-center justify-between px-4 pb-4">
              <div />
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type="submit"
                    disabled={!value.trim() || disabled}
                    size="icon"
                    className="size-8 rounded-full bg-foreground text-background hover:bg-foreground/90"
                  >
                    <ArrowUp className="size-[18px]" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>전송</TooltipContent>
              </Tooltip>
            </div>
          </div>
        </CardContent>
      </Card>
    </form>
  );
}
