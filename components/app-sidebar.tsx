'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  MessageSquare, 
  Target, 
  Calendar, 
  LayoutDashboard, 
  Settings,
  BookOpen,
  Zap,
  Dna,
  Crosshair,
  Clock,
  X,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { useUserStore } from '@/lib/store'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'

const mainNavItems = [
  {
    title: 'Chat',
    href: '/chat',
    icon: MessageSquare,
    description: 'Talk with J.A.R.V.I.S.',
  },
  {
    title: 'Focus',
    href: '/focus',
    icon: Crosshair,
    description: 'One thing at a time',
  },
  {
    title: 'DSA Tracker',
    href: '/dsa',
    icon: BookOpen,
    description: 'Track your problems',
  },
  {
    title: 'Goals',
    href: '/goals',
    icon: Target,
    description: 'Manage your goals',
  },
  {
    title: 'Exams',
    href: '/exams',
    icon: Calendar,
    description: 'Exam schedule',
  },
]

const secondaryNavItems = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    title: 'Settings',
    href: '/settings',
    icon: Settings,
  },
]

const moodColors = {
  overwhelmed: '#b54b4b',
  driven: '#4a7c59',
  anxious: '#8b7a3a',
  focused: '#c8a96e',
  neutral: 'var(--muted-foreground)',
}

const moodBehaviorText = {
  overwhelmed: 'Keeping it simple.',
  driven: 'Going deep today.',
  anxious: 'Starting with the feeling.',
  focused: 'Staying out of the way.',
  neutral: 'Reading the room.',
}

const moodLabels = {
  overwhelmed: 'Overwhelmed',
  driven: 'Driven',
  anxious: 'Anxious',
  focused: 'Focused',
  neutral: 'Neutral',
}

const energyLevels = {
  high: { value: 100, label: 'High' },
  moderate: { value: 55, label: 'Moderate' },
  low: { value: 20, label: 'Low' },
}

const energyBarConfig = {
  high: [true, true, true],
  moderate: [true, true, false],
  low: [true, false, false],
}

