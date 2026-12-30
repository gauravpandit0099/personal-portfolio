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
      iconClass: 'text-[#8C5E3C] bg-[#F3EAE1] border-[#E4D5C6]',
      items: [
        { name: 'Angular', color: 'bg-[#8C5E3C]' },
        { name: 'React.js', color: 'bg-[#436153]' },
        { name: 'React Native', color: 'bg-[#7A543E]' },
        { name: 'TypeScript', color: 'bg-[#5A534B]' },
        { name: 'JavaScript', color: 'bg-[#A67C52]' },
        { name: 'HTML / CSS', color: 'bg-[#94765C]' },
        { name: 'Tailwind CSS', color: 'bg-[#436153]' }
      ]
    },
    {
      number: '02',
      title: 'Backend & APIs',
      description: 'Designing scalable backend systems and APIs.',
      icon: '⌘',
      iconClass: 'text-[#436153] bg-[#E6EFE9] border-[#CEDFD4]',
      items: [
        { name: 'PHP', color: 'bg-[#5A534B]' },
        { name: 'Laravel', color: 'bg-[#8C5E3C]' },
        { name: 'REST APIs', color: 'bg-[#436153]' },
        { name: 'Microservices', color: 'bg-[#7A543E]' },
        { name: 'JWT Authentication', color: 'bg-[#A67C52]' },
        { name: 'API Integration', color: 'bg-[#6E675E]' }
      ]
    },
    {
      number: '03',
      title: 'Database & Architecture',
      description: 'Structuring reliable data and application architecture.',
      icon: '◉',
      iconClass: 'text-[#6E5338] bg-[#F2ECE2] border-[#E0D5C5]',
      items: [
        { name: 'MySQL', color: 'bg-[#A67C52]' },
        { name: 'Database Design', color: 'bg-[#5A534B]' },
        { name: 'RBAC', color: 'bg-[#8C5E3C]' },
        { name: 'Queue Jobs', color: 'bg-[#436153]' }
      ]
    },
    {
      number: '04',
      title: 'Tools & Practices',
      description: 'Tools that keep development structured and reliable.',
      icon: '⌁',
      iconClass: 'text-[#4A433C] bg-[#EFEBE5] border-[#DCD4C9]',
      items: [
        { name: 'Git', color: 'bg-[#8C5E3C]' },
        { name: 'GitHub', color: 'bg-[#1A1816]' },
        { name: 'Postman', color: 'bg-[#A67C52]' },
        { name: 'Jira', color: 'bg-[#5A534B]' }
      ]
    }
  ];
}
