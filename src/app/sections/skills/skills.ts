
import { Component } from '@angular/core';

interface SkillCategory {
  number: string;
  title: string;
  description: string;
  icon: string;
  technologies: string[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class Skills {

  readonly categories: SkillCategory[] = [
    {
      number: '01',
      title: 'Desarrollo Backend',
      description: 'Desarrollo de servicios, APIs REST y lógica de negocio.',
      icon: '⚙',
      technologies: [
        'Java',
        'Spring Boot',
        'Hibernate',
        'JPA',
        'REST API',
        'Maven'
      ]
    },
    {
      number: '02',
      title: 'Desarrollo Frontend',
      description: 'Construcción de interfaces y aplicaciones web.',
      icon: '◈',
      technologies: [
        'Angular',
        'TypeScript',
        'JavaScript',
        'HTML5',
        'CSS3',
        'Bootstrap',
        'PrimeNG'
      ]
    },
    {
      number: '03',
      title: 'Bases de datos',
      description: 'Gestión de información, consultas y persistencia.',
      icon: '▤',
      technologies: [
        'PostgreSQL',
        'SQL'
      ]
    },
    {
      number: '04',
      title: 'Infraestructura y DevOps',
      description: 'Contenedores, servidores y despliegue de aplicaciones.',
      icon: '☁',
      technologies: [
        'Docker',
        'Jenkins',
        'Linux',
        'Tomcat',
        'Nginx'
      ]
    },
    {
      number: '05',
      title: 'Herramientas de desarrollo',
      description: 'Herramientas para desarrollo y control de versiones.',
      icon: '⌘',
      technologies: [
        'Git',
        'GitHub',
        'npm',
        'Maven'
      ]
    }
  ];

  readonly workflow = [
    'Análisis de requerimientos',
    'Desarrollo de funcionalidades',
    'Integración de servicios',
    'Gestión de bases de datos',
    'Pruebas y mantenimiento',
    'Despliegue de aplicaciones'
  ];
}
