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
      duration: 'Current Role',
      type: 'Full Time',
      isCurrent: true,
      summary:
        'Engineering enterprise web applications end to end across Laravel APIs, React.js interfaces, and MySQL architecture.',
      highlights: [
        'Built multi-module business workflows with granular RBAC and approvals.',
        'Developed reusable frontend components and RESTful API integrations.',
        'Contributed to scalable architecture, queues, and database performance.'
      ],
      technologies: [
        { name: 'Laravel', dot: 'bg-[#9A5B36]' },
        { name: 'React.js', dot: 'bg-[#2F5143]' },
        { name: 'MySQL', dot: 'bg-[#B37D4C]' },
        { name: 'REST APIs', dot: 'bg-[#2F5143]' },
        { name: 'Microservices', dot: 'bg-[#504941]' },
        { name: 'Git', dot: 'bg-[#9A5B36]' }
      ]
    },
    {
      number: '01',
      role: 'Mobile & Web Developer',
      company: 'Devyani Technologies',
      location: 'Indore (M.P.), India',
      period: 'Sep 2022 — March 2024',
      duration: '1 yr 7 mos',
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
        { name: 'React Native', dot: 'bg-[#2F5143]' },
        { name: 'Angular', dot: 'bg-[#9A5B36]' },
        { name: 'TypeScript', dot: 'bg-[#504941]' },
        { name: 'JavaScript', dot: 'bg-[#B37D4C]' },
        { name: 'Postman', dot: 'bg-[#7E4829]' },
        { name: 'Jira', dot: 'bg-[#2F5143]' }
      ]
    }
  ];
}
