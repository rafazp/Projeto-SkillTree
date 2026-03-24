// components/arena.tsx
"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { 
  Sword, Zap, Play, CheckCircle2, XCircle, Lightbulb,
  Code2, Terminal, Clock, Lock, ChevronRight, Check, TreeDeciduous
} from "lucide-react"
import { cn } from "@/lib/utils"

type ExerciseStatus = "locked" | "available" | "mastered"

// ADICIONADO: Propriedade recebida do page.tsx
interface ArenaProps {
  missionId?: string | null;
}

// BANCO DE DADOS DO MVP: Contém as missões que você mapeou na ementa
const MISSIONS_DB: Record<string, any> = {
  // Missão do Módulo de Lógica (Já vista antes)
  "l2": {
    missionTitle: "Variáveis e Tipos",
    exercises: [
      {
        id: "e4", title: "Criar variáveis (nome, idade)", difficulty: "Iniciante", xpReward: 30, timeLimit: "10 min",
        lore: "A memória do computador é como sua mochila de itens: você precisa dar um 'nome' para cada bolso.",
        description: "Declare duas variáveis: `nome` contendo o nome do seu herói, e `idade` contendo a idade dele.",
        examples: [{ input: "criar_heroi('Arthur', 25)", output: "'O herói Arthur tem 25 anos'", explanation: "Retorne a string formatada." }],
        hints: ["Use f-strings no Python: f'Texto {variavel}'"],
        initialCode: `def criar_heroi(nome: str, idade: int) -> str:\n    pass\n\nprint(criar_heroi("Arthur", 25))`
      },
      {
        id: "e5", title: "Somar dois números", difficulty: "Iniciante", xpReward: 30, timeLimit: "10 min",
        lore: "Você encontrou duas poções de cura em um baú! Combine seus valores mágicos.",
        description: "Crie uma função que recebe dois inteiros e retorna a soma deles.",
        examples: [{ input: "somar_pocoes(15, 20)", output: "35", explanation: "15 + 20 é 35." }],
        hints: ["Use o operador de adição (+)"],
        initialCode: `def somar_pocoes(p1: int, p2: int) -> int:\n    pass`
      },
      {
        id: "e6", title: "Converter tipos (int, str)", difficulty: "Intermediário", xpReward: 50, timeLimit: "15 min",
        lore: "O portão só entende matemática pura. Decifre os números em texto antes de somá-los.",
        description: "Receba duas strings, converta para inteiros e retorne a soma.",
        examples: [{ input: "decifrar('10', '5')", output: "15", explanation: "Converte e soma." }],
        hints: ["A função int() converte texto para número."],
        initialCode: `def decifrar(n1_str: str, n2_str: str) -> int:\n    pass`
      }
    ]
  },
  // Missão do Módulo de Algoritmos Avançados (Fronteira Atual)
  // Missão do Módulo de Algoritmos Avançados (Fronteira Atual)
  "av1": {
    missionTitle: "Funções e Modularização",
    exercises: [
      {
        id: "av_e1", title: "Criar função de soma", difficulty: "Intermediário", xpReward: 40, timeLimit: "15 min",
        lore: "Mestres de algoritmos não repetem feitiços, eles os encapsulam em grimórios chamados Funções.",
        description: "Crie uma função chamada `calcular_dano_total` que recebe o dano base e o multiplicador de crítico, retornando o valor final.",
        examples: [{ input: "calcular_dano_total(50, 2)", output: "100", explanation: "Multiplica o dano base pelo crítico." }],
        hints: ["Use a palavra reservada `def` seguida do nome da função."],
        initialCode: `# Crie a função calcular_dano_total aqui\n\n\n# Teste\n# print(calcular_dano_total(50, 2))`
      },
      {
        id: "av_e2", title: "Função com parâmetros", difficulty: "Avançado", xpReward: 60, timeLimit: "20 min",
        lore: "Diferentes inimigos possuem diferentes resistências. Sua função precisa se adaptar dinamicamente.",
        description: "Altere sua função para aceitar um terceiro parâmetro opcional chamado `resistencia` com valor padrão 0. Subtraia a resistência do dano final.",
        examples: [{ input: "calcular_dano_total(50, 2, 10)", output: "90", explanation: "(50 * 2) - 10" }],
        hints: ["No Python, parâmetros opcionais recebem o valor na própria declaração: `def func(a, b=0):`"],
        initialCode: `def calcular_dano_total(base, critico):\n    return base * critico\n\n# Altere a função acima`
      },
      // ADICIONADO: A Terceira Onda (Desafio Final do Submódulo)
      {
        id: "av_e3", title: "Desafio: calculadora com funções", difficulty: "Expert", xpReward: 100, timeLimit: "30 min",
        lore: "O Grande Mago do conselho exige um artefato versátil, capaz de processar múltiplas magias. É hora de unir seu conhecimento de funções com as antigas estruturas de controle.",
        description: "Crie uma função chamada `calculadora` que receba três parâmetros: dois números (`num1`, `num2`) e uma string `operacao` ('soma', 'subtracao', 'multiplicacao', 'divisao'). A função deve verificar qual operação foi pedida e retornar o resultado correto.",
        examples: [{ input: "calculadora(10, 2, 'divisao')", output: "5.0", explanation: "Executa 10 / 2" }],
        hints: [
          "Use estruturas if / elif / else dentro da sua função para checar o valor da string `operacao`.",
          "Cuidado com a divisão por zero!"
        ],
        initialCode: `def calculadora(num1: float, num2: float, operacao: str) -> float:\n    """\n    Executa a operação matemática escolhida.\n    """\n    # Seu código aqui\n    pass\n\n# Teste\n# print(calculadora(10, 5, 'soma'))`
      }
    ]
  }
}

