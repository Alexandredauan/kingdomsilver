/** Número com país e DDD, só dígitos. Ex.: 5561999999999 */
export const WHATSAPP: string = '(61) 9 8189-1299';

export const CATEGORIAS = ['Todos', 'Correntes', 'Pulseiras', 'Pingentes', 'Alianças'] as const;
export type Categoria = Exclude<(typeof CATEGORIAS)[number], 'Todos'>;
export interface Produto { id: number; nome: string; categoria: Categoria; preco: number; foto?: string; }


export const PRODUTOS: Produto[] = [
  { id: 1, nome: 'Corrente Grumet', categoria: 'Correntes', preco: 189.9, foto: 'corrente-grumet.jpg' },
  { id: 2, nome: 'Corrente Veneziana', categoria: 'Correntes', preco: 149.9 },
  { id: 3, nome: 'Pulseira Cartier', categoria: 'Pulseiras', preco: 119.9 },
  { id: 4, nome: 'Pulseira Riviera', categoria: 'Pulseiras', preco: 179.9 },
  { id: 5, nome: 'Pingente Cruz', categoria: 'Pingentes', preco: 69.9 },
  { id: 6, nome: 'Pingente Coroa', categoria: 'Pingentes', preco: 79.9 },
  { id: 7, nome: 'Par de Alianças Lisas', categoria: 'Alianças', preco: 229.9 },
  { id: 8, nome: 'Par de Alianças com Pedra', categoria: 'Alianças', preco: 269.9 },
];

export const brl = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export function ler<T>(chave: string, padrao: T): T {
  try { return JSON.parse(localStorage.getItem(chave) ?? 'null') ?? padrao; } catch { return padrao; }
}
export function gravar(chave: string, valor: unknown): void {
  try { localStorage.setItem(chave, JSON.stringify(valor)); } catch { /* armazenamento bloqueado */ }
}