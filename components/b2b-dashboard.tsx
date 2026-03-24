"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { 
  Users, 
  Shield, 
  TrendingUp, 
  AlertTriangle,
  Download,
  Filter,
  Search,
  BarChart3,
  GraduationCap,
  Target
} from "lucide-react"
import { Input } from "@/components/ui/input"

const stats = [
  {
    title: "Estudantes Ativos",
    value: "2,847",
    change: "+12%",
    changeType: "positive",
    icon: Users,
    color: "cyan",
  },
  {
    title: "Evasões Prevenidas",
    value: "156",
    change: "+28%",
    changeType: "positive",
    icon: Shield,
    color: "emerald",
  },
  {
    title: "Nível Médio de Algoritmos",
    value: "7.4",
    change: "+0.8",
    changeType: "positive",
    icon: TrendingUp,
    color: "violet",
  },
]

const students = [
  {
    id: 1,
    name: "João Pedro Santos",
    email: "joao.santos@uni.edu",
    level: 14,
    xp: 5420,
    completedChallenges: 52,
    lastActivity: "2h atrás",
    risk: "low",
  },
  {
    id: 2,
    name: "Ana Carolina Lima",
    email: "ana.lima@uni.edu",
    level: 11,
    xp: 4180,
    completedChallenges: 38,
    lastActivity: "1d atrás",
    risk: "medium",
  },
  {
    id: 3,
    name: "Lucas Oliveira",
    email: "lucas.oliveira@uni.edu",
    level: 8,
    xp: 2950,
    completedChallenges: 25,
    lastActivity: "5d atrás",
    risk: "high",
  },
  {
    id: 4,
    name: "Mariana Costa",
    email: "mariana.costa@uni.edu",
    level: 16,
    xp: 6780,
    completedChallenges: 64,
    lastActivity: "30min atrás",
    risk: "low",
  },
  {
    id: 5,
    name: "Pedro Henrique",
    email: "pedro.henrique@uni.edu",
    level: 9,
    xp: 3200,
    completedChallenges: 28,
    lastActivity: "3d atrás",
    risk: "medium",
  },
  {
    id: 6,
    name: "Isabela Ferreira",
    email: "isabela.ferreira@uni.edu",
    level: 6,
    xp: 1850,
    completedChallenges: 15,
    lastActivity: "7d atrás",
    risk: "high",
  },
]

function RiskBadge({ risk }: { risk: string }) {
  const styles = {
    low: "bg-emerald-500/20 text-emerald-400 border-emerald-500/50",
    medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/50",
    high: "bg-red-500/20 text-red-400 border-red-500/50",
  }

  const labels = {
    low: "Seguro",
    medium: "Atenção",
    high: "Alto Risco",
  }

  return (
    <Badge variant="outline" className={styles[risk as keyof typeof styles]}>
      {labels[risk as keyof typeof labels]}
    </Badge>
  )
}

export function B2BDashboard() {
  return (
    <div className="h-full p-6 overflow-auto">
      {/* Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <GraduationCap className="h-6 w-6 text-violet-400" />
            <h2 className="text-2xl font-bold text-zinc-100">Painel Institucional</h2>
          </div>
          <p className="text-sm text-zinc-500 mt-1">
            Universidade Federal de Tecnologia - Ciência da Computação
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="border-zinc-700 text-zinc-400 hover:text-zinc-100">
            <Download className="h-4 w-4 mr-2" />
            Exportar Relatório
          </Button>
          <Button size="sm" className="bg-violet-600 hover:bg-violet-500 text-white">
            <BarChart3 className="h-4 w-4 mr-2" />
            Analytics Avançado
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          const colorClasses = {
            cyan: "from-cyan-500/20 to-cyan-500/5 border-cyan-500/30 text-cyan-400",
            emerald: "from-emerald-500/20 to-emerald-500/5 border-emerald-500/30 text-emerald-400",
            violet: "from-violet-500/20 to-violet-500/5 border-violet-500/30 text-violet-400",
          }
          return (
            <Card 
              key={stat.title} 
              className={`bg-gradient-to-br ${colorClasses[stat.color as keyof typeof colorClasses]} backdrop-blur-md border`}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-zinc-400">{stat.title}</p>
                    <p className="text-3xl font-bold text-zinc-100 mt-1">{stat.value}</p>
                    <p className={`text-sm mt-1 ${stat.changeType === 'positive' ? 'text-emerald-400' : 'text-red-400'}`}>
                      {stat.change} vs. mês anterior
                    </p>
                  </div>
                  <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10`}>
                    <Icon className={`h-7 w-7 ${colorClasses[stat.color as keyof typeof colorClasses].split(' ').pop()}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Alert Card */}
      <Card className="mb-6 bg-red-500/10 backdrop-blur-md border-red-500/30">
        <CardContent className="p-4 flex items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/20">
            <AlertTriangle className="h-5 w-5 text-red-400" />
          </div>
          <div className="flex-1">
            <p className="font-medium text-red-400">Alerta de Retenção</p>
            <p className="text-sm text-zinc-400">
              3 estudantes não acessam a plataforma há mais de 5 dias. Intervenção recomendada.
            </p>
          </div>
          <Button size="sm" variant="outline" className="border-red-500/50 text-red-400 hover:bg-red-500/20 hover:text-red-300">
            <Target className="h-4 w-4 mr-2" />
            Ver Detalhes
          </Button>
        </CardContent>
      </Card>

      {/* Students Table */}
      <Card className="bg-white/5 backdrop-blur-md border-white/10">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <CardTitle className="text-lg font-semibold text-zinc-100 flex items-center gap-2">
              <Users className="h-5 w-5 text-cyan-400" />
              Estudantes Matriculados
            </CardTitle>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                <Input 
                  placeholder="Buscar estudante..." 
                  className="pl-9 w-64 bg-zinc-800/50 border-zinc-700 text-zinc-300 placeholder:text-zinc-500"
                />
              </div>
              <Button variant="outline" size="icon" className="border-zinc-700 text-zinc-400">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-xl border border-zinc-800 overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="border-zinc-800 hover:bg-transparent">
                  <TableHead className="text-zinc-400">Estudante</TableHead>
                  <TableHead className="text-zinc-400 text-center">Nível</TableHead>
                  <TableHead className="text-zinc-400 text-center">XP</TableHead>
                  <TableHead className="text-zinc-400 text-center">Desafios</TableHead>
                  <TableHead className="text-zinc-400">Última Atividade</TableHead>
                  <TableHead className="text-zinc-400 text-center">Risco de Evasão</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.map((student) => (
                  <TableRow 
                    key={student.id} 
                    className="border-zinc-800 hover:bg-white/5 transition-colors"
                  >
                    <TableCell>
                      <div>
                        <p className="font-medium text-zinc-200">{student.name}</p>
                        <p className="text-sm text-zinc-500">{student.email}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge className="bg-violet-500/20 text-violet-400 border-violet-500/50">
                        Lv {student.level}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className="font-mono text-emerald-400">{student.xp.toLocaleString()}</span>
                    </TableCell>
                    <TableCell className="text-center text-zinc-400">
                      {student.completedChallenges}
                    </TableCell>
                    <TableCell className="text-zinc-400">
                      {student.lastActivity}
                    </TableCell>
                    <TableCell className="text-center">
                      <RiskBadge risk={student.risk} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
