import { Component } from '@angular/core';

@Component({
    selector: 'app-about',
    standalone: true,
    template: `
    <div class="about">
      <h2>Sobre</h2>
      <p>Esta é a página sobre da aplicação.</p>
    </div>
  `,
    styles: [`
    .about {
      padding: 1rem;
    }
  `]
})
export class AboutComponent { }