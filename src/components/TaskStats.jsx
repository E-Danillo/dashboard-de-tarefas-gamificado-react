
import {
  ListTodo,
  Clock,
  CircleCheck,
  TrendingUp
} from "lucide-react"

function TaskStats({ tarefas }) {

  // Calcula os indicadores de produtividade
  const total = tarefas.length
  const concluidas = tarefas.filter(t => t.concluida).length
  const pendentes = total - concluidas

  const taxa = total > 0
    ? Math.round((concluidas / total) * 100)
    : 0

  // Configuração dos cards para evitar repetição de JSX
  const estatisticas = [
    {
      titulo: "Total de tarefas",
      valor: total,
      icone: ListTodo,
      classe: "stat-total"
    },
    {
      titulo: "Pendentes",
      valor: pendentes,
      icone: Clock,
      classe: "stat-pendentes"
    },
    {
      titulo: "Concluídas",
      valor: concluidas,
      icone: CircleCheck,
      classe: "stat-concluidas"
    },
    {
      titulo: "Taxa de conclusão",
      valor: `${taxa}%`,
      icone: TrendingUp,
      classe: "stat-taxa"
    }
  ]

  return (
    <div className="task-stats">
      {estatisticas.map(stat => {
        const Icone = stat.icone

        return (
          <div
            key={stat.titulo}
            className={`stat-card ${stat.classe}`}
          >
            <div className="stat-icon">
              <Icone size={22} />
            </div>

            <span>{stat.titulo}</span>
            <strong>{stat.valor}</strong>
          </div>
        )
      })}
    </div>
  )
}

export default TaskStats
