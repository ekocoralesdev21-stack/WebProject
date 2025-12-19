import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

const posts = [
  {
    id: 1,
    username: "abscbnnews",
    verified: true,
    time: "3h",
    image: "/news-shipping-container-boxes.jpg",
    likes: 456,
    comments: 40,
    caption:
      "Bureau of Customs Commissioner Ariel Nepomuceno says an estimated 50,000-130,000 abandoned balikbayan boxes will be... more",
  },
]

export function Feed() {
  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <article key={post.id} className="bg-card border border-border rounded-lg overflow-hidden">
          {/* Post Header */}
          <div className="flex items-center justify-between p-3">
            <div className="flex items-center gap-3">
              <Avatar className="w-8 h-8">
                <AvatarImage src="/generic-news-logo.png" />
                <AvatarFallback>AN</AvatarFallback>
              </Avatar>
              <div className="flex items-center gap-1">
                <span className="text-sm font-semibold">{post.username}</span>
                {post.verified && (
                  <svg className="w-3 h-3 text-primary fill-current" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                  </svg>
                )}
                <span className="text-muted-foreground">•</span>
                <span className="text-sm text-muted-foreground">{post.time}</span>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="text-foreground">
              <MoreHorizontal size={24} />
            </Button>
          </div>

          {/* Post Image */}
          <div className="relative aspect-square bg-muted">
            <img src={post.image || "/placeholder.svg"} alt="Post content" className="w-full h-full object-cover" />
            {/* Carousel indicators */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50" />
            </div>
          </div>

          {/* Post Actions */}
          <div className="p-3 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" className="hover:text-muted-foreground text-foreground">
                  <Heart size={26} />
                </Button>
                <Button variant="ghost" size="icon" className="hover:text-muted-foreground text-foreground">
                  <MessageCircle size={26} />
                </Button>
                <Button variant="ghost" size="icon" className="hover:text-muted-foreground text-foreground">
                  <Send size={26} />
                </Button>
              </div>
              <Button variant="ghost" size="icon" className="hover:text-muted-foreground text-foreground">
                <Bookmark size={26} />
              </Button>
            </div>

            {/* Likes */}
            <div className="font-semibold text-sm">{post.likes} likes</div>

            {/* Caption */}
            <div className="text-sm">
              <span className="font-semibold mr-2">{post.username}</span>
              <span className="text-foreground">{post.caption}</span>
            </div>

            {/* View Comments */}
            <button className="text-sm text-muted-foreground hover:text-foreground">
              View all {post.comments} comments
            </button>
          </div>
        </article>
      ))}
    </div>
  )
}
