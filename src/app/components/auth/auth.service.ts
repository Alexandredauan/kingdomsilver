import { Conta, Usuario } from '../../interfaces/user.interface';
import { Injectable, signal } from '@angular/core';
import { gravar, ler } from '../../shared/utils/storage';


/** MODO DE TESTE: não é seguro. Troque o conteúdo desta classe por Firebase, Supabase ou API própria. */
@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly usuario = signal<Usuario | null>(null);

  initUser() { this.usuario.set(ler<Usuario | null>('ks-sessao', null)); }

  async criar(nome: string, email: string, senha: string): Promise<void> {
    const contas = ler<Conta[]>('ks-contas', []);
    if (contas.some(c => c.email === email)) throw new Error('Este e-mail já tem conta.');
    gravar('ks-contas', [...contas, { nome, email, senha: this.embaralhar(senha) }]);
    this.iniciar({ nome, email });
  }
  async entrar(email: string, senha: string): Promise<void> {
    const c = ler<Conta[]>('ks-contas', []).find(x => x.email === email && x.senha === this.embaralhar(senha));
    if (!c) throw new Error('E-mail ou senha incorretos.');
    this.iniciar({ nome: c.nome, email });
  }
  sair() { this.iniciar(null); }
  private iniciar(u: Usuario | null) { this.usuario.set(u); gravar('ks-sessao', u); }
  // Só evita guardar a senha em texto puro; não é criptografia.
  private embaralhar(t: string) { return [...t].reduce((h, c) => (h * 33 + c.charCodeAt(0)) >>> 0, 5381).toString(36); }
}
