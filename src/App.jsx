
import { useState, useEffect } from "react"
import "./App.css"

import LevelProgress from "./components/LevelProgress"
import TaskList from "./components/TaskList"
import TaskForm from "./components/TaskForm"
import Achievements from "./components/Achievements"
import TaskStats from "./components/TaskStats"
import Sidebar from "./components/Sidebar"
import { Plus } from "lucide-react"
import { Login } from "./pages/Login"

function App() {

  // ==================== ESTADOS ====================

  // Controle da interface e dos formulários
  const [filtro, setFiltro] = useState("Todas")
  const [filtroPrioridade, setFiltroPrioridade] = useState("Todas")
  const [inputTexto, setInputTexto] = useState("")
  const [prioridade, setPrioridade] = useState("Alta")
  const [prazo, setPrazo] = useState("")
  const [formularioAberto, setFormularioAberto] = useState(false)
  const [editandoId, setEditandoId] = useState(null)
  const [textoEditado, setTextoEditado] = useState("")

  // Recupera os dados salvos no LocalStorage
  const [login, setLogin] = useState(() => {
    const salvo = localStorage.getItem("login")
    return salvo ? JSON.parse(salvo) : false
  })

  const [listaDeTarefas, setListaDeTarefas] = useState(() => {
    const salvo = localStorage.getItem("listaDeTarefas")
    return salvo ? JSON.parse(salvo) : []
  })

  const [idTarefa, setIdTarefa] = useState(() => {
    const salvo = localStorage.getItem("idTarefa")
    return salvo ? JSON.parse(salvo) : 0
  })

  const [xp, setXp] = useState(() => {
    const salvo = localStorage.getItem("xp")
    return salvo ? JSON.parse(salvo) : 0
  })

  const [totalAltasConcluidas, setTotalAltasConcluidas] = useState(() => {
    const salvo = localStorage.getItem("totalAltasConcluidas")
    return salvo ? JSON.parse(salvo) : 0
  })

  const [conquistas, setConquistas] = useState(() => {
    const salvo = localStorage.getItem("conquistas")

    return salvo ? JSON.parse(salvo) : [
      {
        id: 0,
        nome: "Novo eu!",
        descricao: "Conclua sua primeira tarefa",
        desbloqueada: false,
        xpGanho: 200
      },
      {
        id: 1,
        nome: "Está muito fácil!",
        descricao: "Conclua 10 tarefas de prioridade Alta",
        desbloqueada: false,
        xpGanho: 500
      },
      {
        id: 2,
        nome: "Aprendiz das tarefas",
        descricao: "Chegue ao nível 10",
        desbloqueada: false,
        xpGanho: 1000
      }
    ]
  })


  // ==================== PERSISTÊNCIA ====================

  // Salva os dados sempre que algum estado monitorado muda
  useEffect(() => {
    localStorage.setItem("xp", JSON.stringify(xp))
    localStorage.setItem("listaDeTarefas", JSON.stringify(listaDeTarefas))
    localStorage.setItem("idTarefa", JSON.stringify(idTarefa))
    localStorage.setItem("conquistas", JSON.stringify(conquistas))
    localStorage.setItem(
      "totalAltasConcluidas",
      JSON.stringify(totalAltasConcluidas)
    )
  }, [listaDeTarefas, xp, idTarefa, conquistas, totalAltasConcluidas])


  // ==================== GAMIFICAÇÃO ====================

  // Calcula o nível com dificuldade progressiva de XP
  function calcularNivel(xp) {
    let nivel = 1
    let xpAcumulado = 0

    while (true) {
      const xpNecessario = 200 * Math.pow(1.5, nivel - 1)

      if (xp < xpAcumulado + xpNecessario) break

      xpAcumulado += xpNecessario
      nivel++
    }

    return { nivel, xpAcumulado }
  }

  // Calcula o progresso percentual dentro do nível atual
  function calcularPorcentagem() {
    const { nivel, xpAcumulado } = calcularNivel(xp)
    const xpNecessario = 200 * Math.pow(1.5, nivel - 1)
    const xpNoNivelAtual = xp - xpAcumulado

    return (xpNoNivelAtual / xpNecessario) * 100
  }

  // Verifica conquistas e concede XP adicional
  function verificarConquistas(novaLista, novoXp, novoTotalAltas) {
    const totalConcluidas = novaLista.filter(t => t.concluida).length
    const { nivel } = calcularNivel(novoXp)

    const novasConquistas = [...conquistas]
    let xpBonus = 0

    // Primeira tarefa concluída
    if (
      novasConquistas[0] &&
      totalConcluidas >= 1 &&
      !novasConquistas[0].desbloqueada
    ) {
      novasConquistas[0] = {
        ...novasConquistas[0],
        desbloqueada: true
      }

      xpBonus += novasConquistas[0].xpGanho
    }

    // Dez tarefas de prioridade alta concluídas
    if (
      novasConquistas[1] &&
      novoTotalAltas >= 10 &&
      !novasConquistas[1].desbloqueada
    ) {
      novasConquistas[1] = {
        ...novasConquistas[1],
        desbloqueada: true
      }

      xpBonus += novasConquistas[1].xpGanho
    }

    // Alcançar o nível 10
    if (
      novasConquistas[2] &&
      nivel >= 10 &&
      !novasConquistas[2].desbloqueada
    ) {
      novasConquistas[2] = {
        ...novasConquistas[2],
        desbloqueada: true
      }

      xpBonus += novasConquistas[2].xpGanho
    }

    setConquistas(novasConquistas)
    setXp(novoXp + xpBonus)
  }


  // ==================== GERENCIAMENTO DE TAREFAS ====================

  // Cria uma tarefa após validar o texto
  function adicionarTarefa() {
    const texto = inputTexto.trim()

    if (texto === "") return

    const novaTarefa = {
      id: idTarefa,
      texto: texto,
      concluida: false,
      prioridade: prioridade,
      prazo: prazo
    }

    setListaDeTarefas([...listaDeTarefas, novaTarefa])
    setIdTarefa(idTarefa + 1)
    setInputTexto("")
    setPrazo("")
    setFormularioAberto(false)
  }

  function iniciarEdicao(tarefa) {
    setEditandoId(tarefa.id)
    setTextoEditado(tarefa.texto)
  }

  // Atualiza apenas a tarefa correspondente ao ID
  function salvarEdicao(id) {
    if (textoEditado.trim() === "") return

    const novaLista = listaDeTarefas.map(t =>
      t.id === id ? { ...t, texto: textoEditado } : t
    )

    setListaDeTarefas(novaLista)
    setEditandoId(null)
    setTextoEditado("")
  }

  function excluirTarefa(id) {
    setListaDeTarefas(listaDeTarefas.filter(t => t.id !== id))
  }

  // Conclui a tarefa e concede XP conforme sua prioridade
  function concluirTarefa(id) {
    const tarefa = listaDeTarefas.find(t => t.id === id)

    if (!tarefa || tarefa.concluida) return

    const novaLista = listaDeTarefas.map(t =>
      t.id === id ? { ...t, concluida: true } : t
    )

    let novoXp = xp
    let novoTotalAltas = totalAltasConcluidas

    if (tarefa.prioridade === "Alta") {
      novoXp += 100
      novoTotalAltas += 1
      setTotalAltasConcluidas(novoTotalAltas)
    } else if (tarefa.prioridade === "Média") {
      novoXp += 50
    } else {
      novoXp += 25
    }

    setListaDeTarefas(novaLista)

    // Utiliza os valores atualizados sem depender da atualização do estado
    verificarConquistas(novaLista, novoXp, novoTotalAltas)
  }


  // ==================== FILTROS ====================

  // Combina os filtros de status e prioridade
  const tarefasFiltradas = listaDeTarefas.filter(tarefa => {
    const correspondeStatus =
      filtro === "Todas" ||
      (filtro === "Pendentes" && !tarefa.concluida) ||
      (filtro === "Concluídas" && tarefa.concluida)

    const correspondePrioridade =
      filtroPrioridade === "Todas" ||
      tarefa.prioridade === filtroPrioridade

    return correspondeStatus && correspondePrioridade
  })


  // ==================== CONTROLE DE ACESSO ====================

  // Login local simulado, ainda sem autenticação real
  if (!login) {
    return (
      <Login
        onLogin={() => {
          setLogin(true)
          localStorage.setItem("login", "true")
        }}
      />
    )
  }



// ==================== INTERFACE ====================

  return (
    <div className="app-layout">

      {/* Navegação lateral */}
      <Sidebar
        nivel={calcularNivel(xp).nivel}
        onLogout={() => {
          setLogin(false)
          localStorage.setItem("login", "false")
        }}
      />

      <main id="div-principal" className="dashboard-content">

        {/* Cabeçalho do dashboard */}
        <header className="dashboard-header">
          <div>
            <h1>Visão geral</h1>
            <p>Pequenas conquistas. Grandes evoluções.</p>
          </div>

          <button
            id="criar_nova_tarefa"
            onClick={() => setFormularioAberto(true)}
          >
            <Plus size={20} />
            Nova tarefa
          </button>
        </header>

        {/* Progresso e produtividade */}
        <LevelProgress
          nivel={calcularNivel(xp).nivel}
          xp={xp}
          porcentagem={calcularPorcentagem()}
        />

        <TaskStats tarefas={listaDeTarefas} />

        <div className="dashboard-grid">

          {/* Painel de gerenciamento de tarefas */}
          <section className="tasks-panel">
            <h2>Minhas tarefas</h2>

            <TaskForm
              formularioAberto={formularioAberto}
              inputTexto={inputTexto}
              prioridade={prioridade}
              prazo={prazo}
              onTextoChange={setInputTexto}
              onPrioridadeChange={setPrioridade}
              onPrazoChange={setPrazo}
              onAdicionar={adicionarTarefa}
              onCancelar={() => setFormularioAberto(false)}
            />

            {/* Filtros combinados */}
            <div className="filtros">
              {["Todas", "Pendentes", "Concluídas"].map(opcao => (
                <button
                  key={opcao}
                  className={filtro === opcao ? "filtro-ativo" : ""}
                  onClick={() => setFiltro(opcao)}
                >
                  {opcao}
                </button>
              ))}

              <div className="filtro-prioridade">
                <label htmlFor="filtro-prioridade">
                  Prioridade:
                </label>

                <select
                  id="filtro-prioridade"
                  value={filtroPrioridade}
                  onChange={e => setFiltroPrioridade(e.target.value)}
                >
                  <option value="Todas">Todas</option>
                  <option value="Alta">Alta</option>
                  <option value="Média">Média</option>
                  <option value="Baixa">Baixa</option>
                </select>
              </div>
            </div>

            <TaskList
              listaDeTarefas={tarefasFiltradas}
              editandoId={editandoId}
              textoEditado={textoEditado}
              onTextoEditado={setTextoEditado}
              onIniciarEdicao={iniciarEdicao}
              onSalvarEdicao={salvarEdicao}
              onCancelarEdicao={() => setEditandoId(null)}
              onExcluir={excluirTarefa}
              onConcluir={concluirTarefa}
            />
          </section>

          {/* Painel de conquistas */}
          <Achievements
            conquistas={conquistas}
            totalAltasConcluidas={totalAltasConcluidas}
          />

        </div>
      </main>
    </div>
  )
}

export default App
