import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  template: `
    @if (auth.usuario(); as u) {
      <button type="button" class="btn btn-topo" (click)="auth.sair()">Sair ({{ u.nome }})</button>
    } @else {
      <button type="button" class="btn btn-topo" (click)="erro.set(''); dlg.showModal()">Entrar</button>
    }
    <dialog #dlg aria-label="Conta do cliente">
      <h2>{{ novo() ? 'Criar conta' : 'Entrar' }}</h2>
      <p class="aviso">Modo de teste: os dados ficam só neste navegador e não são seguros. Não use uma senha real.</p>
      @if (novo()) { <input #nome class="form-control mb-2" aria-label="Nome" placeholder="Nome" autocomplete="name"> }
      <input #email class="form-control mb-2" type="email" aria-label="E-mail" placeholder="E-mail" autocomplete="email">
      <input #senha class="form-control mb-2" type="password" aria-label="Senha" placeholder="Senha (mínimo 6)">
      @if (erro()) { <p role="alert" class="erro">{{ erro() }}</p> }
      <button type="button" class="btn btn-neon w-100" (click)="enviar(email.value, senha.value, $any(dlg).querySelector('[aria-label=Nome]')?.value ?? '', dlg); senha.value = ''">{{ novo() ? 'Criar conta' : 'Entrar' }}</button>
      <button type="button" class="btn btn-link" (click)="novo.set(!novo()); erro.set('')">{{ novo() ? 'Já tenho conta' : 'Criar conta' }}</button>
      <button type="button" class="btn btn-link" (click)="dlg.close()">Fechar</button>
    </dialog>`,
})
export class Login {
  protected readonly auth = inject(AuthService);
  protected readonly novo = signal(false);
  protected readonly erro = signal('');

  async enviar(email: string, senha: string, nome: string, dlg: HTMLDialogElement) {
    email = email.trim().toLowerCase();
    if (this.novo() && !nome.trim()) return this.erro.set('Informe seu nome.');
    if (!/^\S+@\S+\.\S+$/.test(email)) return this.erro.set('Informe um e-mail válido.');
    if (senha.length < 6) return this.erro.set('A senha precisa de pelo menos 6 caracteres.');
    try {
      await (this.novo() ? this.auth.criar(nome.trim(), email, senha) : this.auth.entrar(email, senha));
      this.erro.set('');
      dlg.close();
    } catch (e) { this.erro.set((e as Error).message); }
  }
}
