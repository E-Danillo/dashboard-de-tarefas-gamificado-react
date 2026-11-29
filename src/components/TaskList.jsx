
import TaskItem from "./TaskItem"

function TaskList({
  listaDeTarefas,
  editandoId,
  textoEditado,
  onTextoEditado,
  onIniciarEdicao,
  onSalvarEdicao,
  onCancelarEdicao,
  onExcluir,
  onConcluir
}) {
  return (
    <ul id="lista_de_tarefas">
      {/* Cada tarefa possui uma chave única para identificação no React */}
      {listaDeTarefas.map(tarefa => (
        <TaskItem
          key={tarefa.id}
          tarefa={tarefa}
          editando={editandoId === tarefa.id}
          textoEditado={textoEditado}
          onTextoEditado={onTextoEditado}
          onIniciarEdicao={onIniciarEdicao}
          onSalvarEdicao={onSalvarEdicao}
          onCancelarEdicao={onCancelarEdicao}
          onExcluir={onExcluir}
          onConcluir={onConcluir}
        />
      ))}
    </ul>
  )
}

export default TaskList
