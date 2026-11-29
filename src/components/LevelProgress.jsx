function LevelProgress({ nivel, xp, porcentagem }) {
  return (
    <div id="progresso_nivel">
      <p>Nível: {nivel}</p>
      <p>XP: {xp}</p>

      <div id="barra_nivel">
        <div
          id="barra_xp"
          style={{ width: porcentagem + "%" }}
        ></div>
      </div>
    </div>
  )
}

export default LevelProgress