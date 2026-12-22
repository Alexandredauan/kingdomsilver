import { Component, computed, signal } from '@angular/core';
import { CATEGORIAS, PRODUTOS } from '../../shared/data/products';
import { ProductCardComponent } from '../product-card/product-card.component';

@Component({
  selector: 'app-catalogo',
  imports: [ProductCardComponent],
  templateUrl: './catalog.component.html', styleUrl: './catalog.component.scss',
})
export class CatalogComponent {
  protected readonly categorias = CATEGORIAS;
  protected readonly filtro = signal<(typeof CATEGORIAS)[number]>('Todos');
  protected readonly lista = computed(() => PRODUTOS.filter(p => this.filtro() === 'Todos' || p.categoria === this.filtro()));
}
