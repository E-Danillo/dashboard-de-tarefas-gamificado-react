
function TaskStats({ tarefas }) {

  // Calcula as estatísticas a partir da lista original
  const total = tarefas.length
  const concluidas = tarefas.filter(t => t.concluida).length
  const pendentes = total - concluidas

  // Evita divisão por zero quando não existem tarefas
  const taxa = total > 0
    ? Math.round((concluidas / total) * 100)
    : 0

  return (
    <div className="task-stats">

      <div className="stat-card">
        <strong>{total}</strong>
        <span>Total de tarefas</span>
      </div>

      <div className="stat-card stat-pendentes">
        <strong>{pendentes}</strong>
        <span>Pendentes</span>
      </div>

      <div className="stat-card stat-concluidas">
        <strong>{concluidas}</strong>
        <span>Concluídas</span>
      </div>

      <div className="stat-card">
        <strong>{taxa}%</strong>
        <span>Taxa de conclusão</span>
      </div>

    </div>
  )
}

export default TaskStats
