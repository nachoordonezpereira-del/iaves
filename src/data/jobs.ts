export interface Job {
  id: string;
  title: string;
  location: string;
  type: string;
  category: string;
  summary: string;
  technologies: string[];
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  postedDate: string;
  salary?: string;
}

export const jobs: Job[] = [
  {
    id: 'dev-fullstack-001',
    title: 'Desarrollador/a Full Stack Senior',
    location: 'Zaragoza',
    type: 'Contrato indefinido',
    category: 'Desarrollo',
    summary: 'Buscamos un/a desarrollador/a full stack con experiencia en React y Node.js para liderar proyectos de transformación digital.',
    technologies: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'AWS'],
    description: 'En Integra Tecnología buscamos un/a Desarrollador/a Full Stack Senior para unirse a nuestro equipo de desarrollo. Trabajarás en proyectos de transformación digital para clientes de primer nivel, utilizando las últimas tecnologías y metodologías ágiles.',
    responsibilities: [
      'Diseñar y desarrollar aplicaciones web escalables y de alta calidad',
      'Colaborar con equipos multidisciplinares en la definición de requisitos técnicos',
      'Participar en revisiones de código y mentorizar a desarrolladores junior',
      'Implementar mejores prácticas de desarrollo y testing',
      'Contribuir a la arquitectura técnica de los proyectos',
    ],
    requirements: [
      'Mínimo 5 años de experiencia en desarrollo full stack',
      'Dominio de React, Node.js y TypeScript',
      'Experiencia con bases de datos SQL y NoSQL',
      'Conocimientos de cloud computing (AWS, Azure o GCP)',
      'Experiencia con metodologías ágiles (Scrum, Kanban)',
      'Nivel alto de español e inglés',
    ],
    benefits: [
      'Salario competitivo acorde a experiencia',
      'Horario flexible y posibilidad de teletrabajo',
      'Plan de formación continua',
      'Seguro médico privado',
      'Ambiente de trabajo colaborativo e innovador',
      'Participación en proyectos de alto impacto',
    ],
    postedDate: '2025-10-15',
    salary: '45.000 - 65.000 €',
  },
  {
    id: 'cloud-architect-002',
    title: 'Arquitecto/a Cloud',
    location: 'Madrid',
    type: 'Contrato indefinido',
    category: 'Arquitectura',
    summary: 'Arquitecto/a cloud con experiencia en AWS/Azure para diseñar soluciones escalables y seguras.',
    technologies: ['AWS', 'Azure', 'Kubernetes', 'Terraform', 'DevOps'],
    description: 'Buscamos un/a Arquitecto/a Cloud para diseñar e implementar arquitecturas cloud robustas y escalables. Trabajarás con tecnologías de vanguardia y liderarás la transformación cloud de nuestros clientes.',
    responsibilities: [
      'Diseñar arquitecturas cloud escalables y seguras',
      'Definir estrategias de migración a cloud',
      'Liderar equipos técnicos en proyectos de transformación',
      'Evaluar y recomendar soluciones tecnológicas',
      'Establecer estándares y mejores prácticas de cloud',
    ],
    requirements: [
      'Mínimo 6 años de experiencia en cloud computing',
      'Certificaciones en AWS y/o Azure (Solutions Architect)',
      'Experiencia con Kubernetes y contenedores',
      'Conocimientos de IaC (Terraform, CloudFormation)',
      'Experiencia en diseño de arquitecturas multi-cloud',
      'Habilidades de liderazgo y comunicación',
    ],
    benefits: [
      'Salario competitivo según experiencia',
      'Modelo de trabajo híbrido',
      'Formación y certificaciones',
      'Participación en proyectos estratégicos',
      'Plan de carrera personalizado',
      'Retribución flexible',
    ],
    postedDate: '2025-10-10',
    salary: '55.000 - 75.000 €',
  },
  {
    id: 'data-scientist-003',
    title: 'Data Scientist',
    location: 'Barcelona',
    type: 'Contrato indefinido',
    category: 'Data & Analytics',
    summary: 'Data scientist con experiencia en machine learning y análisis de datos para proyectos de IA.',
    technologies: ['Python', 'TensorFlow', 'PyTorch', 'SQL', 'Power BI'],
    description: 'Únete a nuestro equipo de Data Science para desarrollar soluciones de IA y machine learning que transformen negocios. Trabajarás en proyectos innovadores con grandes volúmenes de datos.',
    responsibilities: [
      'Desarrollar modelos de machine learning y análisis predictivo',
      'Analizar grandes volúmenes de datos para extraer insights',
      'Colaborar con equipos de negocio para definir casos de uso',
      'Implementar pipelines de datos y MLOps',
      'Crear visualizaciones y dashboards de datos',
    ],
    requirements: [
      '3+ años de experiencia en data science o roles similares',
      'Dominio de Python y librerías de ML (scikit-learn, TensorFlow, PyTorch)',
      'Experiencia con SQL y bases de datos',
      'Conocimientos de estadística y matemáticas',
      'Experiencia con herramientas de visualización (Power BI, Tableau)',
      'Capacidad analítica y resolución de problemas',
    ],
    benefits: [
      'Salario competitivo y bonus por objetivos',
      'Trabajo híbrido (2-3 días oficina)',
      'Acceso a formación y conferencias',
      'Proyectos con IA y tecnologías emergentes',
      'Ambiente colaborativo e innovador',
      'Beneficios sociales',
    ],
    postedDate: '2025-10-18',
    salary: '40.000 - 60.000 €',
  },
  {
    id: 'cybersec-analyst-004',
    title: 'Analista de Ciberseguridad',
    location: 'Remoto',
    type: 'Contrato indefinido',
    category: 'Ciberseguridad',
    summary: 'Analista de ciberseguridad para proteger infraestructuras críticas y gestionar incidentes de seguridad.',
    technologies: ['SIEM', 'Firewall', 'IDS/IPS', 'Penetration Testing', 'ISO 27001'],
    description: 'Buscamos un/a Analista de Ciberseguridad para fortalecer la postura de seguridad de nuestros clientes. Trabajarás en la detección, análisis y respuesta a incidentes de seguridad.',
    responsibilities: [
      'Monitorizar y analizar eventos de seguridad',
      'Gestionar incidentes de ciberseguridad',
      'Realizar análisis de vulnerabilidades y pentesting',
      'Implementar controles de seguridad',
      'Elaborar informes de seguridad y recomendaciones',
    ],
    requirements: [
      'Mínimo 2 años de experiencia en ciberseguridad',
      'Conocimientos de SIEM, IDS/IPS y firewalls',
      'Experiencia con herramientas de análisis de seguridad',
      'Certificaciones como CEH, CISSP o similares (valorable)',
      'Conocimiento de normativas (ISO 27001, ENS)',
      'Capacidad de trabajo bajo presión',
    ],
    benefits: [
      'Trabajo 100% remoto',
      'Salario competitivo',
      'Formación continua en ciberseguridad',
      'Certificaciones profesionales',
      'Horario flexible',
      'Proyectos en sectores críticos',
    ],
    postedDate: '2025-10-20',
    salary: '35.000 - 50.000 €',
  },
  {
    id: 'devops-engineer-005',
    title: 'Ingeniero/a DevOps',
    location: 'Bilbao',
    type: 'Contrato indefinido',
    category: 'DevOps',
    summary: 'Ingeniero/a DevOps para automatizar despliegues y gestionar infraestructura cloud.',
    technologies: ['Docker', 'Kubernetes', 'Jenkins', 'GitLab CI', 'Ansible'],
    description: 'Únete a nuestro equipo DevOps para automatizar procesos, optimizar infraestructuras y acelerar el desarrollo de software mediante prácticas CI/CD.',
    responsibilities: [
      'Implementar y mantener pipelines CI/CD',
      'Automatizar despliegues y configuración de infraestructura',
      'Gestionar entornos cloud (AWS, Azure)',
      'Monitorizar rendimiento y disponibilidad',
      'Colaborar con equipos de desarrollo para optimizar procesos',
    ],
    requirements: [
      '3+ años de experiencia en DevOps o roles similares',
      'Experiencia con contenedores (Docker, Kubernetes)',
      'Conocimientos de CI/CD (Jenkins, GitLab CI, GitHub Actions)',
      'Experiencia con IaC (Terraform, Ansible)',
      'Conocimientos de scripting (Bash, Python)',
      'Experiencia en cloud (AWS, Azure o GCP)',
    ],
    benefits: [
      'Salario competitivo',
      'Modelo híbrido de trabajo',
      'Formación técnica continua',
      'Certificaciones cloud',
      'Participación en proyectos innovadores',
      'Buen ambiente de trabajo',
    ],
    postedDate: '2025-10-12',
    salary: '40.000 - 58.000 €',
  },
  {
    id: 'project-manager-006',
    title: 'Project Manager TI',
    location: 'Alicante',
    type: 'Contrato indefinido',
    category: 'Gestión de Proyectos',
    summary: 'Project manager para liderar proyectos de transformación digital en entornos ágiles.',
    technologies: ['Scrum', 'Jira', 'Confluence', 'MS Project', 'Agile'],
    description: 'Buscamos un/a Project Manager experimentado/a para liderar proyectos de tecnología complejos. Serás responsable de la planificación, ejecución y entrega exitosa de proyectos de transformación digital.',
    responsibilities: [
      'Planificar, ejecutar y cerrar proyectos de TI',
      'Gestionar equipos multidisciplinares',
      'Controlar presupuestos, alcance y cronogramas',
      'Comunicar con stakeholders y clientes',
      'Aplicar metodologías ágiles (Scrum, Kanban)',
      'Gestionar riesgos y resolver problemas',
    ],
    requirements: [
      'Mínimo 5 años de experiencia como Project Manager',
      'Certificaciones PMP, PRINCE2 o Scrum Master',
      'Experiencia gestionando proyectos de software',
      'Excelentes habilidades de comunicación y liderazgo',
      'Conocimiento de herramientas de gestión (Jira, MS Project)',
      'Nivel alto de español e inglés',
    ],
    benefits: [
      'Salario competitivo según experiencia',
      'Flexibilidad horaria',
      'Modelo de trabajo híbrido',
      'Proyectos estratégicos y diversos',
      'Formación en metodologías ágiles',
      'Oportunidades de crecimiento',
    ],
    postedDate: '2025-10-08',
    salary: '45.000 - 60.000 €',
  },
];

export const locations = ['Todas', 'Zaragoza', 'Madrid', 'Barcelona', 'Bilbao', 'Alicante', 'Huelva', 'Remoto'];
export const categories = ['Todas', 'Desarrollo', 'Arquitectura', 'Data & Analytics', 'Ciberseguridad', 'DevOps', 'Gestión de Proyectos'];
export const types = ['Todos', 'Contrato indefinido', 'Temporal', 'Prácticas'];
