import Link from "next/link";

export default function LoginPage() {
  return (
    <div
      className="container-geral"
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "80vh",
      }}
    >
      {/* O Card Premium centralizado */}
      <div
        className="premium-card"
        style={{ width: "100%", maxWidth: "450px", padding: "40px" }}
      >
        <div
          className="logo"
          style={{ textAlign: "center", marginBottom: "20px" }}
        >
          IMPERADOR<span>MOTORS</span>
        </div>

        <h2
          style={{
            textAlign: "center",
            textTransform: "uppercase",
            fontStyle: "italic",
            fontWeight: "900",
            marginBottom: "30px",
          }}
        >
          Inicie Sessão
        </h2>

        <form style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <label
              style={{
                fontWeight: "700",
                fontSize: "0.9rem",
                textTransform: "uppercase",
              }}
            >
              E-mail ou Usuário
            </label>
            <input
              type="text"
              style={{
                padding: "12px",
                border: "1px solid #eee",
                background: "#f9f9f9",
                outline: "none",
              }}
              placeholder="Digite seu acesso..."
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <label
              style={{
                fontWeight: "700",
                fontSize: "0.9rem",
                textTransform: "uppercase",
              }}
            >
              Senha
            </label>
            <input
              type="password"
              style={{
                padding: "12px",
                border: "1px solid #eee",
                background: "#f9f9f9",
                outline: "none",
              }}
              placeholder="Digite sua senha..."
            />
          </div>

          <button
            type="submit"
            className="btn-admin"
            style={{ width: "100%", marginTop: "10px" }}
          >
            Acessar
          </button>
        </form>

        <div
          style={{
            marginTop: "25px",
            textAlign: "center",
            fontSize: "0.8rem",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          <a
            href="#"
            style={{
              color: "#800000",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Esqueceu sua senha?
          </a>
          <p>
            Não tem cadastro?{" "}
            <a href="#" style={{ color: "#000", fontWeight: "bold" }}>
              Cadastre-se agora
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
