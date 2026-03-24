"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { SkillTree } from "@/components/skill-tree"
import { Arena } from "@/components/arena"
import { LiveCurriculum } from "@/components/live-curriculum"
import { B2BDashboard } from "@/components/b2b-dashboard"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TreeDeciduous, Swords, FileUser, Building2 } from "lucide-react"

export default function Home() {
  const [activeTab, setActiveTab] = useState("hub")
  const [activeMissionId, setActiveMissionId] = useState<string | null>(null)
  
  // Estado de progresso global sincronizado com LocalStorage
  const [completedQuests, setCompletedQuests] = useState<string[]>([])

  // Carrega o progresso salvo ao iniciar
  useEffect(() => {
    const saved = localStorage.getItem("skilltree_progress")
    if (saved) {
      setCompletedQuests(JSON.parse(saved))
    }
  }, [])

  // Função para salvar progresso de uma quest/submódulo
  const handleCompleteQuest = (questId: string) => {
    setCompletedQuests((prev) => {
      if (prev.includes(questId)) return prev
      const newProgress = [...prev, questId]
      localStorage.setItem("skilltree_progress", JSON.stringify(newProgress))
      return newProgress
    })
  }

  const handleNavigateToArena = (missionId: string) => {
    setActiveMissionId(missionId)
    setActiveTab("arena")
  }

  const handleBackToHub = () => {
    setActiveTab("hub")
  }

  return (
    <div className="flex min-h-screen flex-col bg-zinc-950 text-zinc-100">
      <Header 
        level={12}
        currentXP={4850}
        maxXP={6000}
        username="Maria Silva"
      />

      <main className="flex-1 flex flex-col">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
          <div className="border-b border-white/10 bg-zinc-900/50 backdrop-blur-sm">
            <div className="px-6">
              <TabsList className="h-14 w-full justify-start gap-1 bg-transparent p-0">
                <TabsTrigger value="hub" className="relative h-14 rounded-none border-b-2 border-transparent px-4 data-[state=active]:border-violet-500 data-[state=active]:text-violet-400 text-zinc-500 transition-colors">
                  <TreeDeciduous className="h-4 w-4 mr-2" />
                  <span>Player Hub</span>
                </TabsTrigger>
                <TabsTrigger value="arena" className="relative h-14 rounded-none border-b-2 border-transparent px-4 data-[state=active]:border-cyan-500 data-[state=active]:text-cyan-400 text-zinc-500 transition-colors">
                  <Swords className="h-4 w-4 mr-2" />
                  <span>The Arena</span>
                </TabsTrigger>
                <TabsTrigger value="curriculum" className="relative h-14 rounded-none border-b-2 border-transparent px-4 data-[state=active]:border-emerald-500 data-[state=active]:text-emerald-400 text-zinc-500 transition-colors">
                  <FileUser className="h-4 w-4 mr-2" />
                  <span>Live Curriculum</span>
                </TabsTrigger>
                <TabsTrigger value="b2b" className="relative h-14 rounded-none border-b-2 border-transparent px-4 data-[state=active]:border-violet-500 data-[state=active]:text-violet-400 text-zinc-500 transition-colors">
                  <Building2 className="h-4 w-4 mr-2" />
                  <span>B2B Dashboard</span>
                </TabsTrigger>
              </TabsList>
            </div>
          </div>

          <div className="flex-1 overflow-hidden">
            <TabsContent value="hub" className="m-0 h-full">
              <SkillTree 
                onNavigateToArena={handleNavigateToArena} 
                completedQuests={completedQuests}
              />
            </TabsContent>
            <TabsContent value="arena" className="m-0 h-full">
              <Arena 
                missionId={activeMissionId} 
                onCompleteMission={handleCompleteQuest}
                onBackToHub={handleBackToHub}
              />
            </TabsContent>
            <TabsContent value="curriculum" className="m-0 h-full">
              <LiveCurriculum />
            </TabsContent>
            <TabsContent value="b2b" className="m-0 h-full">
              <B2BDashboard />
            </TabsContent>
          </div>
        </Tabs>
      </main>
    </div>
  )
}