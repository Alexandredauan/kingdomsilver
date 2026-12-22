import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {

  protected readonly equipe = [
    {
      foto: 'Alexandre', nome: 'Alexandre Dauan', cargo: 'Fundador e proprietário',
      bio: 'Alexandre é o fundador e idealizador do projeto. Estudante de Educação Física, atua como estagiário na Smart Fit e também integra a equipe de TI. Com formação prevista para daqui a dois anos, une a paixão pelo esporte, a visão estratégica de negócio e o conhecimento técnico para construir e impulsionar o Corredor por Esporte.'
    },
    {
      foto: 'talita', nome: 'Talita', cargo: 'Proprietária',
      bio: 'Talita é cantora e dona da loja. Com sensibilidade artística e visão empreendedora, ela une criatividade e gestão no dia a dia do negócio. Sua presença traz identidade, cuidado com a experiência do cliente e um olhar atento aos detalhes que fazem a diferença.'
    },
    {
      foto: 'Luis', nome: 'Luis Eduardo', cargo: 'Socio e responsável pelo TI',
      bio: 'Luis é amigo de longa data e sócio responsável pelo TI. Entusiasta da corrida, ele cuida da estrutura técnica, dos sistemas e da operação digital do projeto, garantindo estabilidade, eficiência e suporte contínuo para o crescimento da equipe.'
    },
  ];
}
