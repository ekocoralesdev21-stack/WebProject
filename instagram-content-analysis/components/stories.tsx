import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const stories = [
  { id: 1, username: "dayenbabe", avatar: "/young-woman-smiling.png" },
  { id: 2, username: "jhnmrcls_", avatar: "/man.jpg" },
  { id: 3, username: "bubbly_mi...", avatar: "/outdoor-scene.png" },
  { id: 4, username: "instagram", avatar: "/abstract-logo.png", isOfficial: true },
  { id: 5, username: "kxttrrnx", avatar: "/sunset.jpg" },
  { id: 6, username: "gizguideph", avatar: "/abstract-logo.png" },
]

export function Stories() {
  return (
    <div className="mb-8 bg-card border border-border rounded-lg p-4">
      <div className="flex gap-4 overflow-x-auto scrollbar-hide">
        {stories.map((story) => (
          <button key={story.id} className="flex flex-col items-center gap-1 flex-shrink-0">
            <div className="relative">
              {/* Gradient ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500 p-[2px]">
                <div className="bg-background rounded-full w-full h-full" />
              </div>
              <Avatar className="w-16 h-16 relative ring-2 ring-background">
                <AvatarImage src={story.avatar || "/placeholder.svg"} />
                <AvatarFallback>{story.username.slice(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
            </div>
            <span className="text-xs text-foreground max-w-[64px] truncate">{story.username}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
