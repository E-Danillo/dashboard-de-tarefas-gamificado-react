
import {
  Trophy,
  Medal,
  Lock,
  Zap,
  CircleCheck
} from "lucide-react"

function Achievements({
  conquistas,
  totalAltasConcluidas
}) {

  // Calcula o progresso geral das conquistas
  const total = conquistas.length

  const desbloqueadas = conquistas.filter(
    conquista => conquista.desbloqueada
  ).length

  const porcentagem = total > 0
    ? (desbloqueadas / total) * 100
    : 0

  return (
    <section id="container_conquistas">

      {/* Cabeçalho e progresso geral */}
      <div className="achievements-header">
        <h2>
          <Trophy size={21} />
          Conquistas
        </h2>

        <span>
          {desbloqueadas}/{total}
        </span>
      </div>

      <div
        className="achievement-progress"
        role="progressbar"
        aria-label="Progresso das conquistas"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(porcentagem)}
      >
        <div
          className="achievement-progress-fill"
          style={{ width: `${porcentagem}%` }}
        />
      </div>

      {/* Lista de conquistas */}
      <ul id="conquistas">
        {conquistas.map(conquista => (
          <li
            key={conquista.id}
            className={
              conquista.desbloqueada
                ? "desbloqueada"
                : ""
            }
          >

            <div className="achievement-content">

              <div className="achievement-icon">
                {conquista.desbloqueada
                  ? <Medal size={23} />
                  : <Lock size={21} />
                }
              </div>

              <div className="achievement-details">

                <h3>{conquista.nome}</h3>

                <p>{conquista.descricao}</p>

                <span className="achievement-reward">
                  <Zap size={14} />
                  +{conquista.xpGanho} XP
                </span>

              </div>
            </div>

            {/* Status da conquista */}
            {conquista.desbloqueada && (
              <div className="achievement-unlocked">
                <CircleCheck size={15} />
                Desbloqueada
              </div>
            )}

            {/* Progresso das tarefas de prioridade alta */}
            {conquista.id === 1 &&
              !conquista.desbloqueada && (
                <div className="achievement-individual">

                  <div className="achievement-counter">
                    <span>Progresso</span>

                    <span>
                      {Math.min(totalAltasConcluidas, 10)}/10
                    </span>
                  </div>

                  <div
                    className="achievement-progress"
                    role="progressbar"
                    aria-label="Tarefas de prioridade alta concluídas"
                    aria-valuemin={0}
                    aria-valuemax={10}
                    aria-valuenow={
                      Math.min(totalAltasConcluidas, 10)
                    }
                  >
                    <div
                      className="achievement-progress-fill"
                      style={{
                        width: `${Math.min(totalAltasConcluidas * 10, 100)}%`
                      }}
                    />
                  </div>

                </div>
              )}

          </li>
        ))}
      </ul>

    </section>
  )
}

export default Achievements
