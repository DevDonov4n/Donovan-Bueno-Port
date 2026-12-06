import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    return NextResponse.json({ success: false, message: "Formulário temporariamente indisponível." }, { status: 503 });
  }

  try {
    const incoming = await request.formData();
    const payload = new FormData();
    payload.append("access_key", accessKey);
    for (const key of ["name", "email", "message"]) {
      const value = incoming.get(key);
      if (typeof value === "string") payload.append(key, value);
    }

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: payload,
      cache: "no-store"
    });
    const data = await response.json();
    return NextResponse.json({ success: Boolean(data.success) }, { status: response.ok ? 200 : 502 });
  } catch {
    return NextResponse.json({ success: false, message: "Não foi possível enviar a mensagem." }, { status: 500 });
  }
}
