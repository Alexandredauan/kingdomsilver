export type Categoria = 'Correntes' | 'Pulseiras' | 'Pingentes' | 'Alianças';

export interface Produto { id: number; nome: string; categoria: Categoria; preco: number; foto?: string; }
