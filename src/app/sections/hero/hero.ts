import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css'
})
export class Hero {

  readonly technologies = [
    'Java',
    'Spring Boot',
    'Angular',
    'TypeScript',
    'PostgreSQL',
    'Docker'
  ];

}
