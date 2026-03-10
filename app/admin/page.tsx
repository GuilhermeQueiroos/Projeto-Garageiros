"use client";

import { useState, useEffect } from "react";

export default function AdminPage() {
  const [abaAtiva, setAbaAtiva] = useState("dashboard");
  const [carros, setCarros] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // 1. CARREGAR DADOS
  async function carregarDados() {
    try {
      const res = await fetch("/api/carros");
      const data = await res.json();
      if (res.ok) {
        setCarros(Array.isArray(data) ? data : []);
      }
    } catch (error) {
      console.error("Falha na requisição:", error);
    }
  }

  useEffect(() => {
    carregarDados();
  }, [abaAtiva]);

  // 2. CADASTRO COM MÚLTIPLAS FOTOS (FormData)
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    // IMPORTANTE: FormData captura automaticamente arquivos e textos
    const formData = new FormData(e.currentTarget);

    try {
      const response = await fetch("/api/carros", {
        method: "POST",
        // Ao enviar FormData, NÃO definimos Content-Type manualmente
        body: formData,
      });

      if (response.ok) {
        alert("Veículo e fotos cadastrados com sucesso!");
        (e.target as HTMLFormElement).reset();
        setAbaAtiva("estoque");
      } else {
        const errorData = await response.json();
        alert(`Erro: ${errorData.error || "Falha ao salvar"}`);
      }
    } catch (error) {
      alert("Erro de conexão com o servidor.");
    } finally {
      setLoading(false);
    }
  }

  // Ações de Excluir e Status permanecem similares...
  async function handleExcluir(id: number) {
    if (!confirm("Confirmar exclusão deste veículo?")) return;
    try {
      const res = await fetch(`/api/carros/${id}`, { method: "DELETE" });
      if (res.ok) carregarDados();
    } catch (error) {
      alert("Erro ao excluir.");
    }
  }

  const valorTotal = carros.reduce((acc, c) => acc + (Number(c.preco) || 0), 0);

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "#f4f4f4",
      }}
    >
      {/* SIDEBAR */}
      <aside
        style={{
          width: "280px",
          background: "#000",
          color: "#fff",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ padding: "20px", borderBottom: "1px solid #222" }}>
          <h2 style={{ fontSize: "1.2rem", fontWeight: "900" }}>
            IMPERADOR<span style={{ color: "#800000" }}>MOTORS</span>
          </h2>
        </div>
        <nav
          style={{ display: "flex", flexDirection: "column", padding: "10px" }}
        >
          <button
            onClick={() => setAbaAtiva("dashboard")}
            style={abaAtiva === "dashboard" ? btnActive : btnNav}
          >
            📊 DASHBOARD
          </button>
          <button
            onClick={() => setAbaAtiva("estoque")}
            style={abaAtiva === "estoque" ? btnActive : btnNav}
          >
            🏎️ ESTOQUE
          </button>
          <button
            onClick={() => setAbaAtiva("cadastro")}
            style={abaAtiva === "cadastro" ? btnActive : btnNav}
          >
            ➕ NOVO CARRO
          </button>
        </nav>
      </aside>

      {/* CONTEÚDO */}
      <main style={{ flex: 1, padding: "30px" }}>
        {abaAtiva === "dashboard" && (
          <div
            style={{
              background: "#fff",
              padding: "30px",
              borderLeft: "5px solid #800000",
              boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
            }}
          >
            <small style={{ color: "#888", fontWeight: "bold" }}>
              VALOR TOTAL EM ESTOQUE
            </small>
            <h3 style={{ fontSize: "2rem" }}>
              R$ {valorTotal.toLocaleString("pt-BR")}
            </h3>
          </div>
        )}

        {abaAtiva === "estoque" && (
          <div
            style={{
              background: "#fff",
              borderRadius: "8px",
              overflow: "hidden",
            }}
          >
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead style={{ background: "#111", color: "#fff" }}>
                <tr>
                  <th style={thStyle}>VEÍCULO</th>
                  <th style={thStyle}>PREÇO</th>
                  <th style={thStyle}>FOTOS</th>
                  <th style={thStyle}>AÇÕES</th>
                </tr>
              </thead>
              <tbody>
                {carros.map((carro) => (
                  <tr key={carro.id} style={{ borderBottom: "1px solid #eee" }}>
                    <td style={tdStyle}>
                      <strong>{carro.marca}</strong> {carro.modelo}
                    </td>
                    <td style={tdStyle}>
                      R$ {Number(carro.preco).toLocaleString("pt-BR")}
                    </td>
                    <td style={tdStyle}>{carro.fotos?.length || 0} fotos</td>
                    <td style={tdStyle}>
                      <button
                        onClick={() => handleExcluir(carro.id)}
                        style={btnExcluir}
                      >
                        EXCLUIR
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {abaAtiva === "cadastro" && (
          <div
            style={{ background: "#fff", padding: "30px", borderRadius: "8px" }}
          >
            <h2 style={{ marginBottom: "20px" }}>CADASTRAR VEÍCULO</h2>
            <form
              onSubmit={handleSubmit}
              style={{ display: "flex", flexDirection: "column", gap: "15px" }}
            >
              <div style={{ display: "flex", gap: "10px" }}>
                <input
                  name="marca"
                  placeholder="Marca"
                  required
                  style={inputStyle}
                />
                <input
                  name="modelo"
                  placeholder="Modelo"
                  required
                  style={inputStyle}
                />
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                <input
                  name="ano"
                  placeholder="Ano"
                  type="number"
                  required
                  style={inputStyle}
                />
                <input
                  name="preco"
                  placeholder="Preço"
                  type="number"
                  step="0.01"
                  required
                  style={inputStyle}
                />
              </div>

              {/* CAMPO DE FOTOS ATUALIZADO */}
              <div
                style={{ display: "flex", flexDirection: "column", gap: "5px" }}
              >
                <label style={{ fontSize: "0.8rem", fontWeight: "bold" }}>
                  FOTOS (GALERIA OU CÂMERA)
                </label>
                <input
                  name="fotos"
                  type="file"
                  accept="image/*"
                  multiple
                  capture="environment"
                  style={inputStyle}
                />
                <small style={{ color: "#888" }}>
                  Você pode selecionar várias fotos de uma vez.
                </small>
              </div>

              <button type="submit" disabled={loading} style={btnSubmit}>
                {loading ? "PROCESSANDO..." : "CONFIRMAR CADASTRO"}
              </button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}

// Estilos permanecem os mesmos que você enviou...
const btnNav = {
  background: "none",
  border: "none",
  color: "#666",
  padding: "15px",
  textAlign: "left" as "left",
  cursor: "pointer",
  fontWeight: "bold" as "bold",
};
const btnActive = { ...btnNav, color: "#fff", background: "#800000" };
const inputStyle = {
  padding: "12px",
  border: "1px solid #ddd",
  width: "100%",
  outline: "none",
  borderRadius: "4px",
};
const thStyle = {
  padding: "15px",
  textAlign: "left" as "left",
  fontSize: "0.8rem",
};
const tdStyle = { padding: "15px", fontSize: "0.9rem" };
const btnExcluir = {
  background: "none",
  border: "none",
  color: "#e74c3c",
  cursor: "pointer",
  fontWeight: "bold" as "bold",
};
const btnSubmit = {
  background: "#800000",
  color: "#fff",
  border: "none",
  padding: "15px",
  cursor: "pointer",
  fontWeight: "bold" as "bold",
  borderRadius: "4px",
};
