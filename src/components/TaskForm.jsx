
function TaskForm({
  formularioAberto,
  inputTexto,
  prioridade,
  prazo,
  onTextoChange,
  onPrioridadeChange,
  onPrazoChange,
  onAdicionar,
  onCancelar
}) {
  return (
    <div className={`div_do_formulario ${formularioAberto ? "ativada" : ""}`}>

      {/* Campos controlados pelo estado do App */}
      <input
        id="input"
        type="text"
        value={inputTexto}
        onChange={e => onTextoChange(e.target.value)}
        placeholder="Nome da tarefa"
      />

      <select
        value={prioridade}
        onChange={e => onPrioridadeChange(e.target.value)}
      >
        <option>Alta</option>
        <option>Média</option>
        <option>Baixa</option>
      </select>

      {/* Prazo opcional da tarefa */}
      <div className="campo-prazo">
        <label htmlFor="prazo">Prazo de conclusão</label>

        <input
          id="prazo"
          type="date"
          value={prazo}
          onChange={e => onPrazoChange(e.target.value)}
        />
      </div>

      <div id="botoes-formulario">
        <button id="adicionar" onClick={onAdicionar}>
          Adicionar
        </button>

        <button id="cancelar" onClick={onCancelar}>
          Cancelar
        </button>
      </div>

    </div>
  )
}

export default TaskForm
