// skill-tree.jsx
"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { 
  Lock, Check, Sparkles, Zap, Sword, Shield, 
  Terminal, Layout, Home, Swords, FileUser, ChevronRight, ChevronDown, ChevronUp 
} from "lucide-react"
import { cn } from "@/lib/utils"

type SkillStatus = "locked" | "available" | "mastered"
type SkillType = "major" | "minor"
type QuestStatus = "locked" | "available" | "mastered"

// ADICIONADO: Interface para os Exercícios (Sublista)
interface Exercise {
  id: string;
  title: string;
  status: QuestStatus;
}

// ALTERADO: A Missão (Quest) agora possui um array de exercícios
interface Quest {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  status: QuestStatus;
  exercises: Exercise[];
}

interface Boss {
  title: string;
  description: string;
  status: QuestStatus;
}

interface Skill {
  id: string
  name: string
  status: SkillStatus
  type: SkillType
  xpReward: number
  position: { x: number; y: number }
  connections: string[]
  quests: Quest[]
  boss: Boss
}

// ALTERADO: Injeção dos dados REAIS fornecidos por você
const skillsData: Skill[] = [
  { 
    id: "logic", name: "Lógica Básica", status: "mastered", type: "major", xpReward: 100, position: { x: 50, y: 95 }, connections: ["algorithms"],
    quests: [
      { id: "l1", title: "Introdução à lógica", description: "O pensamento algorítmico", xpReward: 20, status: "mastered",
        exercises: [
          { id: "e1", title: "Ordenar passos (ex: fazer café)", status: "mastered" },
          { id: "e2", title: "Identificar erro em algoritmo simples", status: "mastered" },
          { id: "e3", title: "Criar algoritmo em português", status: "mastered" },
        ]
      },
      { id: "l2", title: "Variáveis e tipos", description: "Armazenando dados na memória", xpReward: 30, status: "mastered",
        exercises: [
          { id: "e4", title: "Criar variáveis (nome, idade)", status: "mastered" },
          { id: "e5", title: "Somar dois números", status: "mastered" },
          { id: "e6", title: "Converter tipos (int, str)", status: "mastered" },
          { id: "e6_1", title: "Desafio: calcular idade futura", status: "mastered" },
        ]
      },
      { id: "l3", title: "Entrada e saída", description: "Interagindo com o usuário", xpReward: 20, status: "mastered",
        exercises: [
          { id: "e7", title: "Ler nome e exibir mensagem", status: "mastered" },
          { id: "e8", title: "Ler 2 números e mostrar soma", status: "mastered" },
          { id: "e9", title: "Desafio: calculadora simples", status: "mastered" },
        ]
      },
      { id: "l4", title: "Operadores", description: "Matemáticos e de Comparação", xpReward: 30, status: "mastered",
        exercises: [
          { id: "e10", title: "Operações matemáticas", status: "mastered" },
          { id: "e11", title: "Comparar números", status: "mastered" },
          { id: "e12", title: "Desafio: verificar maior/menor", status: "mastered" },
        ]
      },
      { id: "l5", title: "Condicionais", description: "Tomada de decisão", xpReward: 40, status: "mastered",
        exercises: [
          { id: "e13", title: "Par ou ímpar", status: "mastered" },
          { id: "e14", title: "Aprovado/reprovado", status: "mastered" },
          { id: "e14_1", title: "Sistema de login simples", status: "mastered" },
          { id: "e15", title: "Desafio: classificação (criança, adulto)", status: "mastered" },
        ]
      }
    ],
    boss: { title: "Exercícios Básicos (Checkpoint)", description: "Calculadora completa, sistema de notas e menu interativo.", status: "mastered" }
  },

  // ---------------------------------------------------------
  // 2. TRONCO CENTRAL: ESTRUTURAS DE CONTROLE
  // ---------------------------------------------------------
  { 
    id: "algorithms", name: "Estruturas de Controle", status: "mastered", type: "major", xpReward: 150, position: { x: 50, y: 75 }, connections: ["git"],
    quests: [
      { id: "a1", title: "if / elif / else", description: "Condicionais avançadas", xpReward: 40, status: "mastered",
        exercises: [
          { id: "e16", title: "Sistema de desconto por faixa", status: "mastered" },
          { id: "e17", title: "Classificação de IMC", status: "mastered" },
          { id: "e18", title: "Desafio: sistema de notas com conceito", status: "mastered" },
        ]
      },
      { id: "a2", title: "Laço for", description: "Repetições contadas", xpReward: 50, status: "available",
        exercises: [
          { id: "e19", title: "Contagem 1-10", status: "mastered" },
          { id: "e20", title: "Soma de números", status: "available" },
          { id: "e21", title: "Desafio: tabuada completa", status: "locked" },
        ]
      },
      { id: "a3", title: "Laço while", description: "Loops com condição", xpReward: 40, status: "locked",
        exercises: [
          { id: "e22", title: "Loop até condição parar", status: "locked" },
          { id: "e23", title: "Senha correta", status: "locked" },
          { id: "e24", title: "Desafio: menu interativo infinito", status: "locked" },
        ]
      },
      { id: "a4", title: "break / continue", description: "Controle de fluxo", xpReward: 30, status: "locked",
        exercises: [
          { id: "e25", title: "Parar loop com condição", status: "locked" },
          { id: "e26", title: "Pular números específicos", status: "locked" },
          { id: "e27", title: "Desafio: filtrar números válidos", status: "locked" },
        ]
      },
      { id: "a5", title: "Loops aninhados", description: "Loops dentro de loops", xpReward: 50, status: "locked",
        exercises: [
          { id: "e28", title: "Tabela de multiplicação", status: "locked" },
          { id: "e29", title: "Desenhar padrões (*, #)", status: "locked" },
          { id: "e30", title: "Desafio: matriz simples", status: "locked" },
        ]
      },
      { id: "a6", title: "Desafios gerais", description: "Praticando tudo", xpReward: 50, status: "locked",
        exercises: [
          { id: "e31", title: "Jogo de adivinhação", status: "locked" },
          { id: "e32", title: "Contador de números pares", status: "locked" },
          { id: "e33", title: "Soma de lista digitada", status: "locked" },
        ]
      }
    ],
    boss: { title: "O Guardião dos N. Primos", description: "Crie um algoritmo otimizado para identificar números sagrados.", status: "locked" }
  },

  // ---------------------------------------------------------
  // 3. TRONCO CENTRAL: ALGORITMOS AVANÇADOS (Nó atual: 'git')
  // ---------------------------------------------------------
  { 
    id: "git", name: "Algoritmos Avançados", status: "available", type: "major", xpReward: 120, position: { x: 50, y: 55 }, connections: ["html", "python"], 
    quests: [
      { id: "av1", title: "Funções", description: "Modularização do código", xpReward: 40, status: "available",
        exercises: [
          { id: "av_e1", title: "Criar função de soma", status: "available" },
          { id: "av_e2", title: "Função com parâmetros", status: "locked" },
          { id: "av_e3", title: "Desafio: calculadora com funções", status: "locked" },
        ]
      },
      { id: "av2", title: "Recursão", description: "Funções que chamam a si mesmas", xpReward: 60, status: "locked",
        exercises: [
          { id: "av_e4", title: "Fatorial", status: "locked" },
          { id: "av_e5", title: "Contagem regressiva", status: "locked" },
          { id: "av_e6", title: "Desafio: Fibonacci", status: "locked" },
        ]
      },
      { id: "av3", title: "Listas", description: "Estruturas de dados básicas", xpReward: 40, status: "locked",
        exercises: [
          { id: "av_e7", title: "Criar lista e Adicionar/remover", status: "locked" },
          { id: "av_e8", title: "Desafio: maior e menor valor", status: "locked" },
        ]
      },
      { id: "av4", title: "Ordenação", description: "Algoritmos de sort", xpReward: 50, status: "locked",
        exercises: [
          { id: "av_e9", title: "Ordenar lista manualmente", status: "locked" },
          { id: "av_e10", title: "Desafio: ordenar sem .sort()", status: "locked" },
        ]
      },
      { id: "av5", title: "Busca", description: "Encontrando dados eficientemente", xpReward: 50, status: "locked",
        exercises: [
          { id: "av_e11", title: "Busca linear", status: "locked" },
          { id: "av_e12", title: "Desafio: retornar índice", status: "locked" },
        ]
      },
      { id: "av6", title: "Problemas de lógica", description: "Desafios complexos", xpReward: 80, status: "locked",
        exercises: [
          { id: "av_e13", title: "Verificar número primo", status: "locked" },
          { id: "av_e14", title: "Palíndromo", status: "locked" },
          { id: "av_e15", title: "Desafio: jogo simples no terminal", status: "locked" },
        ]
      }
    ], 
    boss: { title: "O Labirinto", description: "Desafio de matrizes e lógica complexa.", status: "locked" } 
  },

  // ---------------------------------------------------------
  // 4. RAMIFICAÇÃO ESQUERDA: TRILHA FRONT-END
  // ---------------------------------------------------------
  { 
    id: "html", name: "Trilha Front-end", status: "locked", type: "major", xpReward: 100, position: { x: 28, y: 42 }, connections: ["js"], 
    quests: [
      { id: "fe1", title: "HTML", description: "Estrutura da Web", xpReward: 30, status: "locked",
        exercises: [
          { id: "fe_e1", title: "Criar página básica", status: "locked" },
          { id: "fe_e2", title: "Formulário simples", status: "locked" },
          { id: "fe_e3", title: "Desafio: página pessoal", status: "locked" },
        ]
      },
      { id: "fe2", title: "CSS", description: "Estilização visual", xpReward: 30, status: "locked",
        exercises: [
          { id: "fe_e4", title: "Cores, fontes e Box model", status: "locked" },
          { id: "fe_e5", title: "Desafio: estilizar página", status: "locked" },
        ]
      },
      { id: "fe3", title: "Flexbox / Grid", description: "Layouts modernos", xpReward: 50, status: "locked",
        exercises: [
          { id: "fe_e6", title: "Centralizar elementos", status: "locked" },
          { id: "fe_e7", title: "Desafio: layout tipo dashboard", status: "locked" },
        ]
      },
      { id: "fe4", title: "JavaScript (DOM)", description: "Interatividade Web", xpReward: 50, status: "locked",
        exercises: [
          { id: "fe_e8", title: "Alterar texto e Criar elementos", status: "locked" },
          { id: "fe_e9", title: "Desafio: lista dinâmica", status: "locked" },
        ]
      },
      { id: "fe5", title: "Eventos", description: "Reagindo ao usuário", xpReward: 40, status: "locked",
        exercises: [
          { id: "fe_e10", title: "Clique de botão e Input", status: "locked" },
          { id: "fe_e11", title: "Desafio: contador interativo", status: "locked" },
        ]
      }
    ], 
    boss: { title: "Mini projeto", description: "Landing page completa com formulário funcional e To-do list.", status: "locked" } 
  },

  // ---------------------------------------------------------
  // 5. RAMIFICAÇÃO ESQUERDA: JAVASCRIPT ES6+
  // ---------------------------------------------------------
  { 
    id: "js", name: "JavaScript ES6+", status: "locked", type: "major", xpReward: 180, position: { x: 20, y: 25 }, connections: ["ui_frames"], 
    quests: [
      { id: "js1", title: "let / const", description: "Escopo de variáveis", xpReward: 20, status: "locked",
        exercises: [{ id: "js_e1", title: "Substituir var e corrigir escopo", status: "locked" }]
      },
      { id: "js2", title: "Arrow functions", description: "Sintaxe moderna", xpReward: 30, status: "locked",
        exercises: [{ id: "js_e2", title: "Converter funções clássicas", status: "locked" }]
      },
      { id: "js3", title: "Template strings", description: "Interpolação", xpReward: 20, status: "locked",
        exercises: [{ id: "js_e3", title: "Desafio: relatório formatado", status: "locked" }]
      },
      { id: "js4", title: "Desestruturação", description: "Extração de dados", xpReward: 40, status: "locked",
        exercises: [{ id: "js_e4", title: "Desafio: manipular API fake", status: "locked" }]
      },
      { id: "js5", title: "Arrays Modernos", description: "map e filter", xpReward: 50, status: "locked",
        exercises: [{ id: "js_e5", title: "Desafio: lista de usuários", status: "locked" }]
      },
      { id: "js6", title: "Promises / async", description: "Assincronismo", xpReward: 60, status: "locked",
        exercises: [{ id: "js_e6", title: "Desafio: consumir API real", status: "locked" }]
      }
    ], 
    boss: { title: "App Interativo ES6", description: "Construa uma aplicação assíncrona moderna.", status: "locked" } 
  },

  // ---------------------------------------------------------
  // 6. RAMIFICAÇÃO DIREITA: TRILHA BACK-END
  // ---------------------------------------------------------
  { 
    id: "python", name: "Trilha Back-end", status: "locked", type: "major", xpReward: 140, position: { x: 72, y: 42 }, connections: ["sql"], 
    quests: [
      { id: "be1", title: "Introdução Back-end", description: "Entender cliente/servidor", xpReward: 30, status: "locked",
        exercises: [{ id: "be_e1", title: "Exercício: fluxo de requisição", status: "locked" }]
      },
      { id: "be2", title: "HTTP", description: "Protocolos da Web", xpReward: 40, status: "locked",
        exercises: [
          { id: "be_e2", title: "Simular GET/POST e Status Codes", status: "locked" },
          { id: "be_e3", title: "Desafio: testar API", status: "locked" }
        ]
      },
      { id: "be3", title: "APIs", description: "Construindo serviços", xpReward: 60, status: "locked",
        exercises: [
          { id: "be_e4", title: "Criar API simples (Retornar JSON)", status: "locked" },
          { id: "be_e5", title: "Desafio: CRUD básico", status: "locked" }
        ]
      },
      { id: "be4", title: "Rotas", description: "Mapeamento de URLs", xpReward: 40, status: "locked",
        exercises: [{ id: "be_e6", title: "Desafio: rota dinâmica com parâmetros", status: "locked" }]
      },
      { id: "be5", title: "JSON", description: "Comunicação de dados", xpReward: 30, status: "locked",
        exercises: [{ id: "be_e7", title: "Desafio: Converter e salvar dados", status: "locked" }]
      }
    ], 
    boss: { title: "Mini API", description: "API completa com CRUD e teste com Postman.", status: "locked" } 
  },

  // ---------------------------------------------------------
  // 7. RAMIFICAÇÃO DIREITA: SQL DATABASES
  // ---------------------------------------------------------
  { 
    id: "sql", name: "SQL Databases", status: "locked", type: "major", xpReward: 160, position: { x: 80, y: 25 }, connections: ["web_frames"], 
    quests: [
      { id: "db1", title: "Introdução DB", description: "Conceitos relacionais", xpReward: 30, status: "locked",
        exercises: [{ id: "db_e1", title: "Exercício: modelar dados", status: "locked" }]
      },
      { id: "db2", title: "SELECT", description: "Buscas básicas", xpReward: 30, status: "locked",
        exercises: [{ id: "db_e2", title: "Desafio: consultas combinadas", status: "locked" }]
      },
      { id: "db3", title: "INSERT / UPDATE / DELETE", description: "Manipulação", xpReward: 40, status: "locked",
        exercises: [{ id: "db_e3", title: "Desafio: sistema CRUD SQL", status: "locked" }]
      },
      { id: "db4", title: "WHERE", description: "Filtros avançados", xpReward: 30, status: "locked",
        exercises: [{ id: "db_e4", title: "Desafio: consultas complexas", status: "locked" }]
      },
      { id: "db5", title: "JOIN", description: "Relacionamentos", xpReward: 50, status: "locked",
        exercises: [{ id: "db_e5", title: "Desafio: banco relacional completo", status: "locked" }]
      }
    ], 
    boss: { title: "Modelagem Real", description: "Criar entidades e relacionamentos de um banco real.", status: "locked" } 
  },

  // NÓS POSTERIORES (Com placeholders curtos para manter a árvore renderizando)
  { id: "ui_frames", name: "UI Frameworks", status: "locked", type: "major", xpReward: 200, position: { x: 15, y: 8 }, connections: ["react", "vue", "angular"], quests: [], boss: { title: "Em breve", description: "Conteúdo em construção.", status: "locked" } },
  { id: "react", name: "React", status: "locked", type: "major", xpReward: 250, position: { x: 0, y: -10 }, connections: ["nextjs"], quests: [], boss: { title: "Em breve", description: "...", status: "locked" } },
  { id: "vue", name: "Vue.js", status: "locked", type: "locked", xpReward: 200, position: { x: 15, y: -10 }, connections: [], quests: [], boss: { title: "Em breve", description: "...", status: "locked" } },
  { id: "angular", name: "Angular", status: "locked", type: "locked", xpReward: 200, position: { x: 30, y: -10 }, connections: [], quests: [], boss: { title: "Em breve", description: "...", status: "locked" } },
  { id: "nextjs", name: "Next.js", status: "locked", type: "locked", xpReward: 300, position: { x: -10, y: -25 }, connections: [], quests: [], boss: { title: "Em breve", description: "...", status: "locked" } },
  { id: "web_frames", name: "Web Frameworks", status: "locked", type: "major", xpReward: 200, position: { x: 85, y: 8 }, connections: ["django", "fastapi", "flask"], quests: [], boss: { title: "Em breve", description: "...", status: "locked" } },
  { id: "flask", name: "Flask", status: "locked", type: "locked", xpReward: 150, position: { x: 70, y: -10 }, connections: [], quests: [], boss: { title: "Em breve", description: "...", status: "locked" } },
  { id: "fastapi", name: "FastAPI", status: "locked", type: "locked", xpReward: 200, position: { x: 85, y: -10 }, connections: [], quests: [], boss: { title: "Em breve", description: "...", status: "locked" } },
  { id: "django", name: "Django", status: "locked", type: "major", xpReward: 250, position: { x: 100, y: -10 }, connections: ["aws"], quests: [], boss: { title: "Em breve", description: "...", status: "locked" } },
  { id: "aws", name: "AWS Cloud", status: "locked", type: "locked", xpReward: 400, position: { x: 110, y: -25 }, connections: [], quests: [], boss: { title: "Em breve", description: "...", status: "locked" } },
]

