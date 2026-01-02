// services/dataService.ts
// Centralized data operations with basic fallback logic.

type RecordType = 'sale' | 'purchase' | string;

async function tryFetchWithFallback(urls: string[], options: RequestInit = {}) {
  let lastError: any = null;
  for (const url of urls) {
    try {
      const res = await fetch(url, options);
      if (res.ok) return res;
      // non-OK response -> treat as error and try next
      lastError = new Error(`${res.status} ${res.statusText}`);
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}

export async function deleteRecord(type: RecordType, id: string) {
  // Primary endpoint
  const primary = `/api/${encodeURIComponent(type)}/${encodeURIComponent(id)}`;
  // Fallback endpoint (can be routed to a worker, queue, or alternative service)
  const fallback = `/api/fallback/${encodeURIComponent(type)}/${encodeURIComponent(id)}`;

  await tryFetchWithFallback([primary, fallback], { method: 'DELETE' });
  return true;
}

export async function returnSale(saleId: string) {
  const primary = `/api/sales/${encodeURIComponent(saleId)}/return`;
  const fallback = `/api/fallback/sales/${encodeURIComponent(saleId)}/return`;

  await tryFetchWithFallback([primary, fallback], { method: 'POST' });
  return true;
}

export async function returnPurchase(purchaseId: string) {
  const primary = `/api/purchases/${encodeURIComponent(purchaseId)}/return`;
  const fallback = `/api/fallback/purchases/${encodeURIComponent(purchaseId)}/return`;

  await tryFetchWithFallback([primary, fallback], { method: 'POST' });
  return true;
}

export default {
  deleteRecord,
  returnSale,
  returnPurchase,
};
