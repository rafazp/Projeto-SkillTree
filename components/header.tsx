"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Zap, TreeDeciduous } from "lucide-react"

interface HeaderProps {
  level: number
  currentXP: number
  maxXP: number
  username: string
  avatarUrl?: string
}

export function Header({ level, currentXP, maxXP, username, avatarUrl }: HeaderProps) {
  const xpPercentage = (currentXP / maxXP) * 100

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-zinc-950/80 backdrop-blur-xl">
      <div className="flex h-16 items-center justify-between px-6">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-emerald-500">
            <TreeDeciduous className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">
            <span className="text-violet-400">Skill</span>
            <span className="text-emerald-400">Tree</span>
            <span className="text-zinc-400">.io</span>
          </span>
        </div>

        {/* Right Side - User Info */}
        <div className="flex items-center gap-4">
          {/* XP Progress */}
          <div className="hidden sm:flex flex-col items-end gap-1">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-emerald-400" />
              <span className="text-sm font-medium text-zinc-400">
                {currentXP.toLocaleString()} / {maxXP.toLocaleString()} XP
              </span>
            </div>
            <div className="w-40 h-2 bg-zinc-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full transition-all duration-500 ease-out shadow-[0_0_10px_rgba(52,211,153,0.5)]"
                style={{ width: `${xpPercentage}%` }}
              />
            </div>
          </div>

          {/* Level Badge */}
          <Badge 
            variant="outline" 
            className="border-emerald-500/50 bg-emerald-500/10 text-emerald-400 font-mono text-sm px-3 py-1"
          >
            Lv {level}
          </Badge>

          {/* Avatar */}
          <div className="flex items-center gap-3">
            <Avatar className="h-9 w-9 ring-2 ring-violet-500/50">
              <AvatarImage src={avatarUrl} alt={username} />
              <AvatarFallback className="bg-violet-900 text-violet-200 text-sm font-medium">
                {username.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <span className="hidden md:block text-sm font-medium text-zinc-300">
              {username}
            </span>
          </div>
        </div>
      </div>
    </header>
  )
}
