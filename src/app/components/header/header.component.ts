import { Component, inject } from '@angular/core';
import { ThemeService } from '../../shared/services/theme.service';
import { LoginComponent } from '../auth/login/login.component';
import { CartDialogComponent } from '../cart/cart-dialog.component';
import { LogoComponent } from '../logo/logo.component';

@Component({
  selector: 'app-cabecalho',
  imports: [LogoComponent, LoginComponent, CartDialogComponent],
  templateUrl: './header.component.html', styleUrl: './header.component.scss',
})
export class HeaderComponent {
  protected readonly tema = inject(ThemeService);
}
