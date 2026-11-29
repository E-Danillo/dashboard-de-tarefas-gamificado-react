
function TaskItem({
  tarefa,
  editando,
  textoEditado,
  onTextoEditado,
  onIniciarEdicao,
  onSalvarEdicao,
  onCancelarEdicao,
  onExcluir,
  onConcluir
}) {
  return (
    <li>
      {editando ? (
        <>
          <input
            value={textoEditado}
            onChange={(e) => onTextoEditado(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") onSalvarEdicao(tarefa.id)
            }}
          />

          <button onClick={() => onSalvarEdicao(tarefa.id)}>
            Salvar
          </button>

          <button onClick={onCancelarEdicao}>
            Cancelar
          </button>
        </>
      ) : (
        <>
          <span style={{
            textDecoration: tarefa.concluida ? "line-through" : "none",
            opacity: tarefa.concluida ? "0.6" : "1"
          }}>
            {tarefa.prioridade === "Alta" ? "🔴" :
             tarefa.prioridade === "Média" ? "🟠" : "🟡"} {tarefa.texto}
          </span>

          <button onClick={() => onExcluir(tarefa.id)}>
            ❌
          </button>

          <button
            onClick={() => onConcluir(tarefa.id)}
            disabled={tarefa.concluida}
          >
            ✅
          </button>

          <button onClick={() => onIniciarEdicao(tarefa)}>
            ✏️
          </button>
        </>
      )}
    </li>
  )
}

export default TaskItem
