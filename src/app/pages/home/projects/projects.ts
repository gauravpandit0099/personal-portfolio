import { Component, HostListener, OnDestroy, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects implements OnInit, OnDestroy {
  /* Signals ensure UI updates reliably in zoneless Angular */
  activeIndex = signal(0);
  selectedProject = signal<any>(null);
  isPaused = signal(false);
  slideDots = signal<number[]>([0, 1, 2, 3]);

  private sliderInterval?: ReturnType<typeof setInterval>;
  private readonly autoScrollMs = 3500;

  /* Project showcase entries */
  projects = [
    {
      number: '01',
      title: 'Project & Issue Tracker',
      shortTitle: 'AGILE BOARD',
      category: 'Workflow Platform',
      year: 'Building',
      inProgress: true,
      description:
        'A Jira-inspired agile workspace currently in development for managing sprints, Kanban boards, issue tracking and team workflows.',
      overview:
        'Currently designing and building a Jira-style project management and issue tracking platform tailored for agile software teams to plan sprints, track bugs and tasks, configure custom statuses, and collaborate across workspaces.',
      features: [
        'Interactive Kanban board with status columns and task movement.',
        'Issue creation with priorities, labels, assignees and due dates.',
        'Sprint planning, backlog organization and progress tracking.',
        'Project and workspace management with role-based permissions.',
        'Configurable issue types including tasks, bugs and stories.',
        'Comment threads and activity history for issue collaboration.',
        'Structured REST APIs with validation and relational database schema.',
        'Filtering and quick search across assignees, status and priority.',
      ],
      technologies: [
        { name: 'Laravel', dot: 'bg-[#9A5B36]' },
        { name: 'Angular', dot: 'bg-[#2F5143]' },
        { name: 'MySQL', dot: 'bg-[#B37D4C]' },
        { name: 'REST APIs', dot: 'bg-[#2F5143]' },
        { name: 'RBAC', dot: 'bg-[#504941]' },
        { name: 'Kanban', dot: 'bg-[#7E4829]' },
      ],
      visual: 'jira',
      cover: 'projects/agile-board.svg',
    },
    {
      number: '02',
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
        { name: 'Laravel', dot: 'bg-[#9A5B36]' },
        { name: 'MySQL', dot: 'bg-[#B37D4C]' },
        { name: 'REST APIs', dot: 'bg-[#2F5143]' },
        { name: 'RBAC', dot: 'bg-[#504941]' },
        { name: 'Queue Jobs', dot: 'bg-[#2F5143]' },
        { name: 'Excel', dot: 'bg-[#6F665C]' },
      ],
      visual: 'qms',
      cover: 'projects/qms.svg',
    },
    {
      number: '03',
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
        { name: 'Laravel', dot: 'bg-[#9A5B36]' },
        { name: 'React.js', dot: 'bg-[#2F5143]' },
        { name: 'Inertia.js', dot: 'bg-[#7E4829]' },
        { name: 'MySQL', dot: 'bg-[#B37D4C]' },
        { name: 'REST APIs', dot: 'bg-[#2F5143]' },
        { name: 'Postman', dot: 'bg-[#6F665C]' },
      ],
      visual: 'lowcode',
      cover: 'projects/lowcode.svg',
    },
    {
      number: '04',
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
        { name: 'Angular', dot: 'bg-[#9A5B36]' },
        { name: 'Razorpay', dot: 'bg-[#504941]' },
        { name: 'API Integration', dot: 'bg-[#2F5143]' },
        { name: 'PDF', dot: 'bg-[#B37D4C]' },
      ],
      visual: 'logistics',
      cover: 'projects/logistics.svg',
    },
    {
      number: '05',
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
        { name: 'React Native', dot: 'bg-[#2F5143]' },
        { name: 'JavaScript', dot: 'bg-[#B37D4C]' },
        { name: 'Notifications', dot: 'bg-[#9A5B36]' },
        { name: 'Mobile UI', dot: 'bg-[#504941]' },
      ],
      visual: 'reminder',
      cover: 'projects/reminder.svg',
    },
    {
      number: '06',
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
        'Focused on performance, accessibility and maintainable component structure.',
      ],
      technologies: [
        { name: 'Angular', dot: 'bg-[#9A5B36]' },
        { name: 'TypeScript', dot: 'bg-[#504941]' },
        { name: 'Tailwind CSS', dot: 'bg-[#2F5143]' },
        { name: 'HTML', dot: 'bg-[#B37D4C]' },
        { name: 'CSS', dot: 'bg-[#7E4829]' },
      ],
      visual: 'portfolio',
      cover: 'projects/portfolio.svg',
      liveUrl: '',
    },
  ];

  ngOnInit(): void {
    this.syncSlideDots();
    this.startAutoScroll();
  }

  ngOnDestroy(): void {
    this.stopAutoScroll();
  }

  @HostListener('window:resize')
  onResize(): void {
    this.syncSlideDots();
    const maxIndex = this.getMaxIndex();
    if (this.activeIndex() > maxIndex) {
      this.activeIndex.set(maxIndex);
    }
  }

  getMaxIndex(): number {
    const width = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const visibleCards = width < 768 ? 1 : width < 1024 ? 2 : 3;
    return Math.max(this.projects.length - visibleCards, 0);
  }

  private syncSlideDots(): void {
    const count = this.getMaxIndex() + 1;
    this.slideDots.set(Array.from({ length: count }, (_, i) => i));
  }

  private startAutoScroll(): void {
    this.stopAutoScroll();
    this.sliderInterval = setInterval(() => {
      if (!this.isPaused() && !this.selectedProject()) {
        this.advanceSlide();
      }
    }, this.autoScrollMs);
  }

  private stopAutoScroll(): void {
    if (this.sliderInterval) {
      clearInterval(this.sliderInterval);
      this.sliderInterval = undefined;
    }
  }

  pauseAutoScroll(): void {
    this.isPaused.set(true);
  }

  resumeAutoScroll(): void {
    this.isPaused.set(false);
  }

  private advanceSlide(): void {
    const maxIndex = this.getMaxIndex();
    this.activeIndex.update((current) => (current < maxIndex ? current + 1 : 0));
  }

  nextProject(): void {
    this.advanceSlide();
    this.startAutoScroll();
  }

  previousProject(): void {
    const maxIndex = this.getMaxIndex();
    this.activeIndex.update((current) => (current > 0 ? current - 1 : maxIndex));
    this.startAutoScroll();
  }

  selectProject(index: number): void {
    const maxIndex = this.getMaxIndex();
    this.activeIndex.set(Math.min(index, maxIndex));
    this.startAutoScroll();
  }

  openProject(project: any): void {
    this.selectedProject.set(project);
    document.body.style.overflow = 'hidden';
  }

  closeProject(): void {
    this.selectedProject.set(null);
    document.body.style.overflow = '';
  }
}
