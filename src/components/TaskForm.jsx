
function TaskForm({
  formularioAberto,
  inputTexto,
  prioridade,
  onTextoChange,
  onPrioridadeChange,
  onAdicionar,
  onCancelar
}) {
  return (
    // A classe "ativada" controla a abertura e a animação do formulário
    <div className={`div_do_formulario ${formularioAberto ? "ativada" : ""}`}>

      {/* Campo controlado pelo estado do App */}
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
