import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Send } from "lucide-react" // Import the Send component

const suggestions = [
  {
    id: 1,
    username: "jhn.mico_ocpo",
    subtitle: "Followed by bubbly_mica",
    avatar: "/man.jpg",
  },
  {
    id: 2,
    username: "ribo.jenny",
    subtitle: "Following cyriellae",
    avatar: "/diverse-woman-portrait.png",
  },
  {
    id: 3,
    username: "ka_mik25",
    subtitle: "Followed by bubbly_mica",
    avatar: "/young-woman-smiling.png",
  },
  {
    id: 4,
    username: "kin_geraldd",
    subtitle: "Suggested for you",
    avatar: "/diverse-group.png",
  },
  {
    id: 5,
    username: "suesayyy",
    subtitle: "Followed by jimortz_08 + 4 more",
    avatar: "/woman-portrait.png",
  },
]

const footerLinks = [
  "About",
  "Help",
  "Press",
  "API",
  "Jobs",
  "Privacy",
  "Terms",
  "Locations",
  "Language",
  "Meta Verified",
]

export function Suggestions() {
  return (
    <aside className="fixed right-0 top-0 h-screen w-80 py-8 px-6">
      {/* Current User */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Avatar className="w-14 h-14">
            <AvatarImage src="/abstract-profile.png" />
            <AvatarFallback>JM</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold text-sm">ekowimnida</p>
            <p className="text-muted-foreground text-xs">Jericho Mirano Corales</p>
          </div>
        </div>
        <Button variant="link" className="text-primary text-xs font-semibold">
          Switch
        </Button>
      </div>

      {/* Suggestions Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-muted-foreground font-semibold text-sm">Suggested for you</h2>
        <Button variant="link" className="text-foreground text-xs font-semibold p-0 h-auto">
          See All
        </Button>
      </div>

      {/* Suggestions List */}
      <div className="space-y-4 mb-8">
        {suggestions.map((user) => (
          <div key={user.id} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="w-11 h-11">
                <AvatarImage src={user.avatar || "/placeholder.svg"} />
                <AvatarFallback>{user.username.slice(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-sm">{user.username}</p>
                <p className="text-muted-foreground text-xs">{user.subtitle}</p>
              </div>
            </div>
            <Button variant="link" className="text-primary text-xs font-semibold p-0 h-auto">
              Follow
            </Button>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer className="space-y-4">
        <div className="flex flex-wrap gap-x-2 gap-y-1 text-muted-foreground text-xs">
          {footerLinks.map((link, index) => (
            <span key={link}>
              <button className="hover:underline">{link}</button>
              {index < footerLinks.length - 1 && " · "}
            </span>
          ))}
        </div>
        <p className="text-muted-foreground text-xs">© 2025 INSTAGRAM FROM META</p>
      </footer>

      {/* Fixed Messages Button */}
      <div className="fixed bottom-6 right-6">
        <Button
          size="icon"
          className="w-14 h-14 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg relative"
        >
          <Send size={24} />
          <span className="absolute -top-1 -right-1 bg-destructive text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">
            1
          </span>
        </Button>
      </div>
    </aside>
  )
}
