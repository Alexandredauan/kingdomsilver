import { Component, OnInit, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './components/auth/auth.service';
import { HeaderComponent } from './components/header/header.component';
import { ThemeService } from './shared/services/theme.service';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  private readonly auth = inject(AuthService);
  // Cria o serviço na abertura para aplicar o tema salvo.
  private readonly theme = inject(ThemeService);

  ngOnInit(): void {
    this.auth.initUser();
  }
}
