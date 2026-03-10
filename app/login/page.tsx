"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Controle do Modal
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<"success" | "error">("success");
  const [modalMessage, setModalMessage] = useState("");

  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.success) {
        // 🛑 CONFIGURA MODAL DE ERRO
        setModalType("error");
        setModalMessage(data.error || "E-mail ou senha incorretos.");
        setShowModal(true);
        setLoading(false);
        return;
      }

      // ✅ CONFIGURA MODAL DE SUCESSO
      setModalType("success");
      setModalMessage("Sincronização concluída com sucesso.");
      setShowModal(true);

      setTimeout(() => {
        router.push("/admin");
      }, 2500);
    } catch (error) {
      setModalType("error");
      setModalMessage("Falha ao conectar com o servidor.");
      setShowModal(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-geral" style={containerStyle}>
      <div className="premium-card" style={cardStyle}>
        <div
          className="logo"
          style={{ textAlign: "center", marginBottom: "30px" }}
        >
          IMPERADOR<span>MOTORS</span>
        </div>

        <h2 style={titleStyle}>Área do Proprietário</h2>

        <form
          onSubmit={handleLogin}
          style={{ display: "flex", flexDirection: "column", gap: "25px" }}
        >
          <div style={inputGroupStyle}>
            <label style={labelStyle}>Identificação</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={inputStyle}
              placeholder="E-mail cadastrado"
            />
          </div>

          <div style={inputGroupStyle}>
            <label style={labelStyle}>Chave de Acesso</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={inputStyle}
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-admin"
            style={{ padding: "15px" }}
          >
            {loading ? "Verificando..." : "Acessar Sistema"}
          </button>
        </form>
      </div>

      {/* ================= MODAL GIGANTE CENTRALIZADO (SUCESSO E ERRO) ================= */}
      {showModal && (
        <div style={overlayStyle}>
          <div
            style={{
              ...modalContentStyle,
              borderTop:
                modalType === "success"
                  ? "10px solid #800000"
                  : "10px solid #B71C1C",
            }}
            className="modal-entry"
          >
            <div style={iconBoxStyle}>
              {modalType === "success" ? (
                // ÍCONE CHECK (SUCESSO)
                <svg
                  viewBox="0 0 24 24"
                  width="45"
                  height="45"
                  stroke="#4CAF50"
                  strokeWidth="1.5"
                  fill="none"
                >
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              ) : (
                // ÍCONE X (ERRO)
                <svg
                  viewBox="0 0 24 24"
                  width="45"
                  height="45"
                  stroke="#B71C1C"
                  strokeWidth="1.5"
                  fill="none"
                >
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              )}
            </div>

            <h2
              style={{
                ...modalTitleStyle,
                color: modalType === "success" ? "#000" : "#B71C1C",
              }}
            >
              {modalType === "success" ? "Acesso Autorizado" : "Falha no Login"}
            </h2>

            <p style={modalSubtitleStyle}>{modalMessage}</p>

            {modalType === "error" && (
              <button
                onClick={() => setShowModal(false)}
                style={btnFecharStyle}
              >
                Tentar Novamente
              </button>
            )}
          </div>
        </div>
      )}

      <style jsx>{`
        .modal-entry {
          animation: modalSlideUp 0.5s ease-out;
        }
        @keyframes modalSlideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}

// ESTILOS (Mesma estrutura de elite)
const containerStyle = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  minHeight: "90vh",
};
const cardStyle = {
  width: "100%",
  maxWidth: "450px",
  padding: "50px",
  borderTop: "8px solid #800000",
  backgroundColor: "#fff",
};
const titleStyle = {
  textAlign: "center" as const,
  textTransform: "uppercase" as const,
  letterSpacing: "2px",
  fontSize: "1.1rem",
  fontWeight: "900",
  marginBottom: "40px",
  fontStyle: "italic",
};
const inputGroupStyle = {
  display: "flex",
  flexDirection: "column" as const,
  gap: "8px",
};
const labelStyle = {
  fontWeight: "900",
  fontSize: "0.7rem",
  textTransform: "uppercase" as const,
  letterSpacing: "1px",
  color: "#444",
};
const inputStyle = {
  padding: "15px",
  border: "1px solid #eee",
  background: "#fcfcfc",
  outline: "none",
};
const overlayStyle = {
  position: "fixed" as const,
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0,0,0,0.85)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 99999,
  backdropFilter: "blur(10px)",
};
const modalContentStyle = {
  backgroundColor: "#fff",
  width: "95%",
  maxWidth: "500px",
  padding: "80px 40px",
  textAlign: "center" as const,
  boxShadow: "0 40px 100px rgba(0,0,0,0.5)",
};
const iconBoxStyle = {
  width: "80px",
  height: "80px",
  border: "1px solid #eee",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  margin: "0 auto 30px",
};
const modalTitleStyle = {
  fontSize: "1.8rem",
  fontWeight: "900",
  textTransform: "uppercase" as const,
  letterSpacing: "2px",
  margin: 0,
  fontStyle: "italic",
};
const modalSubtitleStyle = {
  color: "#666",
  fontSize: "0.9rem",
  textTransform: "uppercase" as const,
  marginTop: "10px",
  letterSpacing: "1px",
};
const btnFecharStyle = {
  marginTop: "30px",
  padding: "12px 30px",
  backgroundColor: "#000",
  color: "#fff",
  border: "none",
  cursor: "pointer",
  fontWeight: "bold",
  textTransform: "uppercase" as const,
  letterSpacing: "1px",
};
