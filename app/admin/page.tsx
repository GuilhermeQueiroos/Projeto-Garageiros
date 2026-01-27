"use client";

import { useState, useEffect } from "react";

export default function AdminPage() {
  const [abaAtiva, setAbaAtiva] = useState("dashboard");
  const [carros, setCarros] = useState([]);
  const [loading, setLoading] = useState(false);

  // 1. CARREGAR DADOS (Corrigido para evitar erro de JSON)
  async function carregarDados() {
    try {
      const res = await fetch("/api/carros");
      const data = await res.json();

      if (res.ok) {
        setCarros(Array.isArray(data) ? data : []);
      } else {
        console.error("Erro da API:", data.error);
        setCarros([]);
      }
    } catch (error) {
      console.error("Falha na requisição:", error);
      setCarros([]);
    }
  }

  useEffect(() => {
    carregarDados();
  }, [abaAtiva]);

  // 2. EXCLUIR (Conecta com a API dinâmica [id])
  async function handleExcluir(id: number) {
    if (!confirm("Confirmar exclusão deste veículo?")) return;

    try {
      const res = await fetch(`/api/carros/${id}`, { method: "DELETE" });
      if (res.ok) {
        alert("Veículo removido!");
        carregarDados();
      }
    } catch (error) {
      alert("Erro ao excluir.");
    }
  }

  // 3. STATUS (Atualiza Vendido/Disponível)
  async function handleUpdateStatus(id: number, novoStatus: string) {
    try {
      const res = await fetch(`/api/carros/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: novoStatus }),
      });
      if (res.ok) carregarDados();
    } catch (error) {
      console.error("Erro ao atualizar status");
    }
  }

  // 4. CADASTRO (Corrigido para converter Texto em Número para o Prisma)
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const dadosForm = Object.fromEntries(formData);

    // Ajuste crucial: Prisma exige números, o formulário entrega textos
    const payload = {
      ...dadosForm,
      ano: parseInt(dadosForm.ano as string),
      preco: parseFloat(dadosForm.preco as string),
      km: dadosForm.km ? parseInt(dadosForm.km as string) : 0,
    };

    try {
      const response = await fetch("/api/carros", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        alert("Veículo cadastrado com sucesso!");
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

  // Cálculo do Valor Total Seguro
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
          <div style={{ animation: "fadeIn 0.3s" }}>
            <h2 style={{ fontStyle: "italic", marginBottom: "20px" }}>
              RESUMO EXECUTIVO
            </h2>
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
          </div>
        )}

        {abaAtiva === "estoque" && (
          <div
            style={{
              animation: "fadeIn 0.3s",
              background: "#fff",
              borderRadius: "8px",
              overflow: "hidden",
            }}
          >
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead style={{ background: "#111", color: "#fff" }}>
                <tr>
                  <th style={thStyle}>VEÍCULO</th>
                  <th style={thStyle}>ANO</th>
                  <th style={thStyle}>PREÇO</th>
                  <th style={thStyle}>STATUS</th>
                  <th style={thStyle}>AÇÕES</th>
                </tr>
              </thead>
              <tbody>
                {carros.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      style={{ textAlign: "center", padding: "20px" }}
                    >
                      Nenhum carro cadastrado.
                    </td>
                  </tr>
                ) : (
                  carros.map((carro) => (
                    <tr
                      key={carro.id}
                      style={{ borderBottom: "1px solid #eee" }}
                    >
                      <td style={tdStyle}>
                        <strong>{carro.marca}</strong> {carro.modelo}
                      </td>
                      <td style={tdStyle}>{carro.ano}</td>
                      <td style={tdStyle}>
                        R$ {Number(carro.preco).toLocaleString("pt-BR")}
                      </td>
                      <td style={tdStyle}>
                        <select
                          value={carro.status}
                          onChange={(e) =>
                            handleUpdateStatus(carro.id, e.target.value)
                          }
                          style={{
                            padding: "4px",
                            fontSize: "0.7rem",
                            borderRadius: "4px",
                          }}
                        >
                          <option value="DISPONIVEL">DISPONÍVEL</option>
                          <option value="VENDIDO">VENDIDO</option>
                          <option value="RESERVADO">RESERVADO</option>
                        </select>
                      </td>
                      <td style={tdStyle}>
                        <button
                          onClick={() => handleExcluir(carro.id)}
                          style={btnExcluir}
                        >
                          EXCLUIR
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {abaAtiva === "cadastro" && (
          <div
            style={{
              animation: "fadeIn 0.3s",
              background: "#fff",
              padding: "30px",
              borderRadius: "8px",
            }}
          >
            <h2 style={{ marginBottom: "20px" }}>CADASTRAR VEÍCULO</h2>
            <form
              onSubmit={handleSubmit}
              style={{ display: "flex", flexDirection: "column", gap: "15px" }}
            >
              <div style={{ display: "flex", gap: "10px" }}>
                <input
                  name="marca"
                  placeholder="Marca (ex: BMW)"
                  required
                  style={inputStyle}
                />
                <input
                  name="modelo"
                  placeholder="Modelo (ex: M4)"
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
              <input
                name="km"
                placeholder="Quilometragem"
                type="number"
                style={inputStyle}
              />
              <input
                name="fotoUrl"
                placeholder="Link da Foto"
                style={inputStyle}
              />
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

// ESTILOS (Ajustados para consistência)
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
