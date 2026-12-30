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
    { name: 'PHP', dot: 'bg-[#787066]' },
    { name: 'Laravel', dot: 'bg-[#8C5E3C]' },
    { name: 'Angular', dot: 'bg-[#7A543E]' },
    { name: 'React.js', dot: 'bg-[#436153]' },
    { name: 'MySQL', dot: 'bg-[#A67C52]' },
    { name: 'TypeScript', dot: 'bg-[#5A534B]' },
    { name: 'REST APIs', dot: 'bg-[#436153]' },
    { name: 'React Native', dot: 'bg-[#6E675E]' }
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
