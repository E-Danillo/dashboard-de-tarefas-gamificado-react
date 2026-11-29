
import { Zap } from "lucide-react"

function LevelProgress({ nivel, xp, porcentagem }) {
  return (
    <div id="progresso_nivel">

      <div className="level-content">

        {/* Indicador do nível atual */}
        <div className="level-badge">
          <small>NÍVEL</small>
          <strong>{nivel}</strong>
        </div>

        {/* Progresso para o próximo nível */}
        <div className="level-details">

          <div className="level-header">
            <h2>
              <Zap size={20} />
              Sua jornada
            </h2>

            <strong>{Math.floor(porcentagem)}%</strong>
          </div>

          <div
            id="barra_nivel"
            role="progressbar"
            aria-label="Progresso do nível"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.floor(porcentagem)}
          >
            <div
              id="barra_xp"
              style={{ width: `${porcentagem}%` }}
            />
          </div>

          <div className="level-info">
            <span>{xp.toLocaleString("pt-BR")} XP acumulados</span>
            <span>Próximo nível: {nivel + 1}</span>
          </div>

        </div>
      </div>

      <p className="level-message">
        Continue evoluindo, uma tarefa por vez.
      </p>

    </div>
  )
}

export default LevelProgress
