export function TypingIndicator() {
  return (
    <div className="bg-card rounded-2xl rounded-bl-md px-4 py-3 shadow-sm border border-border">
      <div className="flex items-center gap-1">
        <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-typing-dot" />
        <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-typing-dot-delay-1" />
        <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-typing-dot-delay-2" />
      </div>
    </div>
  )
}
