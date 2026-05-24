import { TranslatorChat } from "@/components/translator-chat"
import { CharacterHeader } from "@/components/character-header"

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <CharacterHeader />
      <TranslatorChat />
    </main>
  )
}
