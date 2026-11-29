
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

  const indicadorPrioridade =
    tarefa.prioridade === "Alta" ? "🔴" :
    tarefa.prioridade === "Média" ? "🟠" : "🟡"

  // Obtém a data atual no horário local
  const agora = new Date()

  const hoje = [
    agora.getFullYear(),
    String(agora.getMonth() + 1).padStart(2, "0"),
    String(agora.getDate()).padStart(2, "0")
  ].join("-")

  // Identifica a situação do prazo
  const atrasada =
    tarefa.prazo && tarefa.prazo < hoje && !tarefa.concluida

  const venceHoje =
    tarefa.prazo === hoje && !tarefa.concluida

  const dataFormatada = tarefa.prazo
    ? tarefa.prazo.split("-").reverse().join("/")
    : "Sem prazo"

  return (
    <li>
      {editando ? (
        <>
          {/* Modo de edição */}
          <input
            value={textoEditado}
            onChange={e => onTextoEditado(e.target.value)}
            onKeyDown={e => {
              if (e.key === "Enter") {
                onSalvarEdicao(tarefa.id)
              }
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
          {/* Informações da tarefa */}
          <div className="tarefa-info">
            <span
              style={{
                textDecoration: tarefa.concluida ? "line-through" : "none",
                opacity: tarefa.concluida ? 0.6 : 1
              }}
            >
              {indicadorPrioridade} {tarefa.texto}
            </span>

            <small className="tarefa-prazo">
              📅 {dataFormatada}
            </small>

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

          {/* Ações da tarefa */}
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
