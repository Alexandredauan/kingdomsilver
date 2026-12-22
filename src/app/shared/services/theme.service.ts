import { Injectable, signal } from '@angular/core';
import { gravar, ler } from '../utils/storage';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly escuro = signal(ler('ks-tema', matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') === 'dark');
  constructor() { this.aplicar(); }
  trocar() {
    this.escuro.update(v => !v);
    gravar('ks-tema', this.aplicar());
  }
  private aplicar() {
    const tema = this.escuro() ? 'dark' : 'light';
    document.documentElement.dataset['theme'] = tema;
    document.documentElement.dataset['bsTheme'] = tema;
    return tema;
  }
}
