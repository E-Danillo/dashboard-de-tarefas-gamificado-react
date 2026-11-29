
import { ClipboardList } from "lucide-react"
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

      {/* Estado vazio da lista */}
      {listaDeTarefas.length === 0 && (
        <li className="empty-tasks">
          <ClipboardList size={42} />
          <strong>Nenhuma tarefa encontrada</strong>
          <p>Crie uma tarefa ou altere os filtros.</p>
        </li>
      )}

      {/* Renderiza cada tarefa individualmente */}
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
