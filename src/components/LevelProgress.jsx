
function LevelProgress({ nivel, xp, porcentagem }) {
  return (
    <div id="progresso_nivel">
      <p>Nível: {nivel}</p>
      <p>XP: {xp}</p>

      {/* A largura do preenchimento acompanha o progresso do nível */}
      <div id="barra_nivel">
        <div
          id="barra_xp"
          style={{ width: `${porcentagem}%` }}
        />
      </div>
    </div>
  )
}

export default LevelProgress
