"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface Carro {
  id: string;
  nome: string;
  marca: string;
  preco: number;
  imagem?: string;
}

export default function Page() {
  const [carros, setCarros] = useState<Carro[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  async function carregarCarros() {
    try {
      setLoading(true);
      const res = await fetch("/api/carros");

      if (!res.ok) {
        // Substituindo o alert por um log ou toast futuro para manter a elegância
        console.error("Erro ao acessar central");
        return;
      }

      const response = await res.json();
      setCarros(response.data || []);

      // MOSTRA O MODAL SOFISTICADO
      setShowModal(true);
      // Opcional: remover o timeout se quiser que o usuário clique em "Fechar"
      setTimeout(() => setShowModal(false), 4000);
    } catch (error) {
      console.error("Erro de conexão");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarCarros();
  }, []);

  return (
    <div className="container-geral">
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

      {loading && (
        <div style={{ textAlign: "center", padding: "100px", color: "#666" }}>
          <h2 style={{ fontStyle: "italic", fontWeight: "300" }}>
            Sincronizando estoque...
          </h2>
        </div>
      )}

      {!loading && (
        <main className="grid-catalogo">
          {carros.map((carro) => (
            <div key={carro.id} className="premium-card">
              <div className="car-image-container">
                {carro.imagem ? (
                  <img src={carro.imagem} alt={carro.nome} />
                ) : (
                  <div style={{ backgroundColor: "#eee", height: "100%" }} />
                )}
              </div>
              <h3>{carro.nome}</h3>
              <p>{carro.marca}</p>
              <div className="preco-tag">
                {carro.preco.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })}
              </div>
            </div>
          ))}
        </main>
      )}

      {/* ================= MODAL DE ELITE CENTRALIZADO ================= */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.85)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 99999,
            backdropFilter: "blur(10px)",
          }}
        >
          <div
            style={{
              backgroundColor: "#fff",
              width: "95%",
              maxWidth: "500px",
              padding: "80px 40px",
              borderRadius: "0px",
              textAlign: "center",
              position: "relative",
              boxShadow: "0 40px 100px rgba(0,0,0,0.6)",
              borderTop: "8px solid #800000",
            }}
            className="modal-entry-animation"
          >
            <div
              style={{
                width: "80px",
                height: "80px",
                border: "1px solid #eee",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 30px",
                backgroundColor: "#fcfcfc",
              }}
            >
              <svg
                viewBox="0 0 24 24"
                width="40"
                height="40"
                stroke="#800000"
                strokeWidth="1.5"
                fill="none"
              >
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>

            <h2
              style={{
                fontSize: "1.8rem",
                fontWeight: "900",
                textTransform: "uppercase",
                letterSpacing: "2px",
                color: "#000",
                margin: "0 0 10px 0",
                fontStyle: "italic",
              }}
            >
              Sincronização Concluída
            </h2>

            <p
              style={{
                color: "#666",
                fontSize: "0.9rem",
                textTransform: "uppercase",
                letterSpacing: "1px",
                marginBottom: "40px",
              }}
            >
              O estoque da Imperador Motors foi atualizado.
            </p>

            <button
              onClick={() => setShowModal(false)}
              style={{
                padding: "15px 50px",
                fontSize: "0.8rem",
                fontWeight: "900",
                letterSpacing: "2px",
                textTransform: "uppercase",
                border: "1px solid #000",
                backgroundColor: "#000",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              Fechar
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        .modal-entry-animation {
          animation: modalFadeIn 0.5s ease-out;
        }
        @keyframes modalFadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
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
