import Image from "next/image"
import { Sparkles } from "lucide-react"

export function CharacterHeader() {
  return (
    <header className="w-full bg-card/80 backdrop-blur-sm border-b border-border sticky top-0 z-10">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center gap-4">
        <div className="relative">
          <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary shadow-lg animate-bounce-soft">
            <Image
              src="/anime-assistant.jpg"
              alt="Kotoba-chan"
              width={56}
              height={56}
              className="object-cover w-full h-full"
            />
          </div>
          <div className="absolute -bottom-1 -right-1 bg-secondary rounded-full p-1">
            <Sparkles className="w-3 h-3 text-primary" />
          </div>
        </div>
        
        <div className="flex-1">
          <h1 className="text-xl font-bold text-foreground flex items-center gap-2">
            Kotoba-chan
            <span className="text-xs bg-secondary text-secondary-foreground px-2 py-0.5 rounded-full font-medium">
              AI
            </span>
          </h1>
          <p className="text-sm text-muted-foreground">
            Your friendly word translator & dictionary assistant ✨
          </p>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Online
          </div>
        </div>
      </div>
    </header>
  )
}