export function AppSidebar() {
  const pathname = usePathname()
  const user = useUserStore((state) => state.user)
  const [isObserverOpen, setIsObserverOpen] = useState(false)

  const characterDNA = user?.characterDNA

  return (
    <Sidebar className="border-r border-border/50">
      <SidebarHeader className="border-b border-border/50 p-4">
        <Link href="/chat" className="flex items-center gap-3">
          <div className="relative flex items-center justify-center">
            <Zap 
              className="h-4.5 w-4.5 text-primary" 
              style={{
                filter: 'drop-shadow(0 0 6px rgba(200,169,110,0.4))'
              }}
            />
          </div>
          <div>
            <h1 className="font-serif text-lg tracking-wider text-primary">
              J.A.R.V.I.S.
            </h1>
            <p className="font-mono text-[9px] tracking-[0.15em] uppercase text-muted-foreground/50">AI Study Companion</p>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="h-[1px] bg-border/30 border-0 p-0" />
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNavItems.map((item) => {
                const isActive = pathname === item.href
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      tooltip={item.description}
                      className={cn(
                        'transition-transform duration-150',
                        isActive 
                          ? 'border-l-2 border-primary bg-transparent text-primary' 
                          : 'text-muted-foreground hover:text-foreground hover:translate-x-0.5'
                      )}
                    >
                      <Link href={item.href}>
                        <item.icon className={isActive ? 'text-primary' : ''} />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="h-[1px] bg-border/30 border-0 p-0" />
          <SidebarGroupContent>
            <SidebarMenu>
              {secondaryNavItems.map((item) => {
                const isActive = pathname === item.href
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      className={cn(
                        'transition-transform duration-150',
                        isActive 
                          ? 'border-l-2 border-primary bg-transparent text-primary' 
                          : 'text-muted-foreground hover:text-foreground hover:translate-x-0.5'
                      )}
                    >
                      <Link href={item.href}>
                        <item.icon className={isActive ? 'text-primary' : ''} />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* DNA Button */}
        <div className="px-3 mt-auto flex justify-center">
          <Sheet open={isObserverOpen} onOpenChange={setIsObserverOpen}>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <SheetTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className={cn(
                        'h-8 w-8 transition-all duration-200',
                        isObserverOpen
                          ? 'text-primary'
                          : 'text-muted-foreground/50 hover:text-muted-foreground'
                      )}
                      style={isObserverOpen ? {
                        filter: 'drop-shadow(0 0 6px rgba(200,169,110,0.4))'
                      } : {}}
                    >
                      <Dna className="h-4 w-4" />
                    </Button>
                  </SheetTrigger>
                </TooltipTrigger>
                <TooltipContent side="top" className="text-xs">
                  Character Profile
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            <SheetContent side="right" className="glass-panel border-border/50 w-80 p-0">
              {/* Close button */}
              <div className="absolute top-3 right-3 z-50">
                <button
                  onClick={() => setIsObserverOpen(false)}
                  className="w-6 h-6 flex items-center justify-center hover:text-primary transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>

              {/* Panel header */}
              <div className="p-5 border-b border-border/30">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <h2 className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                    JARVIS knows you
                  </h2>
                </div>
                <div className="h-[1px] bg-border/30" />
              </div>

              {characterDNA ? (
                <AnimatePresence>
                  <motion.div
                    initial={{ opacity: 0, x: 20, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, x: 20, filter: 'blur(4px)' }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="p-5 space-y-5"
                  >
                    {/* Updated timestamp */}
                    {characterDNA.lastUpdated && (
                      <p className="font-mono text-[10px] text-muted-foreground/40">
                        Updated {getMinutesAgo(characterDNA.lastUpdated)} min ago
                      </p>
                    )}

                    {/* STATE - Mood section */}
                    <div className="space-y-1.5">
                      <p className="font-mono text-[9px] tracking-[0.25em] uppercase text-muted-foreground/50">State</p>
                      <p 
                        className="font-serif text-3xl font-normal"
                        style={{ color: moodColors[characterDNA.currentMood] }}
                      >
                        {moodLabels[characterDNA.currentMood]}
                      </p>
                      <p className="text-xs text-muted-foreground/60 italic">
                        {moodBehaviorText[characterDNA.currentMood]}
                      </p>
                    </div>

                    {/* ENERGY section */}
                    <div className="space-y-2">
                      <p className="font-mono text-[9px] tracking-[0.25em] uppercase text-muted-foreground/50">Energy</p>
                      <div className="flex items-center gap-3">
                        <div className="flex gap-0.75">
                          {energyBarConfig[characterDNA.energyLevel].map((isActive, i) => (
                            <div
                              key={i}
                              className={cn(
                                'rounded-full transition-colors',
                                isActive ? 'bg-primary' : 'bg-border',
                                i === 0 && 'w-1 h-3',
                                i === 1 && 'w-1 h-4.5',
                                i === 2 && 'w-1 h-6'
                              )}
                            />
                          ))}
                        </div>
                        <span className="font-mono text-xs text-muted-foreground">
                          {energyLevels[characterDNA.energyLevel].label}
                        </span>
                      </div>
                    </div>

                    {/* FOCUS WINDOW section */}
                    <div className="space-y-1.5">
                      <p className="font-mono text-[9px] tracking-[0.25em] uppercase text-muted-foreground/50">Focus Window</p>
                      <div className="flex items-center gap-2 font-mono text-sm text-foreground/80">
                        <Clock className="w-2.5 h-2.5 text-muted-foreground/40" />
                        <span>{characterDNA.focusWindow || '— unknown'}</span>
                      </div>
                    </div>

                    {/* TENDS TO AVOID section */}
                    <div className="space-y-2">
                      <p className="font-mono text-[9px] tracking-[0.25em] uppercase text-muted-foreground/50">Tends to Avoid</p>
                      {characterDNA.avoidancePatterns && characterDNA.avoidancePatterns.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                          {characterDNA.avoidancePatterns.map((pattern, i) => (
                            <div 
                              key={i}
                              className="bg-destructive/8 border border-destructive/20 rounded-full px-2 py-0.5 font-mono text-[10px] text-destructive/70 flex items-center gap-1"
                            >
                              <span>—</span>
                              <span>{pattern}</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-muted-foreground/30 italic">None detected yet</p>
                      )}
                    </div>

                    {/* PROFILE - Dominant trait section */}
                    <div className="space-y-1.5">
                      <p className="font-mono text-[9px] tracking-[0.25em] uppercase text-muted-foreground/50">Profile</p>
                      {characterDNA.dominantTrait ? (
                        <div className="border-l border-primary/30 pl-3">
                          <p className="font-serif text-sm text-foreground/70 italic leading-relaxed">
                            {characterDNA.dominantTrait}
                          </p>
                        </div>
                      ) : (
                        <p className="text-xs text-muted-foreground/30">Still learning who you are.</p>
                      )}
                    </div>

                    {/* DRIVEN BY section */}
                    {characterDNA.coreMotivation && (
                      <div className="space-y-1.5">
                        <p className="font-mono text-[9px] tracking-[0.25em] uppercase text-muted-foreground/50">Driven by</p>
                        <p className="text-xs text-muted-foreground/70">
                          {characterDNA.coreMotivation}
                        </p>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              ) : (
                <div className="p-5 text-center space-y-4 mt-8">
                  <p className="text-sm text-muted-foreground">
                    Complete onboarding to unlock your profile
                  </p>
                  <Link href="/">
                    <Button variant="outline" className="border-primary/30">
                      Start Onboarding
                    </Button>
                  </Link>
                </div>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </SidebarContent>

      <SidebarFooter className="border-t border-border/50 p-4">
        {user ? (
          <div className="flex items-center gap-3">
            <div className="relative">
              <Avatar className="h-9 w-9 border border-primary/30">
                <AvatarFallback className="bg-primary/10 text-primary text-sm">
                  {user.name.split(' ').map((n) => n[0]).join('').toUpperCase()}
                </AvatarFallback>
              </Avatar>
              {user.characterDNA && (
                <div
                  className="absolute bottom-0 right-0 w-1.5 h-1.5 rounded-full ring-1 ring-background"
                  style={{
                    backgroundColor: moodColors[user.characterDNA.currentMood]
                  }}
                />
              )}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-foreground">{user.name}</span>
              <span className="font-mono text-[10px] text-muted-foreground/60 tracking-wide">
                {user.branch} – Sem {user.semester}
              </span>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3 opacity-50">
            <Avatar className="h-9 w-9">
              <AvatarFallback className="bg-muted">?</AvatarFallback>
            </Avatar>
            <span className="text-sm text-muted-foreground">Not signed in</span>
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  )
}

function getMinutesAgo(lastUpdated: string): number {
  const now = new Date()
  const updated = new Date(lastUpdated)
  const diffMs = now.getTime() - updated.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  return Math.max(0, diffMins) || 0
}