export function Arena({ missionId }: ArenaProps) {
  // Busca os dados da missão com base no ID recebido da Árvore
  const missionData = missionId ? MISSIONS_DB[missionId] : null;

  const [exercises, setExercises] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [code, setCode] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [output, setOutput] = useState<string | null>(null);
  const [showHints, setShowHints] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // EFEITO: Sempre que o missionId mudar (o usuário clicou em outra missão na árvore)
  // Nós resetamos a Arena inteira para a nova missão.
  useEffect(() => {
    if (missionData) {
      const newExercises = missionData.exercises.map((ex: any, index: number) => ({
        ...ex,
        status: (index === 0 ? "available" : "locked") as ExerciseStatus
      }));
      setExercises(newExercises);
      setCurrentIndex(0);
      setCode(newExercises[0].initialCode);
      setOutput(null);
      setIsSuccess(false);
      setShowHints(false);
    }
  }, [missionId]); // Re-executa quando missionId muda

  // EFEITO: Atualiza o editor quando o aluno muda de Onda
  useEffect(() => {
    if (exercises.length > 0) {
      const current = exercises[currentIndex];
      setCode(current.initialCode);
      setOutput(null);
      setIsSuccess(current.status === "mastered");
      setShowHints(false);
    }
  }, [currentIndex]);

  // Se não houver missão selecionada ou o ID for de uma missão que não codificamos no MVP
  if (!missionData || exercises.length === 0) {
    return (
      <div className="h-full p-6 flex flex-col items-center justify-center text-center">
        <div className="h-24 w-24 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6 shadow-xl">
          <TreeDeciduous className="h-10 w-10 text-zinc-500" />
        </div>
        <h2 className="text-2xl font-bold text-zinc-300 mb-2">A Arena aguarda seu comando</h2>
        <p className="text-zinc-500 max-w-md">
          Você precisa selecionar uma missão na sua <span className="text-emerald-500 font-medium">Skill Tree</span> para entrar em combate. <br/><br/>
          (Dica MVP: Tente selecionar "Variáveis e Tipos" ou "Funções").
        </p>
      </div>
    );
  }

  const currentExercise = exercises[currentIndex];

  const handleRunOrNext = () => {
    if (isSuccess) {
      if (currentIndex < exercises.length - 1) {
        setExercises(prev => {
          const newExercises = [...prev];
          newExercises[currentIndex + 1].status = "available";
          return newExercises;
        });
        setCurrentIndex(prev => prev + 1);
      } else {
        alert("Missão Concluída! Você dominou este Submódulo.");
      }
      return;
    }

    setIsRunning(true);
    setOutput(null);
    
    setTimeout(() => {
      setIsRunning(false);
      setIsSuccess(true);
      setExercises(prev => {
        const newExercises = [...prev];
        newExercises[currentIndex].status = "mastered";
        return newExercises;
      });

      setOutput(`>>> Analisando Algoritmo...

Testes Básicos       → Passou ✓
Verificação de Tipos → Passou ✓

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✨ Algoritmo Validado com Sucesso!
+${currentExercise.xpReward} XP adicionados.`);
    }, 1500);
  }

  return (
    <div className="h-full p-6 overflow-hidden flex flex-col">
      {/* ONDAS */}
      <div className="mb-6 flex gap-3 overflow-x-auto pb-2 shrink-0 hide-scrollbar">
        {exercises.map((ex, idx) => (
          <div
            key={ex.id}
            onClick={() => {
              if (ex.status !== "locked") setCurrentIndex(idx)
            }}
            className={cn(
              "flex items-center gap-3 p-3 px-5 rounded-xl border min-w-[220px] transition-all",
              ex.status === "mastered" 
                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400 cursor-pointer hover:bg-emerald-500/20" 
                : ex.status === "available" 
                  ? (currentIndex === idx 
                      ? "bg-cyan-500/20 border-cyan-500 text-cyan-400 cursor-default shadow-[0_0_15px_rgba(34,211,238,0.2)]" 
                      : "bg-white/5 border-white/20 text-white cursor-pointer hover:bg-white/10") 
                  : "bg-zinc-900/50 border-zinc-800 text-zinc-600 cursor-not-allowed"
            )}
          >
            <div className="flex flex-col">
              <span className="text-[10px] font-bold uppercase tracking-wider opacity-70">Onda {idx + 1}</span>
              <span className="text-sm font-semibold truncate max-w-[140px]">{ex.title}</span>
            </div>
            <div className="ml-auto pl-2">
              {ex.status === "mastered" && <CheckCircle2 className="h-5 w-5" />}
              {ex.status === "available" && currentIndex !== idx && <Play className="h-4 w-4 opacity-50" />}
              {ex.status === "available" && currentIndex === idx && <Terminal className="h-5 w-5" />}
              {ex.status === "locked" && <Lock className="h-4 w-4 opacity-50" />}
            </div>
          </div>
        ))}
      </div>

      {/* CABEÇALHO */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 border border-cyan-500/30 shadow-[0_0_15px_rgba(34,211,238,0.1)]">
            <Sword className="h-6 w-6 text-cyan-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-zinc-100">{currentExercise.title}</h2>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="outline" className="border-yellow-500/50 bg-yellow-500/10 text-yellow-400 text-xs">
                {currentExercise.difficulty}
              </Badge>
              <Badge variant="outline" className="border-emerald-500/50 bg-emerald-500/10 text-emerald-400 text-xs">
                <Zap className="h-3 w-3 mr-1" />
                +{currentExercise.xpReward} XP
              </Badge>
              <Badge variant="outline" className="border-zinc-500/50 bg-zinc-500/10 text-zinc-400 text-xs">
                <Clock className="h-3 w-3 mr-1" />
                {currentExercise.timeLimit}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 min-h-0">
        
        {/* ESQUERDA - LORE E DICAS */}
        <ScrollArea className="h-full pr-4">
          <div className="space-y-4 pb-4">
            <Card className="bg-white/5 backdrop-blur-md border-white/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-violet-400 flex items-center gap-2">
                  <Sword className="h-4 w-4" />
                  Lore do Desafio
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-zinc-400 leading-relaxed italic">
                  &quot;{currentExercise.lore}&quot;
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/5 backdrop-blur-md border-white/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-cyan-400 flex items-center gap-2">
                  <Code2 className="h-4 w-4" />
                  Descrição
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-zinc-300 leading-relaxed whitespace-pre-line">
                  {currentExercise.description}
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/5 backdrop-blur-md border-white/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-emerald-400 flex items-center gap-2">
                  <Terminal className="h-4 w-4" />
                  Exemplos
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {currentExercise.examples.map((example: any, idx: number) => (
                  <div key={idx} className="rounded-lg bg-zinc-900/50 p-3 font-mono text-sm">
                    <div className="flex items-center gap-2 text-zinc-300">
                      <span className="text-cyan-400">{">>>"}</span>
                      <span>{example.input}</span>
                    </div>
                    <div className="text-emerald-400 ml-6">{example.output}</div>
                    <div className="text-xs text-zinc-500 mt-1 ml-6">
                      # {example.explanation}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-white/5 backdrop-blur-md border-white/10">
              <CardHeader className="pb-3">
                <button 
                  onClick={() => setShowHints(!showHints)}
                  className="flex items-center gap-2 text-sm font-medium text-yellow-400 hover:text-yellow-300 transition-colors"
                >
                  <Lightbulb className="h-4 w-4" />
                  Dicas {showHints ? "(clique para esconder)" : "(clique para revelar)"}
                </button>
              </CardHeader>
              {showHints && (
                <CardContent className="space-y-2">
                  {currentExercise.hints.map((hint: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-2 text-sm text-zinc-400">
                      <span className="text-yellow-500 font-bold">{idx + 1}.</span>
                      <span>{hint}</span>
                    </div>
                  ))}
                </CardContent>
              )}
            </Card>
          </div>
        </ScrollArea>

        {/* DIREITA - IDE */}
        <div className="flex flex-col gap-4 h-full">
          <div className="flex-1 flex flex-col rounded-xl bg-zinc-950 border border-zinc-800 overflow-hidden shadow-inner min-h-0">
            <div className="flex items-center justify-between px-4 py-3 bg-zinc-900 border-b border-zinc-800">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-red-500/80" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                  <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-xs text-zinc-500 ml-2 font-mono">solution.py</span>
              </div>
              <Badge variant="outline" className="border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs">
                Python 3.11
              </Badge>
            </div>

            <div className="flex-1 relative">
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                readOnly={isSuccess}
                className={cn(
                  "absolute inset-0 w-full h-full bg-transparent p-4 font-mono text-[13px] leading-relaxed text-zinc-300 resize-none focus:outline-none",
                  isSuccess && "opacity-70"
                )}
                spellCheck={false}
              />
            </div>
          </div>

          {output && (
            <div className="rounded-xl bg-zinc-950 border border-zinc-800 p-4 shrink-0 animate-in fade-in duration-300">
              <div className="flex items-center gap-2 mb-2">
                <Terminal className="h-4 w-4 text-zinc-500" />
                <span className="text-xs text-zinc-500 uppercase tracking-wider font-bold">Output do Servidor</span>
              </div>
              <pre className="font-mono text-sm text-emerald-400 whitespace-pre-wrap">
                {output}
              </pre>
            </div>
          )}

          <Button
            onClick={handleRunOrNext}
            disabled={isRunning}
            className={cn(
              "w-full font-bold text-sm tracking-widest uppercase py-6 shrink-0",
              isSuccess 
                ? "bg-emerald-600 hover:bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]" 
                : "bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:shadow-[0_0_30px_rgba(34,211,238,0.5)]",
              "transition-all duration-300"
            )}
          >
            {isRunning ? (
              <>
                <div className="h-4 w-4 mr-2 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Validando...
              </>
            ) : isSuccess ? (
              currentIndex < exercises.length - 1 ? (
                <>
                  Avançar para a Próxima Onda
                  <ChevronRight className="h-5 w-5 ml-2" />
                </>
              ) : (
                <>
                  <Check className="h-5 w-5 mr-2" />
                  Missão Concluída
                </>
              )
            ) : (
              <>
                <Play className="h-4 w-4 mr-2 fill-current" />
                Executar & Validar Código
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}