import { Routes } from '@angular/router';
import { CatalogComponent } from './components/catalog/catalog.component';
import { FeedbackComponent } from './components/feedback/feedback.component';
import { AboutComponent } from './components/about/about.component';

export const routes: Routes = [
  { path: '', component: CatalogComponent, title: 'Kingdom Silver | Loja' },
  { path: 'quem-somos', component: AboutComponent, title: 'Kingdom Silver | Quem somos' },
  { path: 'feedback', component: FeedbackComponent, title: 'Kingdom Silver | Feedback' },
  { path: '**', redirectTo: '' },
];
