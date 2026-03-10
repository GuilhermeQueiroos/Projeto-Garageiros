"use client";
import { useState } from "react";
import { toast } from "sonner";

export default function NovoCarro() {
  // 1. Crie o estado para controlar se o modal está aberto
  const [showSuccess, setShowSuccess] = useState(false);

  async function handleCadastrar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      const res = await fetch("/api/carros", {
        method: "POST",
        body: new FormData(e.currentTarget),
      });

      const data = await res.json(); // 🔥 sempre lê o JSON

      if (!res.ok || !data.success) {
        toast.error(data.error || "Erro ao salvar dados");
        return;
      }

      // ✅ SUCESSO
      setShowSuccess(true);

      setTimeout(() => {
        setShowSuccess(false);
        window.location.href = "/admin";
      }, 3000);
    } catch (error) {
      console.error(error);
      toast.error("Erro de conexão");
    }
  }

  return (
    <div className="container-geral">
      <form onSubmit={handleCadastrar}>
        {/* Seus inputs aqui... */}
        <button type="submit" className="btn-admin">
          Salvar Veículo
        </button>
      </form>

      {/* 3. O CÓDIGO DO MODAL GIGANTE AQUI NO FINAL */}
      {showSuccess && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="check-circle">
              <svg
                viewBox="0 0 24 24"
                width="60"
                height="60"
                stroke="#4CAF50"
                strokeWidth="3"
                fill="none"
              >
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <h2
              style={{ fontSize: "1.5rem", color: "#333", fontWeight: "600" }}
            >
              Dados salvos com sucesso
            </h2>
          </div>
        </div>
      )}
    </div>
  );
}