const THEME = {
  left: { hex: "#10B981", rgb: "16, 185, 129" },
  right: { hex: "#8B5CF6", rgb: "139, 92, 246" },
  core: { hex: "#ffffff", rgb: "255, 255, 255" }
};

// ... (SkillNode e ConnectionLine permanecem absolutamente INALTERADOS)
function SkillNode({ skill, onClick }: { skill: Skill; onClick: () => void }) {
  const isLeft = skill.position.x < 50;
  const isRight = skill.position.x > 50;
  const themeNode = isLeft ? THEME.left : isRight ? THEME.right : THEME.core;

  let statusClasses = "bg-zinc-800/80 text-zinc-500 border-zinc-700/50 cursor-not-allowed"; 
  
  if (skill.status === "available") {
    statusClasses = "cursor-pointer hover:scale-110 animate-pulse";
  } else if (skill.status === "mastered") {
    statusClasses = "cursor-pointer hover:scale-105";
  }

  const StatusIcon = skill.status === "locked" ? Lock : skill.status === "available" ? Sparkles : Check;

  return (
    <button
      onClick={skill.status !== "locked" ? onClick : undefined}
      className={cn(
        "absolute flex flex-col items-center justify-center gap-1.5 transition-all duration-300 transform backdrop-blur-md z-10",
        skill.type === "major" ? "w-20 h-20 rounded-[20px] border-2" : "w-16 h-16 rounded-[16px] border border-dashed",
        statusClasses
      )}
      style={{ 
        left: `${skill.position.x}%`, 
        top: `${skill.position.y}%`, 
        transform: "translate(-50%, -50%)",
        borderColor: skill.status !== "locked" ? themeNode.hex : undefined,
        color: skill.status !== "locked" ? themeNode.hex : undefined,
        backgroundColor: skill.status !== "locked" ? `rgba(${themeNode.rgb}, 0.1)` : undefined,
        boxShadow: skill.status === "available" 
          ? `0 0 25px 0 rgba(${themeNode.rgb}, 0.6)`
          : skill.status === "mastered"
          ? `0 0 20px 0 rgba(${themeNode.rgb}, 0.5)`
          : undefined
      }}
      disabled={skill.status === "locked"}
    >
      <StatusIcon className={skill.type === "major" ? "h-6 w-6" : "h-4 w-4"} />
      
      <div className="absolute top-[110%] w-32 flex flex-col items-center justify-center pointer-events-none">
        <span className="text-[10px] font-bold text-center leading-tight tracking-wider uppercase text-white drop-shadow-md">
          {skill.name}
        </span>
        {skill.status !== "locked" && (
          <span className="text-[9px] text-zinc-400 opacity-90 mt-0.5">+{skill.xpReward} XP</span>
        )}
      </div>

      {skill.status === "mastered" && (
        <div 
          className="absolute -top-2 -right-2 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center z-20"
          style={{ boxShadow: "0 0 15px rgba(16, 185, 129, 0.8)" }}
        >
          <Check strokeWidth={3} className="w-3.5 h-3.5 text-white" />
        </div>
      )}
    </button>
  )
}

