import type React from "react"
import { Home, Search, Compass, Film, Send, Heart, PlusSquare, Menu, Grid3x3 } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-60 border-r border-border bg-background flex flex-col px-3 py-8 z-50">
      {/* Logo */}
      <div className="mb-10 px-3">
        <h1 className="text-2xl font-semibold tracking-tight" style={{ fontFamily: "cursive" }}>
          Instagram
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        <SidebarItem icon={<Home size={26} />} label="Home" active />
        <SidebarItem icon={<Search size={26} />} label="Search" />
        <SidebarItem icon={<Compass size={26} />} label="Explore" />
        <SidebarItem icon={<Film size={26} />} label="Reels" />
        <SidebarItem icon={<Send size={26} />} label="Messages" badge="1" />
        <SidebarItem icon={<Heart size={26} />} label="Notifications" badge="5" />
        <SidebarItem icon={<PlusSquare size={26} />} label="Create" />
        <SidebarItem
          icon={
            <Avatar className="w-6 h-6">
              <AvatarImage src="/diverse-avatars.png" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
          }
          label="Profile"
        />
      </nav>

      {/* Bottom */}
      <div className="space-y-2">
        <SidebarItem icon={<Menu size={26} />} label="More" />
        <SidebarItem icon={<Grid3x3 size={26} />} label="Also from Meta" />
      </div>
    </aside>
  )
}

function SidebarItem({
  icon,
  label,
  active,
  badge,
}: {
  icon: React.ReactNode
  label: string
  active?: boolean
  badge?: string
}) {
  return (
    <button
      className={`w-full flex items-center gap-4 px-3 py-3 rounded-lg transition-colors relative ${
        active ? "bg-muted" : "hover:bg-muted/50"
      }`}
    >
      <div className="relative">
        {icon}
        {badge && (
          <span className="absolute -top-1 -right-1 bg-destructive text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">
            {badge}
          </span>
        )}
      </div>
      <span className={`text-base ${active ? "font-semibold" : "font-normal"}`}>{label}</span>
    </button>
  )
}
