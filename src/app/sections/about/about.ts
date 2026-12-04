import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {

  readonly strengths = [
    {
      number: '01',
      title: 'Desarrollo Backend',
      description: 'Construcción de APIs REST, lógica de negocio y servicios empresariales.',
      technologies: 'Java · Spring Boot · Hibernate'
    },
    {
      number: '02',
      title: 'Desarrollo Frontend',
      description: 'Interfaces dinámicas, componentes reutilizables y aplicaciones web.',
      technologies: 'Angular · TypeScript · CSS'
    },
    {
      number: '03',
      title: 'Bases de datos',
      description: 'Diseño, consultas, relaciones y administración de información.',
      technologies: 'PostgreSQL · SQL'
    },
    {
      number: '04',
      title: 'Infraestructura',
      description: 'Contenedores, despliegues y administración de entornos de aplicaciones.',
      technologies: 'Docker · Jenkins · Linux'
    }
  ];

}
