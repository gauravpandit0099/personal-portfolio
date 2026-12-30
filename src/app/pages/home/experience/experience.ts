import { Component } from '@angular/core';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [],
  templateUrl: './experience.html',
  styleUrl: './experience.css'
})
export class Experience {
  experiences = [
    {
      number: '02',
      role: 'Full Stack Developer',
      company: 'VidyaGxP Private Limited',
      location: 'Indore (M.P.), India',
      period: 'May 2024 — Present',
      duration: 'Current',
      type: 'Full Time',
      isCurrent: true,
      summary:
        'Engineering enterprise web applications end to end across Laravel APIs, React.js interfaces, and MySQL architecture.',
      highlights: [
        'Built multi-module business workflows with granular RBAC and digital approvals.',
        'Developed reusable frontend components and RESTful API integrations.',
        'Contributed to scalable architecture, queue jobs, and database performance.'
      ],
      technologies: [
        { name: 'Laravel' },
        { name: 'React.js' },
        { name: 'MySQL' },
        { name: 'REST APIs' },
        { name: 'Microservices' },
        { name: 'Git' }
      ]
    },
    {
      number: '01',
      role: 'Mobile & Web Developer',
      company: 'Devyani Technologies',
      location: 'Indore (M.P.), India',
      period: 'Sep 2022 — March 2024',
      duration: '1y 7m',
      type: 'Full Time',
      isCurrent: false,
      summary:
        'Delivered responsive web and cross-platform mobile apps using Angular, React Native, TypeScript, and JavaScript.',
      highlights: [
        'Built modular UI components and smooth user flows across web & mobile.',
        'Integrated frontend applications with REST APIs and third-party services.',
        'Collaborated with product teams using Git, Postman, and Jira.'
      ],
      technologies: [
        { name: 'React Native' },
        { name: 'Angular' },
        { name: 'TypeScript' },
        { name: 'JavaScript' },
        { name: 'Postman' },
        { name: 'Jira' }
      ]
    }
  ];
}
