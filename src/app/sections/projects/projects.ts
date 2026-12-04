import { Component } from '@angular/core';

interface Project {
  number: string;
  category: string;
  title: string;
  description: string;
  technologies: string[];
  icon: string;
  type: string;
  link?: string;
  linkLabel?: string;
  featured: boolean;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects {

  readonly projects: Project[] = [
    {
      number: '01',
      category: 'EXPERIENCIA PROFESIONAL',
      title: 'Sistema de Gestión Catastral',
      description:
        'Participación en el desarrollo y mantenimiento de una plataforma empresarial para la gestión catastral municipal, incluyendo predios, trámites, actos administrativos e integración de procesos de negocio.',
      technologies: [
        'Java',
        'Spring Boot',
        'Angular',
        'PostgreSQL',
        'Hibernate',
        'Docker'
      ],
      icon: '🏢',
      type: 'Proyecto empresarial',
      featured: true
    },
    {
      number: '02',
      category: 'INFRAESTRUCTURA PERSONAL',
      title: 'Servidor Linux',
      description:
        'Implementación y administración de un entorno de servidor personal, configurando servicios web, Nginx, Docker y herramientas para supervisión y administración.',
      technologies: [
        'Linux',
        'Docker',
        'Nginx',
        'PHP',
        'Bash'
      ],
      icon: '🖥️',
      type: 'Proyecto personal',
      featured: false
    },
    {
      number: '03',
      category: 'DESARROLLO WEB',
      title: 'Cómo Hablar con la IA',
      description:
        'Proyecto web educativo enfocado en compartir conocimientos, ejemplos y recursos para aprender a utilizar herramientas de inteligencia artificial.',
      technologies: [
        'HTML',
        'CSS',
        'JavaScript',
        'GitHub Pages'
      ],
      icon: '🤖',
      type: 'Proyecto personal',
      link: 'https://mixbkacl.github.io/comohablarconia/index.html',
      linkLabel: 'Visitar proyecto',
      featured: false
    }
  ];

}
