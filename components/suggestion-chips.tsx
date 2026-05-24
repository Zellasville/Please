import { Languages, Heart, Sparkles, BookText, Globe, Lightbulb } from "lucide-react"

const suggestions = [
  { text: "serendipity", icon: Sparkles },
  { text: "こんにちは", icon: Languages },
  { text: "ephemeral", icon: BookText },
  { text: "amor", icon: Heart },
  { text: "wanderlust", icon: Globe },
  { text: "luminous", icon: Lightbulb },
]

interface SuggestionChipsProps {
  onSuggestionClick: (suggestion: string) => void
}

export function SuggestionChips({ onSuggestionClick }: SuggestionChipsProps) {
  return (
    <div className="px-4 pb-4">
      <p className="text-xs text-muted-foreground text-center mb-3">
        Try these words:
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        {suggestions.map((suggestion) => {
          const Icon = suggestion.icon
          return (
            <button
              key={suggestion.text}
              onClick={() => onSuggestionClick(suggestion.text)}
              className="flex items-center gap-2 bg-card hover:bg-secondary/50 border border-border px-4 py-2 rounded-full text-sm text-foreground transition-all hover:scale-105 active:scale-95"
            >
              <Icon className="w-4 h-4 text-muted-foreground" />
              <span>{suggestion.text}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
