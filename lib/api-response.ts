import { NextResponse } from "next/server";

interface SuccessResponse<T> {
  success: true;
  data: T;
  meta?: unknown;
}

interface ErrorResponse {
  success: false;
  error: string;
}

export const ApiResponse = {
  success<T>(data: T, meta?: unknown) {
    const body: SuccessResponse<T> = {
      success: true,
      data,
      ...(meta ? { meta } : {}),
    };

    // Forçamos o retorno de um JSON claro com status 200
    return NextResponse.json(body, {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  },

  error(message: string, status = 400) {
    const body: ErrorResponse = {
      success: false,
      error: message || "Erro interno no servidor",
    };

    // Mesmo no erro, enviamos um JSON para o frontend não "quebrar"
    return NextResponse.json(body, {
      status,
      headers: { "Content-Type": "application/json" },
    });
  },
};
