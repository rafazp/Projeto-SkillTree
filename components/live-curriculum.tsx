"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { 
  User, 
  Award, 
  Code2, 
  Brain, 
  Users, 
  MessageSquare,
  ExternalLink,
  Calendar,
  CheckCircle2,
  Github,
  Linkedin,
  Share2
} from "lucide-react"

const profile = {
  name: "Maria Silva",
  title: "Full Stack Developer",
  level: 12,
  totalXP: 4850,
  completedChallenges: 47,
  joinDate: "Janeiro 2024",
}

const hardSkills = [
  { name: "Python", level: 85, verified: true },
  { name: "JavaScript", level: 78, verified: true },
  { name: "React", level: 72, verified: true },
  { name: "SQL", level: 68, verified: true },
  { name: "Django", level: 65, verified: false },
  { name: "AWS", level: 45, verified: false },
]

const softSkills = [
  { name: "Resolução de Problemas", level: 90, icon: Brain },
  { name: "Trabalho em Equipe", level: 85, icon: Users },
  { name: "Comunicação", level: 78, icon: MessageSquare },
]

const projects = [
  {
    name: "API REST de E-commerce",
    description: "API completa com autenticação JWT, carrinho e pagamentos",
    stack: ["Python", "FastAPI", "PostgreSQL", "Redis"],
    validatedAt: "Mar 2024",
    xpEarned: 450,
  },
  {
    name: "Dashboard Analytics",
    description: "Painel interativo de visualização de dados em tempo real",
    stack: ["React", "TypeScript", "Chart.js", "WebSocket"],
    validatedAt: "Fev 2024",
    xpEarned: 380,
  },
  {
    name: "Sistema de Autenticação",
    description: "Microserviço de auth com OAuth2 e verificação 2FA",
    stack: ["Django", "Celery", "Redis", "Docker"],
    validatedAt: "Jan 2024",
    xpEarned: 320,
  },
]

function SkillBar({ name, level, verified }: { name: string; level: number; verified?: boolean }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-zinc-300">{name}</span>
          {verified && (
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          )}
        </div>
        <span className="text-sm text-zinc-500">{level}%</span>
      </div>
      <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-violet-500 to-emerald-500 rounded-full transition-all duration-500"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  )
}

export function LiveCurriculum() {
  return (
    <div className="h-full p-6 overflow-auto">
      {/* Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-zinc-100">Currículo ao Vivo</h2>
          <p className="text-sm text-zinc-500 mt-1">
            Seu perfil público de habilidades verificadas
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="border-zinc-700 text-zinc-400 hover:text-zinc-100">
            <Github className="h-4 w-4 mr-2" />
            GitHub
          </Button>
          <Button variant="outline" size="sm" className="border-zinc-700 text-zinc-400 hover:text-zinc-100">
            <Linkedin className="h-4 w-4 mr-2" />
            LinkedIn
          </Button>
          <Button size="sm" className="bg-violet-600 hover:bg-violet-500 text-white">
            <Share2 className="h-4 w-4 mr-2" />
            Compartilhar
          </Button>
        </div>
      </div>

      {/* Profile Card */}
      <Card className="mb-6 bg-white/5 backdrop-blur-md border-white/10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-violet-500/10 to-emerald-500/10" />
        <CardContent className="relative p-6">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            {/* Avatar */}
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-emerald-500 text-3xl font-bold text-white">
              MS
            </div>
            
            {/* Info */}
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-zinc-100">{profile.name}</h3>
              <p className="text-zinc-400">{profile.title}</p>
              <div className="flex flex-wrap items-center gap-3 mt-3">
                <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/50">
                  Level {profile.level}
                </Badge>
                <Badge variant="outline" className="border-zinc-600 text-zinc-400">
                  <Award className="h-3 w-3 mr-1" />
                  {profile.totalXP.toLocaleString()} XP
                </Badge>
                <Badge variant="outline" className="border-zinc-600 text-zinc-400">
                  <Code2 className="h-3 w-3 mr-1" />
                  {profile.completedChallenges} desafios
                </Badge>
                <Badge variant="outline" className="border-zinc-600 text-zinc-400">
                  <Calendar className="h-3 w-3 mr-1" />
                  Desde {profile.joinDate}
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hard Skills */}
        <Card className="bg-white/5 backdrop-blur-md border-white/10">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-zinc-100 flex items-center gap-2">
              <Code2 className="h-5 w-5 text-cyan-400" />
              Hard Skills
              <Badge variant="outline" className="ml-auto border-emerald-500/50 text-emerald-400 text-xs">
                Verificadas
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {hardSkills.map((skill) => (
              <SkillBar 
                key={skill.name} 
                name={skill.name} 
                level={skill.level} 
                verified={skill.verified}
              />
            ))}
          </CardContent>
        </Card>

        {/* Soft Skills */}
        <Card className="bg-white/5 backdrop-blur-md border-white/10">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-zinc-100 flex items-center gap-2">
              <Brain className="h-5 w-5 text-violet-400" />
              Soft Skills
              <Badge variant="outline" className="ml-auto border-violet-500/50 text-violet-400 text-xs">
                Avaliadas por peers
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {softSkills.map((skill) => {
              const Icon = skill.icon
              return (
                <div key={skill.name} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-violet-400" />
                      <span className="text-sm font-medium text-zinc-300">{skill.name}</span>
                    </div>
                    <span className="text-sm text-zinc-500">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-violet-600 to-violet-400 rounded-full transition-all duration-500"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </CardContent>
        </Card>
      </div>

      {/* Validated Projects */}
      <h3 className="text-lg font-semibold text-zinc-100 mt-8 mb-4 flex items-center gap-2">
        <Award className="h-5 w-5 text-emerald-400" />
        Projetos Validados
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((project) => (
          <Card key={project.name} className="bg-white/5 backdrop-blur-md border-white/10 hover:border-violet-500/30 transition-colors group">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <h4 className="font-semibold text-zinc-100 group-hover:text-violet-400 transition-colors">
                  {project.name}
                </h4>
                <ExternalLink className="h-4 w-4 text-zinc-600 group-hover:text-violet-400 transition-colors" />
              </div>
              <p className="text-sm text-zinc-500 mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.stack.map((tech) => (
                  <Badge 
                    key={tech} 
                    variant="outline" 
                    className="text-xs border-cyan-500/30 bg-cyan-500/10 text-cyan-400"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
              <div className="flex items-center justify-between text-xs text-zinc-500">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                  Validado em {project.validatedAt}
                </span>
                <span className="text-emerald-400 font-medium">
                  +{project.xpEarned} XP
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
