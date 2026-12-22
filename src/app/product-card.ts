import { Component, computed, inject, input, signal } from '@angular/core';
import { CartService } from './cart.service';
import { Produto, brl } from './data';

@Component({
  selector: 'app-product-card',
  styles: `.foto-real { width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 10px; }`,
  template: `
    @let p = produto();
    @if (p.foto) {
      <img class="foto-real" [src]="'fotos/' + p.foto" [alt]="p.nome" loading="lazy">
    } @else {
      <div class="foto" [attr.data-cat]="p.categoria" role="img" [attr.aria-label]="'Foto em breve: ' + p.nome"><i></i><small>Foto em breve</small></div>
    }
    <h3>{{ p.nome }}</h3>
    <p class="preco">{{ preco }}</p>
    @for (rotulo of campos(); track rotulo) {
      <select #s class="form-select mb-2" [attr.aria-label]="rotulo + ' de ' + p.nome" (change)="escolher($index, s.value)">
        <option value="">{{ rotulo }}</option>
        @for (t of tamanhos(); track t) { <option [value]="t" [selected]="escolhas()[$index] === t">{{ t }}</option> }
      </select>
    }
    @if (grava()) {
      <input #g class="form-control mb-2" maxlength="25" placeholder="Gravação (a combinar)" [attr.aria-label]="'Gravação opcional em ' + p.nome">
    }
    @if (erro()) { <p role="alert" class="erro">Escolha o tamanho antes de adicionar.</p> }
    <button type="button" class="btn btn-neon mt-auto" (click)="adicionar()">{{ ok() ? 'Adicionado. Adicionar outro' : 'Adicionar à sacola' }}</button>`,
})
export class ProductCard {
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