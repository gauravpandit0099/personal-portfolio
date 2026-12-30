import { Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects implements OnInit, OnDestroy {
  activeIndex = 0;
  selectedProject: any = null;
  private sliderInterval?: ReturnType<typeof setInterval>;

  /* Project showcase entries */
  projects = [
    {
      number: '01',
      title: 'Quality Management System',
      shortTitle: 'QMS',
      category: 'Enterprise Platform',
      year: '',
      description:
        'Multi-module enterprise platform for document control, change management and configurable approval workflows.',
      overview:
        'Built a configurable enterprise platform to digitalize document control, change management and approval workflows, replacing manual paper-based processes with a structured digital system.',
      features: [
        'Designed backend architecture and database schema from scratch.',
        'Implemented granular RBAC with user-specific permissions.',
        'Added multi-admin and multi-tenant support.',
        'Built RESTful APIs with validation and role-based response filtering.',
        'Implemented job scheduling and background queue processing.',
        'Added chunked processing and Excel import/export for large datasets.',
        'Implemented digital approval and e-signature workflows.',
        'Built audit logging for create, update and status-change events.',
      ],
      technologies: [
        { name: 'Laravel', dot: 'bg-[#8C5E3C]' },
        { name: 'MySQL', dot: 'bg-[#A67C52]' },
        { name: 'REST APIs', dot: 'bg-[#436153]' },
        { name: 'RBAC', dot: 'bg-[#5A534B]' },
        { name: 'Queue Jobs', dot: 'bg-[#436153]' },
        { name: 'Excel', dot: 'bg-[#6E675E]' },
      ],
      visual: 'qms',
    },
    {
      number: '02',
      title: 'Low-Code Admin Console',
      shortTitle: 'LOW-CODE',
      category: 'Configuration Platform',
      year: '',
      description:
        'Low-code platform allowing administrators to configure forms, validations, workflows and page layouts without changing application code.',
      overview:
        'Built a configurable administration platform that allows non-technical administrators to create and manage application modules through configuration rather than application code.',
      features: [
        'Built a dynamic form generation engine on the backend.',
        'Created configuration-driven React interfaces.',
        'Implemented configurable fields and field validations.',
        'Added workflow and page-layout configuration.',
        'Built reusable metadata-driven REST APIs.',
        'Designed database support for dynamic fields.',
        'Implemented versioned form configurations.',
        'Stored validation rules as reusable configuration.',
      ],
      technologies: [
        { name: 'Laravel', dot: 'bg-[#8C5E3C]' },
        { name: 'React.js', dot: 'bg-[#436153]' },
        { name: 'Inertia.js', dot: 'bg-[#7A543E]' },
        { name: 'MySQL', dot: 'bg-[#A67C52]' },
        { name: 'REST APIs', dot: 'bg-[#436153]' },
        { name: 'Postman', dot: 'bg-[#6E675E]' },
      ],
      visual: 'lowcode',
    },
    {
      number: '03',
      title: 'Logistics & Transport',
      shortTitle: 'LOGISTICS',
      category: 'Business Platform',
      year: '',
      description:
        'Transport management system covering consignments, vehicles, e-way bills and subscription billing.',
      overview:
        'Built a full-stack Transport Management System supporting operational logistics workflows, customer management and subscription-based billing.',
      features: [
        'Built separate admin and customer-facing panels.',
        'Implemented Bilty management.',
        'Implemented Challan management.',
        'Built Vehicle Management functionality.',
        'Implemented E-Way Bill generation.',
        'Added PDF document generation.',
        'Integrated Razorpay for subscription plans.',
        'Implemented recurring billing and payment reconciliation.',
      ],
      technologies: [
        { name: 'Angular', dot: 'bg-[#8C5E3C]' },
        { name: 'Razorpay', dot: 'bg-[#5A534B]' },
        { name: 'API Integration', dot: 'bg-[#436153]' },
        { name: 'PDF', dot: 'bg-[#A67C52]' },
      ],
      visual: 'logistics',
    },
    {
      number: '04',
      title: 'Reminder App',
      shortTitle: 'REMINDER',
      category: 'Mobile Application',
      year: '',
      description:
        'Cross-platform reminder and task management application with scheduled and recurring notifications.',
      overview:
        'Built a cross-platform reminder and task management application using React Native with a single codebase for iOS and Android.',
      features: [
        'Built cross-platform mobile application using React Native.',
        'Implemented reminder creation and editing.',
        'Implemented reminder completion and organization.',
        'Added local notification scheduling.',
        'Supported time-based reminders.',
        'Supported recurring reminders.',
        'Built CRUD flows for task management.',
        'Focused on simple and distraction-free task organization.',
      ],
      technologies: [
        { name: 'React Native', dot: 'bg-[#436153]' },
        { name: 'JavaScript', dot: 'bg-[#A67C52]' },
        { name: 'Notifications', dot: 'bg-[#8C5E3C]' },
        { name: 'Mobile UI', dot: 'bg-[#5A534B]' },
      ],
      visual: 'reminder',
    },
    {
      number: '05',
      title: 'Personal Developer Portfolio',
      shortTitle: 'PORTFOLIO',
      category: 'Personal Website',
      year: '2026',
      description:
        'A modern developer portfolio designed to present my experience, technical skills and projects through a responsive and interactive interface.',
      overview:
        'Designed and developed a personal portfolio website to showcase my professional experience, technical skills and real-world projects. The portfolio focuses on clean UI, responsive layouts, subtle animations and an interactive project presentation.',
      features: [
        'Designed responsive portfolio layout for desktop, tablet and mobile.',
        'Built reusable Angular components for each portfolio section.',
        'Created animated navigation and interactive UI elements.',
        'Implemented project slider with automatic transitions.',
        'Added detailed project information through interactive modal views.',
        'Built responsive project and experience sections.',
        'Integrated direct contact, WhatsApp and professional links.',
        'Focused on performance, accessibility and maintainable component structure.'
      ],
      technologies: [
        { name: 'Angular', dot: 'bg-[#8C5E3C]' },
        { name: 'TypeScript', dot: 'bg-[#5A534B]' },
        { name: 'Tailwind CSS', dot: 'bg-[#436153]' },
        { name: 'HTML', dot: 'bg-[#A67C52]' },
        { name: 'CSS', dot: 'bg-[#7A543E]' }
      ],
      visual: 'portfolio',
      liveUrl: ''
    }
  ];

  ngOnInit(): void {
    /* Auto-advance slider */
    this.sliderInterval = setInterval(() => this.nextProject(), 6000);
  }

  ngOnDestroy(): void {
    if (this.sliderInterval) {
      clearInterval(this.sliderInterval);
    }
  }

  nextProject(): void {
    const mobile = window.innerWidth < 768;
    const tablet = window.innerWidth < 1024;
    const visibleCards = mobile ? 1 : tablet ? 2 : 3;
    const maxIndex = Math.max(this.projects.length - visibleCards, 0);

    this.activeIndex =
      this.activeIndex < maxIndex
        ? this.activeIndex + 1
        : 0;
  }

  previousProject(): void {
    const mobile = window.innerWidth < 768;
    const tablet = window.innerWidth < 1024;
    const visibleCards = mobile ? 1 : tablet ? 2 : 3;
    const maxIndex = Math.max(this.projects.length - visibleCards, 0);

    this.activeIndex =
      this.activeIndex > 0
        ? this.activeIndex - 1
        : maxIndex;
  }

  selectProject(index: number): void {
    this.activeIndex = index;
  }

  openProject(project: any): void {
    this.selectedProject = project;
    document.body.style.overflow = 'hidden';
  }

  closeProject(): void {
    this.selectedProject = null;
    document.body.style.overflow = '';
  }
}
