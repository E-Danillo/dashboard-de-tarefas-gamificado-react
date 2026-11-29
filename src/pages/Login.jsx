
import { useState } from "react"

import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Info
} from "lucide-react"

import styles from "./Login.module.css"
import icon from "./IconDashboardGamificado.png"

export function Login({ onLogin }) {

  // Estados do formulário
  const [email, setEmail] = useState("")
  const [senha, setSenha] = useState("")
  const [mostrarSenha, setMostrarSenha] = useState(false)
  const [erro, setErro] = useState("")

  // Validação local temporária
  function handleLogin(event) {
    event.preventDefault()

    if (!email.trim() || !senha.trim()) {
      setErro("Preencha todos os campos.")
      return
    }

    setErro("")

    // Autenticação simulada até a integração com o backend
    onLogin()
  }

  return (
    <main className={styles.containerPrincipal}>

      <div className={styles.container}>

        {/* Identidade visual */}
        <header className={styles.brand}>

          <img
            className={styles.brandIcon}
            src={icon}
            alt="Logo do KillTheDay"
          />

          <h1 className={styles.nomeDoSite}>
            Kill<span>TheDay</span>
          </h1>

          <p className={styles.fraseImpacto}>
            Cada tarefa é um inimigo. Elimine todos!
          </p>

        </header>

        {/* Formulário de acesso */}
        <form
          className={styles.box}
          onSubmit={handleLogin}
        >

          <div className={styles.formHeader}>
            <h2>Bem-vindo de volta</h2>
            <p>Entre e continue sua evolução.</p>
          </div>

          <div className={styles.campo}>

            <label htmlFor="login-email">
              E-mail
            </label>

            <div className={styles.inputWrapper}>

              <Mail size={19} />

              <input
                id="login-email"
                type="email"
                placeholder="seu@email.com"
                autoComplete="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />

            </div>

          </div>

          <div className={styles.campo}>

            <label htmlFor="login-senha">
              Senha
            </label>

            <div className={styles.inputWrapper}>

              <Lock size={19} />

              <input
                id="login-senha"
                type={mostrarSenha ? "text" : "password"}
                placeholder="Sua senha"
                autoComplete="current-password"
                value={senha}
                onChange={e => setSenha(e.target.value)}
                required
              />

              <button
                type="button"
                className={styles.toggleSenha}
                aria-label={
                  mostrarSenha
                    ? "Ocultar senha"
                    : "Mostrar senha"
                }
                onClick={() => setMostrarSenha(!mostrarSenha)}
              >
                {mostrarSenha
                  ? <EyeOff size={19} />
                  : <Eye size={19} />
                }
              </button>

            </div>

          </div>

          {erro && (
            <p className={styles.erro} role="alert">
              {erro}
            </p>
          )}

          <button
            type="submit"
            className={styles.button}
          >
            Entrar no dashboard
            <ArrowRight size={19} />
          </button>

          {/* Aviso sobre a autenticação temporária */}
          <div className={styles.demoInfo}>

            <Info size={18} />

            <p>
              Modo demonstração. Utilize dados fictícios.
              A autenticação real está em desenvolvimento.
            </p>

          </div>

        </form>

        <footer className={styles.footer}>
          © 2026 Emerson Danillo.
          Todos os direitos reservados.
        </footer>

      </div>

    </main>
  )
}
