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
    { name: 'PHP' },
    { name: 'Laravel' },
    { name: 'Angular' },
    { name: 'React.js' },
    { name: 'MySQL' },
    { name: 'JavaScript' },
    { name: 'TypeScript' },
    { name: 'REST APIs' },
    { name: 'React Native' },
    { name: 'Microservices' },
  ];

  /* What I work on */
  capabilities = [
    {
      number: '01',
      title: 'Frontend Development',
      description:
        'Responsive web interfaces and reusable components using Angular, React.js, and TypeScript.'
    },
    {
      number: '02',
      title: 'Backend Development',
      description:
        'Laravel applications, REST APIs, authentication, business logic, and database systems.'
    },
    {
      number: '03',
      title: 'Enterprise Systems',
      description:
        'Role-based applications, configurable workflows, multi-module platforms, and business logic.'
    },
    {
      number: '04',
      title: 'Integration & Scale',
      description:
        'Third-party APIs, payment gateways, background queues, and query performance.'
    }
  ];
}
