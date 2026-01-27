"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Page() {
  const [carros, setCarros] = useState([]);

  // Busca os carros do banco de dados ao carregar a página
  async function carregarCarros() {
    try {
      const res = await fetch("/api/carros");
      const data = await res.json();
      if (res.ok) {
        // Mostra apenas carros com status "DISPONIVEL" no catálogo
        const disponiveis = data.filter((c: any) => c.status === "DISPONIVEL");
        setCarros(disponiveis);
      }
    } catch (error) {
      console.error("Erro ao carregar catálogo:", error);
    }
  }

  useEffect(() => {
    carregarCarros();
  }, []);

  return (
    <div className="container-geral">
      {/* HEADER */}
      <header className="header-elite">
        <div className="logo">
          IMPERADOR<span>MOTORS</span>
        </div>

        <div className="catalogo-titulo">
          <h1>Catálogo de Elite</h1>
        </div>

        <div className="acoes">
          <Link href="/login" className="btn-admin">
            Área do Proprietário
          </Link>
        </div>
      </header>

      {/* GRID DE CARROS DINÂMICO */}
      <main className="grid-catalogo">
        {carros.length === 0 ? (
          <p
            style={{
              textAlign: "center",
              gridColumn: "1/-1",
              padding: "50px",
              color: "#888",
            }}
          >
            Nenhum veículo disponível no momento.
          </p>
        ) : (
          carros.map((carro: any) => (
            <div key={carro.id} className="premium-card">
              <div className="car-image-container">
                {carro.fotoUrl ? (
                  <img
                    src={carro.fotoUrl}
                    alt={`${carro.marca} ${carro.modelo}`}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  <div
                    style={{
                      background: "#eee",
                      height: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#ccc",
                    }}
                  >
                    SEM FOTO
                  </div>
                )}
              </div>

              <h3 style={titleStyle}>
                {carro.marca} {carro.modelo}
              </h3>

              <p style={infoStyle}>
                {carro.ano} • {Number(carro.km).toLocaleString("pt-BR")} KM •{" "}
                {carro.cor || "COR NÃO INFORMADA"}
              </p>

              <div style={priceStyle}>
                R$ {Number(carro.preco).toLocaleString("pt-BR")}
              </div>
            </div>
          ))
        )}
      </main>
    </div>
  );
}

// Estilos rápidos para manter o padrão "Elite"
const titleStyle = {
  margin: "0",
  fontSize: "1.1rem",
  fontWeight: "900",
  textTransform: "uppercase" as "uppercase",
};
const infoStyle = {
  color: "#666",
  fontSize: "0.8rem",
  margin: "5px 0",
  fontStyle: "italic",
};
const priceStyle = {
  fontSize: "1.3rem",
  fontWeight: "900",
  marginTop: "10px",
  color: "#000",
};
