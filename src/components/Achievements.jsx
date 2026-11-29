
function Achievements({ conquistas, totalAltasConcluidas }) {
  return (
    <div id="container_conquistas">
      <h2>🏆 Conquistas</h2>

      <ul id="conquistas">
        {conquistas.map(conquista => (
          <li
            key={conquista.id}
            className={conquista.desbloqueada ? "desbloqueada" : ""}
          >
            {conquista.desbloqueada ? "🏆" : "🔒"} {conquista.nome}

            <p style={{ fontSize: "12px" }}>
              {conquista.descricao}
            </p>

            {/* Exibe o progresso da conquista de 10 tarefas de prioridade alta */}
            {conquista.id === 1 && !conquista.desbloqueada && (
              <p style={{ fontSize: "12px" }}>
                {totalAltasConcluidas}/10 concluídas
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Achievements
