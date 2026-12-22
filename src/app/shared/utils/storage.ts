export function ler<T>(chave: string, padrao: T): T {
  try { return JSON.parse(localStorage.getItem(chave) ?? 'null') ?? padrao; } catch { return padrao; }
}
export function gravar(chave: string, valor: unknown): void {
  try { localStorage.setItem(chave, JSON.stringify(valor)); } catch { /* armazenamento bloqueado */ }
}
