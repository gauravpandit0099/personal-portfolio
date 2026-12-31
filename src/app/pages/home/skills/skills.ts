import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class Skills {
  /* Technical skill groups */
  skillGroups = [
    {
      number: '01',
      title: 'Frontend',
      description: 'Building responsive and intuitive interfaces.',
      icon: 'UI',
      items: [
        { name: 'Angular' },
        { name: 'React.js' },
        { name: 'React Native' },
        { name: 'TypeScript' },
        { name: 'JavaScript' },
        { name: 'HTML / CSS' },
        { name: 'Tailwind CSS' }
      ]
    },
    {
      number: '02',
      title: 'Backend & APIs',
      description: 'Designing scalable backend systems and APIs.',
      icon: 'API',
      items: [
        { name: 'PHP' },
        { name: 'Laravel' },
        { name: 'REST APIs' },
        { name: 'Microservices' },
        { name: 'Authentication / Authrization' },
        { name: 'API Integration' }
      ]
    },
    {
      number: '03',
      title: 'Database & Architecture',
      description: 'Structuring reliable data and application architecture.',
      icon: 'DATA',
      items: [
        { name: 'MySQL' },
        { name: 'Database Design' },
        { name: 'RBAC' },
        { name: 'Queue Jobs' }
      ]
    },
    {
      number: '04',
      title: 'Tools & Practices',
      description: 'Tools that keep development structured and reliable.',
      icon: 'OPS',
      items: [
        { name: 'Git' },
        { name: 'GitHub' },
        { name: 'Postman' },
        { name: 'Jira' }
      ]
    }
  ];
}
