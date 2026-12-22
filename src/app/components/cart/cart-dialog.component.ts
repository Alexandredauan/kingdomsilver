import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../auth/auth.service';
import { CartService } from './cart.service';
import { brl } from '../../shared/data/products';
import { LoginComponent } from '../auth/login/login.component';

import { enviarWhatsApp } from '../../shared/utils/whatsapp';

@Component({
  selector: 'app-cart-dialog',
  imports: [LoginComponent],
  styleUrl: './cart-dialog.component.scss',
  templateUrl: './cart-dialog.component.html',
})
export class CartDialogComponent {
  protected readonly cart = inject(CartService);
  protected readonly auth = inject(AuthService);
  protected readonly erro = signal('');
  protected readonly brl = brl;

  protected finalizar(nome: string, cidade: string) {
    if (!this.auth.usuario()) return this.erro.set('Entre na sua conta para comprar.');
    if (!nome || !cidade) return this.erro.set('Informe seu nome e sua cidade.');
    const linhas = this.cart.itens().map(i => `- ${i.nome}${i.detalhe ? ` (${i.detalhe})` : ''}: ${brl(i.preco)}`);
    const msg = ['Olá! Quero fazer este pedido:', ...linhas, `Total: ${brl(this.cart.total())}`, `Nome: ${nome}`, `Cidade: ${cidade}`].join('\n');
    this.erro.set('');
    if (!enviarWhatsApp(msg)) this.erro.set('O WhatsApp da loja ainda não foi configurado.');
  }
}
