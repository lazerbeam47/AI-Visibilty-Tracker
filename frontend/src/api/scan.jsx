const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

export async function runScan(payload) {
  const res = await fetch(`${API_URL}/scan`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || "Scan failed");
  }

  return res.json();
}
