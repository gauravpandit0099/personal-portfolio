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
        { name: 'Laravel', dot: 'bg-[#9A5B36]' },
        { name: 'React.js', dot: 'bg-[#2F5143]' },
        { name: 'MySQL', dot: 'bg-[#B37D4C]' },
        { name: 'REST APIs', dot: 'bg-[#2F5143]' },
        { name: 'Microservices', dot: 'bg-[#504941]' },
        { name: 'Git', dot: 'bg-[#9A5B36]' },
        { name: 'Postman', dot: 'bg-[#B37D4C]' }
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
        { name: 'React Native', dot: 'bg-[#2F5143]' },
        { name: 'Angular', dot: 'bg-[#9A5B36]' },
        { name: 'TypeScript', dot: 'bg-[#504941]' },
        { name: 'JavaScript', dot: 'bg-[#B37D4C]' },
        { name: 'Git', dot: 'bg-[#9A5B36]' },
        { name: 'Postman', dot: 'bg-[#7E4829]' },
        { name: 'Jira', dot: 'bg-[#2F5143]' }
      ]
    }
  ];
}
