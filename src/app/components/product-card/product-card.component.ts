import { Component, computed, inject, input, signal } from '@angular/core';
import { CartService } from '../cart/cart.service';
import { Produto } from '../../interfaces/product.interface';
import { brl } from '../../shared/data/products';

@Component({
  selector: 'app-product-card',
  styleUrl: './product-card.component.scss',
  templateUrl: './product-card.component.html',
})
export class ProductCardComponent {
  readonly produto = input.required<Produto>();
  private readonly cart = inject(CartService);
  protected readonly escolhas = signal<string[]>([]);
  protected readonly erro = signal(false);
  protected readonly ok = signal(false);
  protected get preco() { return brl(this.produto().preco); }

  protected readonly campos = computed(() => ({
    Correntes: ['Comprimento'], Pulseiras: ['Tamanho'], Pingentes: [], 'Alianças': ['Aro da aliança 1', 'Aro da aliança 2'],
  })[this.produto().categoria]);
  protected readonly tamanhos = computed(() => {
    switch (this.produto().categoria) {
      case 'Correntes': return ['45 cm', '50 cm', '60 cm', '70 cm'];
      case 'Pulseiras': return ['17 cm', '19 cm', '21 cm'];
      case 'Alianças': return Array.from({ length: 21 }, (_, i) => `Aro ${i + 10}`);
      default: return [];
    }
  });
  protected readonly grava = computed(() => ['Alianças', 'Pingentes'].includes(this.produto().categoria));

  protected escolher(i: number, v: string) {
    const lista = [...this.escolhas()];
    lista[i] = v;
    this.escolhas.set(lista);
    this.erro.set(false);
  }
  protected adicionar() {
    const tamanhos = this.campos().map((_, i) => this.escolhas()[i]);
    if (tamanhos.some(t => !t)) return this.erro.set(true);
    const campo = document.querySelector<HTMLInputElement>(`[aria-label="Gravação opcional em ${this.produto().nome}"]`);
    const texto = campo?.value.trim();
    const detalhe = [tamanhos.join(' e '), texto ? `gravação "${texto}" (a combinar)` : ''].filter(Boolean).join(', ');
    this.cart.adicionar({ nome: this.produto().nome, preco: this.produto().preco, detalhe });
    if (campo) campo.value = '';
    this.ok.set(true);
  }
}
