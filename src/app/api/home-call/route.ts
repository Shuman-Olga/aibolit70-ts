import { NextResponse } from "next/server";

const RECIPIENT = "aibolit.tomsk@gmail.com";
const CONSENT_URL = "https://aibolit70.ru/docs/soglasie-na-obrabotku-personalnyh-dannyh-klientov-fizicheskih-lic.pdf";
const POLICY_URL = "https://aibolit70.ru/docs/politika-obrabotki-personalnyh-dannyh-ooo-ajbolit.pdf";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char] ?? char);
}

export async function POST(request: Request) {
  try {
    const body = await request.json() as { name?: unknown; phone?: unknown; consent?: unknown; website?: unknown };
    if (typeof body.website === "string" && body.website.trim()) {
      return NextResponse.json({ ok: true });
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    if (!name || name.length > 100 || !phone || phone.length > 30 || phone.length < 6 || !/[0-9]/.test(phone) || body.consent !== true) {
      return NextResponse.json({ error: "Проверьте заполнение формы и согласие на обработку данных." }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.RESEND_FROM_EMAIL;
    if (!apiKey || !from) {
      return NextResponse.json({ error: "Почтовый сервис ещё не настроен." }, { status: 503 });
    }

    const safeName = escapeHtml(name);
    const safePhone = escapeHtml(phone);
    const message = [
      "Новая заявка на вызов врача на дом",
      `Имя: ${name}`,
      `Телефон: ${phone}`,
      "Согласие на обработку персональных данных: предоставлено через форму сайта.",
      `Согласие: ${CONSENT_URL}`,
      `Политика: ${POLICY_URL}`,
    ].join("\n");

    const mailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [RECIPIENT],
        subject: "Заявка на вызов врача на дом — сайт Айболит",
        text: message,
        html: `<h2>Новая заявка на вызов врача на дом</h2><p><strong>Имя:</strong> ${safeName}</p><p><strong>Телефон:</strong> ${safePhone}</p><p>Согласие на обработку персональных данных: предоставлено через форму сайта.</p><p><a href="${CONSENT_URL}">Согласие</a> · <a href="${POLICY_URL}">Политика обработки персональных данных</a></p>`,
      }),
    });

    if (!mailResponse.ok) {
      return NextResponse.json({ error: "Не удалось отправить заявку. Попробуйте позже." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Некорректный запрос." }, { status: 400 });
  }
}
