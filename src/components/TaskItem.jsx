
import {
  Check,
  Pencil,
  Trash2,
  CalendarDays,
  X,
  Save
} from "lucide-react"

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

  // Classes visuais de acordo com a prioridade
  const classesPrioridade = {
    Alta: "prioridade-alta",
    Média: "prioridade-media",
    Baixa: "prioridade-baixa"
  }

  // Obtém a data atual no horário local
  const agora = new Date()

  const hoje = [
    agora.getFullYear(),
    String(agora.getMonth() + 1).padStart(2, "0"),
    String(agora.getDate()).padStart(2, "0")
  ].join("-")

  // Verifica a situação do prazo
  const atrasada =
    tarefa.prazo && tarefa.prazo < hoje && !tarefa.concluida

  const venceHoje =
    tarefa.prazo === hoje && !tarefa.concluida

  const dataFormatada = tarefa.prazo
    ? tarefa.prazo.split("-").reverse().join("/")
    : "Sem prazo"

  return (
    <li className={`task-item ${tarefa.concluida ? "task-completed" : ""}`}>

      {editando ? (
        <>
          {/* Modo de edição */}
          <input
            aria-label="Editar nome da tarefa"
            value={textoEditado}
            autoFocus
            onChange={e => onTextoEditado(e.target.value)}
            onKeyDown={e => {
              if (e.key === "Enter") {
                onSalvarEdicao(tarefa.id)
              }

              if (e.key === "Escape") {
                onCancelarEdicao()
              }
            }}
          />

          <button
            className="action-save"
            title="Salvar"
            aria-label="Salvar edição"
            onClick={() => onSalvarEdicao(tarefa.id)}
          >
            <Save size={18} />
          </button>

          <button
            title="Cancelar"
            aria-label="Cancelar edição"
            onClick={onCancelarEdicao}
          >
            <X size={18} />
          </button>
        </>
      ) : (
        <>
          {/* Botão de conclusão */}
          <button
            className="task-check"
            title="Concluir tarefa"
            aria-label={
              tarefa.concluida
                ? "Tarefa concluída"
                : "Concluir tarefa"
            }
            disabled={tarefa.concluida}
            onClick={() => onConcluir(tarefa.id)}
          >
            {tarefa.concluida && <Check size={18} />}
          </button>

          {/* Informações da tarefa */}
          <div className="tarefa-info">

            <span className="task-name">
              {tarefa.texto}
            </span>

            <div className="task-meta">

              <small
                className={`priority-tag ${classesPrioridade[tarefa.prioridade]}`}
              >
                {tarefa.prioridade}
              </small>

              <small className="tarefa-prazo">
                <CalendarDays size={14} />
                {dataFormatada}
              </small>

            </div>

            {atrasada && (
              <small className="prazo-atrasado">
                Prazo vencido
              </small>
            )}

            {venceHoje && (
              <small className="prazo-hoje">
                Vence hoje
              </small>
            )}

            {tarefa.prazo && !tarefa.concluida &&
              !atrasada && !venceHoje && (
                <small className="prazo-valido">
                  Dentro do prazo
                </small>
              )
            }

          </div>

          {/* Ações de edição e exclusão */}
          <div className="task-actions">

            <button
              className="action-edit"
              title="Editar tarefa"
              aria-label="Editar tarefa"
              onClick={() => onIniciarEdicao(tarefa)}
            >
              <Pencil size={17} />
            </button>

            <button
              className="action-delete"
              title="Excluir tarefa"
              aria-label="Excluir tarefa"
              onClick={() => onExcluir(tarefa.id)}
            >
              <Trash2 size={17} />
            </button>

          </div>
        </>
      )}
    </li>
  )
}

export default TaskItem
