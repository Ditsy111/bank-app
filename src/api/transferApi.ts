import { API_BASE_URL, getAuthHeaders } from "./apiUtils";

const BASE_URL = `${API_BASE_URL}/api`;

export async function transferMoney(from: string, to: string, amount: number) {
  const res = await fetch(`${BASE_URL}/transfers`, {
    method: "POST",
    headers: {
      ...getAuthHeaders(),
      "Content-Type": "application/json",
      "Idempotency-Key": crypto.randomUUID()
    },
    body: JSON.stringify({ from, to, amount })
  });

  if (!res.ok) {
  const errorText = await res.text();
  throw new Error(errorText || "Transfer failed");
}
return res.text();
}