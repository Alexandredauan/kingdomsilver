import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html', styleUrl: './login.component.scss',
})
export class LoginComponent {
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