function ConnectionLine({ from, to }: { from: Skill; to: Skill }) {
  const isLeft = to.position.x < 50;
  const isRight = to.position.x > 50;

  let strokeColor = "#27272a"; 
  if (to.status === "mastered" || to.status === "available") {
    strokeColor = isLeft ? THEME.left.hex : isRight ? THEME.right.hex : THEME.core.hex;
  }

  return (
    <line
      x1={`${from.position.x}%`}
      y1={`${from.position.y}%`}
      x2={`${to.position.x}%`}
      y2={`${to.position.y}%`}
      stroke={strokeColor}
      strokeWidth={to.status === "locked" ? "1.5" : "2"}
      strokeDasharray={to.status === "locked" ? "4,4" : "0"}
      className="transition-all duration-500 opacity-70"
    />
  )
}

interface SkillTreeProps {
  onNavigateToArena?: (missionId: string) => void;
}

export function SkillTree({ onNavigateToArena }: SkillTreeProps) {
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [isMenuMinimized, setIsMenuMinimized] = useState(false);
  // ADICIONADO: Estado para controlar qual Missão está expandida revelando a sublista
  const [expandedQuestId, setExpandedQuestId] = useState<string | null>(null);

  const cursorRef = useRef<HTMLDivElement>(null);
  const viewContainerRef = useRef<HTMLDivElement>(null);

  const [zoomScale, setZoomScale] = useState(1.0);
  const [translateX, setTranslateX] = useState(0);
  const [translateY, setTranslateY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const [dragStartY, setDragStartY] = useState(0);

  const MIN_ZOOM = 0.5;
  const MAX_ZOOM = 2.0;

  const handleWheelZoom = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    const zoomDirection = e.deltaY > 0 ? -1 : 1;
    const zoomFactor = 1.1;
    setZoomScale((prev) => Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, prev * Math.pow(zoomFactor, zoomDirection))));
  }, []);

  const handleMouseDownDrag = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStartX(e.clientX - translateX);
    setDragStartY(e.clientY - translateY);
  };

  const BOUNDARY_X = 800;
  const BOUNDARY_Y = 600;

  const handleMouseMoveDrag = (e: React.MouseEvent) => {
    if (isDragging) {
      e.preventDefault();
      const nextX = e.clientX - dragStartX;
      const nextY = e.clientY - dragStartY;

      const clampedX = Math.max(-BOUNDARY_X, Math.min(BOUNDARY_X, nextX));
      const clampedY = Math.max(-BOUNDARY_Y, Math.min(BOUNDARY_Y, nextY));

      setTranslateX(clampedX);
      setTranslateY(clampedY);
    }
  };

  const handleMouseUpDrag = () => setIsDragging(false);

  useEffect(() => {
    const parent = viewContainerRef.current;
    if (!parent) return;
    const disableScroll = (e: WheelEvent) => e.preventDefault();
    parent.addEventListener('wheel', disableScroll, { passive: false });
    return () => parent.removeEventListener('wheel', disableScroll);
  }, []);

  useEffect(() => {
    setIsMenuMinimized(true);
    return () => setIsMenuMinimized(false); 
  }, []);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${e.clientX - 10}px, ${e.clientY - 10}px)`;
      }
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  const getSkillById = (id: string) => skillsData.find((s) => s.id === id)

  // Reseta a sanfona caso o usuário feche um modal e abra outro
  const handleCloseModal = () => {
    setSelectedSkill(null);
    setExpandedQuestId(null);
  }

  return (
    <>
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        .font-inter { font-family: 'Inter', sans-serif; }
      `}} />

      <div className="flex h-screen w-full bg-[#09090b] text-zinc-100 overflow-hidden font-inter relative cursor-default">
        {/* Tracker, Sidebar, Header, Area de Câmera iguais (omitidos visualmente para não poluir, mas presentes no código original) */}
        <div 
          ref={cursorRef} 
          className="fixed top-0 left-0 w-[20px] h-[20px] rounded-full pointer-events-none z-50 mix-blend-screen"
          style={{
            background: `radial-gradient(circle, #ffffff 0%, ${THEME.left.hex} 60%, transparent 100%)`,
            filter: 'blur(2px)',
            boxShadow: `0 0 15px 3px ${THEME.left.hex}`
          }}
        />
        
        <aside 
          className={cn(
            "h-full border-r border-white/5 bg-zinc-950/80 backdrop-blur-xl transition-all duration-300 flex flex-col items-center py-6 z-50 relative",
            isMenuMinimized ? "w-20" : "w-64 items-start px-6"
          )}
        >
          <div className="flex items-center gap-3 mb-10 w-full justify-center">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shrink-0">
              <Zap className="h-5 w-5 text-zinc-950" />
            </div>
            {!isMenuMinimized && <span className="font-bold text-xl tracking-tight">SkillTree.io</span>}
          </div>

          <nav className="flex flex-col gap-4 w-full px-4">
            <Button variant="ghost" className={cn("justify-start text-zinc-400 hover:text-white hover:bg-white/5", isMenuMinimized && "justify-center px-0")}>
              <Home className="h-5 w-5 shrink-0" />
              {!isMenuMinimized && <span className="ml-3 font-medium">Dashboard</span>}
            </Button>
            <Button variant="secondary" className={cn("justify-start bg-white/10 text-white hover:bg-white/20 border border-white/5", isMenuMinimized && "justify-center px-0")}>
              <Layout className="h-5 w-5 shrink-0" style={{ color: THEME.left.hex }} />
              {!isMenuMinimized && <span className="ml-3 font-medium">Skill Tree</span>}
            </Button>
            <Button variant="ghost" className={cn("justify-start text-zinc-400 hover:text-white hover:bg-white/5", isMenuMinimized && "justify-center px-0")}>
              <Swords className="h-5 w-5 shrink-0" />
              {!isMenuMinimized && <span className="ml-3 font-medium">Arena</span>}
            </Button>
            <Button variant="ghost" className={cn("justify-start text-zinc-400 hover:text-white hover:bg-white/5", isMenuMinimized && "justify-center px-0")}>
              <FileUser className="h-5 w-5 shrink-0" />
              {!isMenuMinimized && <span className="ml-3 font-medium">Currículo Vivo</span>}
            </Button>
          </nav>

          <button 
            onClick={() => setIsMenuMinimized(!isMenuMinimized)}
            className="mt-auto p-2 rounded-full hover:bg-white/5 text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            <ChevronRight className={cn("h-5 w-5 transition-transform", !isMenuMinimized && "rotate-180")} />
          </button>
        </aside>

        <main className="flex-1 relative flex flex-col overflow-hidden z-10">
          <header className="h-20 border-b border-white/5 bg-zinc-950/50 backdrop-blur-md flex items-center justify-between px-8 z-20">
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white">Trilha de Conhecimento</h1>
              <p className="text-xs text-zinc-400">Complete os módulos básicos para ramificar sua classe.</p>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex flex-col items-end">
                <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1">Level 5</span>
                <div className="w-48 h-2.5 bg-zinc-900 rounded-full overflow-hidden border border-white/5">
                  <div className="h-full shadow-[0_0_10px_#10B981]" style={{ width: '72%', backgroundColor: THEME.left.hex }} />
                </div>
              </div>
              <div className="flex items-center gap-3 pl-6 border-l border-white/10">
                <div className="text-right">
                  <p className="text-sm font-bold text-white leading-tight">Developer</p>
                  <p className="text-xs text-zinc-500">@learner</p>
                </div>
                <div className="h-10 w-10 rounded-full shadow-[0_0_15px_#8B5CF6]" style={{ backgroundColor: THEME.right.hex }} />
              </div>
            </div>
          </header>

          <div 
            ref={viewContainerRef}
            className={cn(
              "flex-1 relative overflow-hidden", 
              isDragging ? "cursor-grabbing" : "cursor-grab"
            )}
            onMouseDown={handleMouseDownDrag}
            onMouseMove={handleMouseMoveDrag}
            onMouseUp={handleMouseUpDrag}
            onMouseLeave={handleMouseUpDrag}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 via-transparent to-violet-500/5 pointer-events-none" />
            <div 
              className="absolute inset-0 opacity-[0.03] pointer-events-none"
              style={{ backgroundImage: `linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)`, backgroundSize: '60px 60px' }}
            />

            <div 
              className="relative mx-auto h-[800px] w-full max-w-5xl mt-10 origin-center will-change-transform"
              style={{ 
                transform: `translate(${translateX}px, ${translateY}px) scale(${zoomScale})`,
                transition: isDragging ? 'none' : 'transform 0.1s ease-out'
              }}
            >
              <svg className="absolute inset-0 h-full w-full pointer-events-none overflow-visible">
                <defs>
                  <filter id="glowLine">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                {skillsData.map((skill) =>
                  skill.connections.map((connId) => {
                    const connectedSkill = getSkillById(connId)
                    if (!connectedSkill) return null
                    return <ConnectionLine key={`${skill.id}-${connId}`} from={skill} to={connectedSkill} />
                  })
                )}
              </svg>

              {skillsData.map((skill) => (
                <SkillNode key={skill.id} skill={skill} onClick={() => setSelectedSkill(skill)} />
              ))}
            </div>
          </div>

          <Dialog open={!!selectedSkill} onOpenChange={handleCloseModal}>
            <DialogContent className="bg-zinc-950/95 backdrop-blur-2xl border-white/10 max-w-lg shadow-2xl font-inter cursor-default max-h-[85vh] overflow-y-auto">
              <DialogHeader className="border-b border-white/5 pb-4 mb-4 sticky top-0 bg-zinc-950/95 z-10 pt-2">
                <div className="flex items-center justify-between">
                  <div>
                    <Badge className="mb-2 bg-white/5 text-zinc-300 border-white/10 hover:bg-white/10 transition-colors">
                      Módulo Principal
                    </Badge>
                    <DialogTitle className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
                      {selectedSkill?.name}
                      {selectedSkill?.status === "mastered" && <Check className="h-5 w-5" style={{ color: THEME.left.hex }} />}
                    </DialogTitle>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider">Recompensa Total</span>
                    <span className="text-xl font-black drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]" style={{ color: THEME.left.hex }}>
                      {selectedSkill?.xpReward} XP
                    </span>
                  </div>
                </div>
              </DialogHeader>
              
              <div className="space-y-3 pb-4">
                <p className="text-sm text-zinc-400 mb-6">
                  Complete as missões preparatórias para desbloquear o Desafio Final. Somente após derrotar o Boss você dominará esta tecnologia.
                </p>

                <div className="space-y-3">
                  {selectedSkill?.quests.map((quest) => {
                    const isExpanded = expandedQuestId === quest.id;
                    
                    return (
                      <div key={quest.id} className="flex flex-col rounded-xl overflow-hidden transition-all duration-300 border border-white/5 bg-white/[0.02]">
                        
                        {/* CABEÇALHO DO SUBMÓDULO (Clicável para expandir) */}
                        <div 
                          onClick={() => setExpandedQuestId(isExpanded ? null : quest.id)}
                          className={cn(
                            "flex items-center justify-between p-3 transition-colors cursor-pointer group",
                            quest.status === "available" && "bg-white/[0.05] hover:bg-white/[0.08]",
                            quest.status === "mastered" && "hover:bg-white/[0.04]",
                            quest.status === "locked" && "opacity-60 bg-zinc-900/50"
                          )}
                        >
                          <div className="flex items-center gap-3">
                            <div 
                              className={cn(
                                "h-8 w-8 rounded-lg flex items-center justify-center shrink-0",
                                quest.status === "mastered" && "bg-emerald-500/20 text-emerald-500",
                                quest.status === "available" && "bg-white/10 text-white border border-white/20",
                                quest.status === "locked" && "bg-zinc-800 text-zinc-500"
                              )}
                              style={quest.status === "mastered" ? { backgroundColor: `${THEME.left.hex}22`, color: THEME.left.hex } : {}}
                            >
                              {quest.status === "mastered" && <Check className="h-4 w-4" />}
                              {quest.status === "available" && <Terminal className="h-4 w-4" />}
                              {quest.status === "locked" && <Lock className="h-4 w-4" />}
                            </div>
                            <div>
                              <p className={cn(
                                "text-sm font-medium transition-colors",
                                quest.status === "mastered" && "text-zinc-200 group-hover:text-white",
                                quest.status === "available" && "text-white",
                                quest.status === "locked" && "text-zinc-500"
                              )}>
                                {quest.title}
                              </p>
                              <p className={cn(
                                "text-xs",
                                (quest.status === "mastered" || quest.status === "available") ? "text-zinc-400" : "text-zinc-600"
                              )}>
                                {quest.description}
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-3">
                            {quest.status === "mastered" && (
                              <span className="text-xs font-bold" style={{ color: THEME.left.hex }}>+{quest.xpReward} XP</span>
                            )}
                            {/* Ícone de Sanfona dinâmico */}
                            {quest.exercises && quest.exercises.length > 0 && (
                               isExpanded 
                                ? <ChevronUp className="h-4 w-4 text-zinc-500 group-hover:text-zinc-300 transition-colors" />
                                : <ChevronDown className="h-4 w-4 text-zinc-500 group-hover:text-zinc-300 transition-colors" />
                            )}
                          </div>
                        </div>

                        {/* ÁREA EXPANSÍVEL: A SUBLISTA DE EXERCÍCIOS */}
                        {isExpanded && quest.exercises && quest.exercises.length > 0 && (
                          <div className="p-4 pt-2 bg-black/20 border-t border-white/5 animate-in slide-in-from-top-2 duration-200">
                            <div className="space-y-3 mb-4">
                              {quest.exercises.map((exercise) => (
                                <div key={exercise.id} className="flex items-start gap-3">
                                  <div className="mt-0.5">
                                    {exercise.status === "mastered" ? (
                                      <Check className="h-3.5 w-3.5" style={{ color: THEME.left.hex }} />
                                    ) : exercise.status === "available" ? (
                                      <div className="h-3.5 w-3.5 rounded-full border-2 border-zinc-500" />
                                    ) : (
                                      <Lock className="h-3.5 w-3.5 text-zinc-700" />
                                    )}
                                  </div>
                                  <span className={cn(
                                    "text-xs leading-tight",
                                    exercise.status === "mastered" ? "text-zinc-300" :
                                    exercise.status === "available" ? "text-white font-medium" : "text-zinc-600"
                                  )}>
                                    {exercise.title}
                                  </span>
                                </div>
                              ))}
                            </div>
                            
                            {/* Botão de Continuar só aparece se a quest não estiver bloqueada */}
                            {quest.status !== "locked" && (
                              <Button 
                                onClick={() => {
                                  if (onNavigateToArena) {
                                    // ALTERADO: Agora envia o ID exato do submódulo (ex: 'l2' ou 'av1')
                                    onNavigateToArena(quest.id);
                                    handleCloseModal();
                                  }
                                }}
                                className={cn(
                                  "w-full h-8 text-xs font-semibold tracking-wide transition-all",
                                  quest.status === "mastered" 
                                    ? "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
                                    : "bg-white/10 text-white hover:bg-white/20 shadow-[0_0_10px_rgba(255,255,255,0.05)]"
                                )}
                              >
                                {quest.status === "mastered" ? "Revisar Exercícios" : "Ir para a Arena"}
                              </Button>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {selectedSkill?.quests.length === 0 && (
                     <div className="text-center p-4 text-zinc-500 text-sm italic">
                       Missões deste módulo estão sendo forjadas...
                     </div>
                  )}
                </div>

                <div className="mt-6 pt-6 border-t border-white/5">
                  <div className="relative overflow-hidden rounded-2xl border border-red-900/30 bg-gradient-to-br from-red-950/20 to-zinc-900 p-5 group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                      <Sword className="h-24 w-24 text-red-500" />
                    </div>
                    
                    <div className="relative z-10 flex flex-col gap-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Sword className="h-4 w-4 text-red-400" />
                            <span className="text-xs font-bold text-red-400 uppercase tracking-widest">Desafio Final</span>
                          </div>
                          <p className="text-lg font-bold text-zinc-100">{selectedSkill?.boss.title}</p>
                          <p className="text-xs text-zinc-400 mt-1 max-w-[80%]">
                            {selectedSkill?.boss.description}
                          </p>
                        </div>
                      </div>
                      
                      <Button 
                        disabled={selectedSkill?.boss.status === "locked"} 
                        onClick={() => {
                          if (selectedSkill?.boss.status !== "locked" && onNavigateToArena) {
                             onNavigateToArena();
                             handleCloseModal();
                          }
                        }}
                        className={cn(
                          "w-full font-bold uppercase tracking-wider transition-all duration-300",
                          selectedSkill?.boss.status === "mastered" 
                            ? "bg-zinc-100 text-zinc-900 hover:bg-white hover:scale-[1.02]"
                            : selectedSkill?.boss.status === "available"
                            ? "bg-red-600 text-white hover:bg-red-500 hover:scale-[1.02] shadow-[0_0_15px_rgba(220,38,38,0.5)]"
                            : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                        )}
                      >
                        {selectedSkill?.boss.status === "mastered" 
                          ? "Refazer Boss Fight" 
                          : selectedSkill?.boss.status === "available"
                          ? "Enfrentar o Boss"
                          : "Bloqueado"}
                      </Button>
                    </div>
                  </div>
                </div>

              </div>
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </>
  )
}