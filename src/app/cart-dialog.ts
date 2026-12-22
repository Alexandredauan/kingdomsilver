import { Component, inject, signal } from '@angular/core';
import { AuthService } from './auth.service';
import { CartService } from './cart.service';
import { WHATSAPP, brl } from './data';
import { Login } from './login/login';

@Component({
  selector: 'app-cart-dialog',
  imports: [Login],
  styles: `:host ::ng-deep app-login > .btn-topo { color: var(--txt); border-color: var(--turq); width: 100%; }`,
  template: `
    <button type="button" class="btn btn-sacola" (click)="erro.set(''); dlg.showModal()">Sacola ({{ cart.itens().length }})</button>
    <dialog #dlg aria-label="Sua sacola">
      <h2>Sua sacola</h2>
      @for (i of cart.itens(); track $index) {
        <div class="item">
          <div><strong>{{ i.nome }}</strong><br><small>{{ i.detalhe }}</small><br>{{ brl(i.preco) }}</div>
          <button type="button" class="btn btn-link" [attr.aria-label]="'Remover ' + i.nome" (click)="cart.remover($index)">Remover</button>
        </div>
      } @empty { <p>Sua sacola está vazia. Escolha uma peça no catálogo.</p> }
      @if (cart.itens().length) {
        <p class="preco">Total: {{ brl(cart.total()) }}</p>
        @if (auth.usuario()) {
          <input #nome class="form-control mb-2" aria-label="Seu nome" placeholder="Seu nome" [value]="auth.usuario()?.nome ?? ''">
          <input #cidade class="form-control mb-2" aria-label="Sua cidade" placeholder="Sua cidade">
          @if (erro()) { <p role="alert" class="erro">{{ erro() }}</p> }
          <button type="button" class="btn btn-neon w-100" (click)="finalizar(nome.value.trim(), cidade.value.trim())">Finalizar pelo WhatsApp</button>
        } @else {
          <p>Para comprar, entre ou crie sua conta.</p>
          <app-login />
        }
      }
      <button type="button" class="btn btn-link" (click)="dlg.close()">Continuar comprando</button>
    </dialog>`,
})
export class CartDialog {
  protected readonly cart = inject(CartService);
  protected readonly auth = inject(AuthService);
  protected readonly erro = signal('');
  protected readonly brl = brl;

  protected finalizar(nome: string, cidade: string) {
    if (!this.auth.usuario()) return this.erro.set('Entre na sua conta para comprar.');
    if (!nome || !cidade) return this.erro.set('Informe seu nome e sua cidade.');
    if (!WHATSAPP) return this.erro.set('O WhatsApp da loja ainda não foi configurado.');
    const linhas = this.cart.itens().map(i => `- ${i.nome}${i.detalhe ? ` (${i.detalhe})` : ''}: ${brl(i.preco)}`);
    const msg = ['Olá! Quero fazer este pedido:', ...linhas, `Total: ${brl(this.cart.total())}`, `Nome: ${nome}`, `Cidade: ${cidade}`].join('\n');
    this.erro.set('');
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  }
}