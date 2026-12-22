import { Component, computed, inject, signal } from '@angular/core';
import { CartDialog } from './cart-dialog';
import { CATEGORIAS, PRODUTOS } from './data';
import { Login } from './login/login';
import { ProductCard } from './product-card';
import { ThemeService } from './theme.service';

@Component({ selector: 'app-root', imports: [ProductCard, CartDialog, Login], templateUrl: './app.html' })
export class App {
  protected readonly tema = inject(ThemeService);
  protected readonly categorias = CATEGORIAS;
  protected readonly filtro = signal<(typeof CATEGORIAS)[number]>('Todos');
  protected readonly lista = computed(() => PRODUTOS.filter(p => this.filtro() === 'Todos' || p.categoria === this.filtro()));
}
