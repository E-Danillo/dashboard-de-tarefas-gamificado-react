function Achievements({ conquistas, totalAltasConcluidas }) {
  return (
    <div id="container_conquistas">
      <h2>🏆 Conquistas</h2>

      <ul id="conquistas">
        {conquistas.map(c => (
          <li
            key={c.id}
            className={c.desbloqueada ? "desbloqueada" : ""}
          >
            {c.desbloqueada ? "🏆" : "🔒"} {c.nome}

            <p style={{ fontSize: "12px" }}>
              {c.descricao}
            </p>

            {c.id === 1 && !c.desbloqueada && (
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