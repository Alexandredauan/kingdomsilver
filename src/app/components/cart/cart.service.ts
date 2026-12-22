import { Item } from '../../interfaces/cart-item.interface';
import { Injectable, computed, signal } from '@angular/core';
import { gravar, ler } from '../../shared/utils/storage';


@Injectable({ providedIn: 'root' })
export class CartService {
  readonly itens = signal<Item[]>(ler<Item[]>('ks-sacola', []));
  readonly total = computed(() => this.itens().reduce((s, i) => s + i.preco, 0));
  adicionar(item: Item) { this.salvar([...this.itens(), item]); }
  remover(indice: number) { this.salvar(this.itens().filter((_, i) => i !== indice)); }
  private salvar(lista: Item[]) { this.itens.set(lista); gravar('ks-sacola', lista); }
}
