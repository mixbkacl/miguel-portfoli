import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {

  readonly currentYear = new Date().getFullYear();

  readonly navigation = [
    { label: 'Inicio', url: '#inicio' },
    { label: 'Sobre mí', url: '#sobre-mi' },
    { label: 'Habilidades', url: '#habilidades' },
    { label: 'Experiencia', url: '#experiencia' },
    { label: 'Proyectos', url: '#proyectos' },
    { label: 'Contacto', url: '#contacto' }
  ];

  readonly socialLinks = [
    {
      label: 'GitHub',
      url: 'https://github.com/mixbkacl'
    },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/m%C3%ADguel-%C3%A1ngel-terrazas-rangel-059066127/'
    },
    {
      label: 'Email',
      url: 'mailto:mtrtrabajo94@gmail.com'
    }
  ];

}
