
import { Component } from '@angular/core';

interface ContactOption {
  icon: string;
  title: string;
  value: string;
  description: string;
  url: string;
  label: string;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {

  readonly email = 'mtrtrabajo94@gmail.com';

  readonly contacts: ContactOption[] = [
    {
      icon: '✉',
      title: 'Correo electrónico',
      value: 'mtrtrabajo94@gmail.com',
      description: 'Escríbeme directamente para conversar.',
      url: 'mailto:mtrtrabajo94@gmail.com',
      label: 'Enviar correo'
    },
    {
      icon: 'in',
      title: 'LinkedIn',
      value: 'Miguel Ángel Terrazas Rangel',
      description: 'Conectemos profesionalmente.',
      url: 'https://www.linkedin.com/in/m%C3%ADguel-%C3%A1ngel-terrazas-rangel-059066127/',
      label: 'Visitar perfil'
    },
    {
      icon: '⌘',
      title: 'GitHub',
      value: '@mixbkacl',
      description: 'Conoce mis proyectos y código.',
      url: 'https://github.com/mixbkacl',
      label: 'Ver repositorios'
    }
  ];

}
