
import { Component } from '@angular/core';

interface ExperienceItem {
  period: string;
  duration: string;
  position: string;
  company: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [],
  templateUrl: './experience.html',
  styleUrl: './experience.css'
})
export class Experience {

  readonly experiences: ExperienceItem[] = [
    {
      period: 'Diciembre 2022 – Diciembre 2026',
      duration: '4 años',
      position: 'Desarrollador Full Stack',
      company: 'Empresa de desarrollo de software',

      description:
        'Desarrollo de soluciones tecnológicas para proyectos municipales, participando en la construcción, mantenimiento y evolución de sistemas web empresariales de gestión catastral y administrativa.',

      responsibilities: [
        'Desarrollo de interfaces y módulos funcionales utilizando Angular y TypeScript.',
        'Implementación de servicios backend y APIs REST con Java y Spring Boot.',
        'Desarrollo de funcionalidades para sistemas de gestión catastral y administrativa.',
        'Implementación de procesos, trámites y reglas de negocio.',
        'Integración entre componentes frontend y servicios backend.',
        'Diseño y optimización de consultas SQL en PostgreSQL.',
        'Mantenimiento, depuración y resolución de incidencias en aplicaciones.',
        'Trabajo con entornos y despliegues utilizando Docker, Jenkins y Tomcat.'
      ],

      technologies: [
        'Java',
        'Spring Boot',
        'Angular',
        'TypeScript',
        'PostgreSQL',
        'Hibernate / JPA',
        'Docker',
        'Jenkins',
        'Tomcat',
        'Linux'
      ]
    },
    {
      period: 'Enero 2022 – Noviembre 2022',
      duration: '11 meses',
      position: 'Pasante de Desarrollo de Software',
      company: 'Empresa de desarrollo de software',

      description:
        'Experiencia inicial en el entorno profesional de desarrollo de software, participando en actividades de programación y aprendizaje de procesos de trabajo.',

      responsibilities: [
        'Participación en actividades de desarrollo de software.',
        'Apoyo en tareas de programación y mantenimiento.',
        'Colaboración con el equipo de desarrollo.',
        'Aprendizaje de herramientas y procesos utilizados en proyectos de software.'
      ],

      technologies: []
    },
    {
      period: 'Septiembre 2018 – Agosto 2019',
      duration: '1 año',
      position: 'Técnico de Terminales Punto de Venta',
      company: 'Sector de servicios tecnológicos',

      description:
        'Experiencia técnica relacionada con terminales de punto de venta utilizadas para operaciones con tarjetas de crédito y débito.',

      responsibilities: [
        'Trabajo técnico con terminales de punto de venta.',
        'Atención a actividades relacionadas con equipos de pago electrónico.'
      ],

      technologies: [
        'Terminales TPV',
        'Medios de pago',
        'Soporte técnico'
      ]
    }
  ];

  readonly achievements = [
    {
      number: '01',
      title: 'Sistemas empresariales',
      description:
        'Desarrollo y mantenimiento de soluciones tecnológicas para procesos catastrales y administrativos.'
    },
    {
      number: '02',
      title: 'Desarrollo Full Stack',
      description:
        'Construcción de funcionalidades frontend y backend, integrando servicios y bases de datos.'
    },
    {
      number: '03',
      title: 'Infraestructura tecnológica',
      description:
        'Trabajo con contenedores, servidores y herramientas para despliegue y mantenimiento de aplicaciones.'
    }
  ];

}
