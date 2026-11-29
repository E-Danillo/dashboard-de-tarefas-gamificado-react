
import {
  Zap,
  LayoutDashboard,
  ListTodo,
  Trophy,
  LogOut
} from "lucide-react"

function Sidebar({ nivel, onLogout }) {
  return (
    <aside className="sidebar">

      {/* Identidade visual do sistema */}
      <div className="sidebar-brand">
        <div className="brand-icon">
          <Zap size={24} />
        </div>

        <div>
          <h2>KillTheDay</h2>
          <small>LEVEL UP YOUR LIFE</small>
        </div>
      </div>

      {/* Navegação entre as seções do dashboard */}
      <nav className="sidebar-nav">
        <span className="nav-label">WORKSPACE</span>

        <a href="#div-principal">
          <LayoutDashboard size={20} />
          Visão geral
        </a>

        <a href="#lista_de_tarefas">
          <ListTodo size={20} />
          Minhas tarefas
        </a>

        <a href="#container_conquistas">
          <Trophy size={20} />
          Conquistas
        </a>
      </nav>

      {/* Informações do jogador e encerramento da sessão */}
      <div className="sidebar-footer">
        <div className="player-profile">
          <div className="player-avatar">P</div>

          <div>
            <strong>Player</strong>
            <small>Nível {nivel}</small>
          </div>
        </div>

        <button className="logout-button" onClick={onLogout}>
          <LogOut size={18} />
          Sair
        </button>
      </div>

    </aside>
  )
}

export default Sidebar
