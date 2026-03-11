import { Badge } from "@/components/ui/badge";

const LANGUAGE_COLORS: Record<
  string,
  { bg: string; text: string; dot: string }
> = {
  typescript:  { bg: "bg-blue-50",   text: "text-blue-600",   dot: "bg-blue-500"   },
  javascript:  { bg: "bg-yellow-50", text: "text-yellow-700", dot: "bg-yellow-500" },
  python:      { bg: "bg-green-50",  text: "text-green-700",  dot: "bg-green-500"  },
  rust:        { bg: "bg-orange-50", text: "text-orange-700", dot: "bg-orange-500" },
  go:          { bg: "bg-sky-50",    text: "text-sky-700",    dot: "bg-sky-500"    },
  sql:         { bg: "bg-violet-50", text: "text-violet-700", dot: "bg-violet-500" },
  bash:        { bg: "bg-gray-100",  text: "text-gray-700",   dot: "bg-gray-500"   },
  css:         { bg: "bg-pink-50",   text: "text-pink-700",   dot: "bg-pink-500"   },
  html:        { bg: "bg-red-50",    text: "text-red-700",    dot: "bg-red-500"    },
  java:        { bg: "bg-amber-50",  text: "text-amber-700",  dot: "bg-amber-500"  },
  php:         { bg: "bg-indigo-50", text: "text-indigo-700", dot: "bg-indigo-500" },
  ruby:        { bg: "bg-rose-50",   text: "text-rose-700",   dot: "bg-rose-500"   },
  swift:       { bg: "bg-orange-50", text: "text-orange-700", dot: "bg-orange-500" },
  kotlin:      { bg: "bg-purple-50", text: "text-purple-700", dot: "bg-purple-500" },
  csharp:      { bg: "bg-teal-50",   text: "text-teal-700",   dot: "bg-teal-500"   },
  cpp:         { bg: "bg-blue-50",   text: "text-blue-700",   dot: "bg-blue-500"   },
  c:           { bg: "bg-gray-100",  text: "text-gray-700",   dot: "bg-gray-500"   },
  yaml:        { bg: "bg-lime-50",   text: "text-lime-700",   dot: "bg-lime-500"   },
  json:        { bg: "bg-gray-100",  text: "text-gray-700",   dot: "bg-gray-500"   },
  markdown:    { bg: "bg-gray-100",  text: "text-gray-700",   dot: "bg-gray-400"   },
};

const DEFAULT_COLOR = { bg: "bg-gray-100", text: "text-gray-600", dot: "bg-gray-400" };

interface LanguageBadgeProps {
  language: string;
  className?: string;
}

export function LanguageBadge({ language, className }: LanguageBadgeProps) {
  const colors = LANGUAGE_COLORS[language.toLowerCase()] ?? DEFAULT_COLOR;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-semibold ${colors.bg} ${colors.text} ${className ?? ""}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${colors.dot}`} />
      {language}
    </span>
  );
}

interface VisibilityBadgeProps {
  isPublic: boolean;
}

export function VisibilityBadge({ isPublic }: VisibilityBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={`text-xs px-2 py-0.5 rounded-full font-medium border
        ${isPublic
          ? "border-emerald-200 text-emerald-600 bg-emerald-50"
          : "border-gray-200 text-gray-500 bg-gray-50"
        }`}
    >
      {isPublic ? "Public" : "Private"}
    </Badge>
  );
}