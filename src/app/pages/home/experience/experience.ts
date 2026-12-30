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
      number: '01',
      role: 'Full Stack Developer',
      company: 'VidyaGxP Private Limited',
      location: 'Indore (M.P.), India',
      period: 'May 2024 — Present',
      type: 'Full Time',
      description:
        'Developing and maintaining enterprise web applications using Laravel and React.js, working across frontend interfaces, backend APIs, MySQL databases and application workflows. Building reusable components, implementing business logic, integrating APIs and contributing to scalable modules and role-based application features.',
      technologies: [
        { name: 'Laravel', dot: 'bg-[#8C5E3C]' },
        { name: 'React.js', dot: 'bg-[#436153]' },
        { name: 'MySQL', dot: 'bg-[#A67C52]' },
        { name: 'REST APIs', dot: 'bg-[#436153]' },
        { name: 'Microservices', dot: 'bg-[#5A534B]' },
        { name: 'Git', dot: 'bg-[#8C5E3C]' },
        { name: 'Postman', dot: 'bg-[#A67C52]' }
      ]
    },
    {
      number: '02',
      role: 'Mobile Application and Web Developer',
      company: 'Devyani Technologies',
      location: 'Indore (M.P.), India',
      period: 'Sep 2022 — March 2024',
      type: 'Full Time',
      description:
        'Developed responsive web and mobile applications using Angular and React Native, with a focus on reusable components, API integration and interactive user interfaces. Worked with TypeScript and JavaScript to implement application features, connect frontend systems with REST APIs and support scalable application development.',
      technologies: [
        { name: 'React Native', dot: 'bg-[#436153]' },
        { name: 'Angular', dot: 'bg-[#8C5E3C]' },
        { name: 'TypeScript', dot: 'bg-[#5A534B]' },
        { name: 'JavaScript', dot: 'bg-[#A67C52]' },
        { name: 'Git', dot: 'bg-[#8C5E3C]' },
        { name: 'Postman', dot: 'bg-[#7A543E]' },
        { name: 'Jira', dot: 'bg-[#6E675E]' }
      ]
    }
  ];
}
