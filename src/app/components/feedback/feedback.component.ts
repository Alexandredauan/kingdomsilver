import { Component, signal } from '@angular/core';

import { enviarWhatsApp } from '../../shared/utils/whatsapp';

@Component({
  selector: 'app-feedback',
  styleUrl: './feedback.component.scss',
  templateUrl: './feedback.component.html',
})
export class FeedbackComponent {
  protected readonly erro = signal('');

  protected enviar(nome: string, nota: string, texto: string) {
    if (!nome || !nota || !texto) return this.erro.set('Preencha nome, nota e comentário.');
    this.erro.set('');
    const msg = `Feedback da loja\nNome: ${nome}\nNota: ${nota} de 5\n${texto}`;
    if (!enviarWhatsApp(msg)) this.erro.set('O WhatsApp da loja ainda não foi configurado.');
  }
}
