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
      icon: '</>',
      iconClass: 'text-[#7E4829] bg-[#F2E2D5] border-[#DFC6B1]',
      items: [
        { name: 'Angular', color: 'bg-[#9A5B36]' },
        { name: 'React.js', color: 'bg-[#2F5143]' },
        { name: 'React Native', color: 'bg-[#7E4829]' },
        { name: 'TypeScript', color: 'bg-[#504941]' },
        { name: 'JavaScript', color: 'bg-[#B37D4C]' },
        { name: 'HTML / CSS', color: 'bg-[#9A5B36]' },
        { name: 'Tailwind CSS', color: 'bg-[#2F5143]' }
      ]
    },
    {
      number: '02',
      title: 'Backend & APIs',
      description: 'Designing scalable backend systems and APIs.',
      icon: '⌘',
      iconClass: 'text-[#244034] bg-[#DDE8E1] border-[#BED0C5]',
      items: [
        { name: 'PHP', color: 'bg-[#504941]' },
        { name: 'Laravel', color: 'bg-[#9A5B36]' },
        { name: 'REST APIs', color: 'bg-[#2F5143]' },
        { name: 'Microservices', color: 'bg-[#7E4829]' },
        { name: 'JWT Authentication', color: 'bg-[#B37D4C]' },
        { name: 'API Integration', color: 'bg-[#2F5143]' }
      ]
    },
    {
      number: '03',
      title: 'Database & Architecture',
      description: 'Structuring reliable data and application architecture.',
      icon: '◉',
      iconClass: 'text-[#7E4829] bg-[#EFE3D2] border-[#DCC8B0]',
      items: [
        { name: 'MySQL', color: 'bg-[#B37D4C]' },
        { name: 'Database Design', color: 'bg-[#504941]' },
        { name: 'RBAC', color: 'bg-[#9A5B36]' },
        { name: 'Queue Jobs', color: 'bg-[#2F5143]' }
      ]
    },
    {
      number: '04',
      title: 'Tools & Practices',
      description: 'Tools that keep development structured and reliable.',
      icon: '⌁',
      iconClass: 'text-[#244034] bg-[#E2EAE4] border-[#C5D5CA]',
      items: [
        { name: 'Git', color: 'bg-[#9A5B36]' },
        { name: 'GitHub', color: 'bg-[#1C1917]' },
        { name: 'Postman', color: 'bg-[#B37D4C]' },
        { name: 'Jira', color: 'bg-[#2F5143]' }
      ]
    }
  ];
}
