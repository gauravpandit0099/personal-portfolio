import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {
  /* Career summary */
  stats = [
    { value: '4+', label: 'Years Experience' },
    { value: '10+', label: 'Projects Worked On' },
    { value: 'Full Stack', label: 'Primary Role' }
  ];

  /* Core technologies */
  technologies = [
    { name: 'PHP', dot: 'bg-[#504941]' },
    { name: 'Laravel', dot: 'bg-[#9A5B36]' },
    { name: 'Angular', dot: 'bg-[#7E4829]' },
    { name: 'React.js', dot: 'bg-[#2F5143]' },
    { name: 'MySQL', dot: 'bg-[#B37D4C]' },
    { name: 'TypeScript', dot: 'bg-[#504941]' },
    { name: 'REST APIs', dot: 'bg-[#2F5143]' },
    { name: 'React Native', dot: 'bg-[#2F5143]' }
  ];

  /* What I work on */
  capabilities = [
    {
      number: '01',
      title: 'Frontend Development',
      description:
        'Building responsive web interfaces and reusable components using Angular, React.js, TypeScript and JavaScript.'
    },
    {
      number: '02',
      title: 'Backend Development',
      description:
        'Developing Laravel applications, REST APIs, authentication, business logic and database-driven systems.'
    },
    {
      number: '03',
      title: 'Enterprise Systems',
      description:
        'Working on role-based applications, configurable workflows, multi-module platforms and business processes.'
    },
    {
      number: '04',
      title: 'Integration & Performance',
      description:
        'Integrating third-party APIs, payment services and background jobs while improving database and application performance.'
    }
  ];
}
