import { Sidebar } from "@/components/sidebar"
import { Stories } from "@/components/stories"
import { Feed } from "@/components/feed"
import { Suggestions } from "@/components/suggestions"

export default function Home() {
  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <div className="flex">
        {/* Left Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 ml-60 mr-80">
          <div className="max-w-[630px] mx-auto py-8">
            <Stories />
            <Feed />
          </div>
        </main>

        {/* Right Sidebar */}
        <Suggestions />
      </div>
    </div>
  )
}
