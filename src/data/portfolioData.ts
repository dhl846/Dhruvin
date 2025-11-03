import { Experience, Education, Certification, Skill } from '../types';

export const personalInfo = {
  name: 'DHRUVIN LAD',
  title: 'Full Stack Software Developer',
  phone: '(437) 299-3263',
  email: 'laddhruvin1099@gmail.com',
  linkedin: 'linkedin.com/in/Dhruvin',
  github: 'github.com/Dhruvin',
  profileImage: '/profile-placeholder.jpg'
};

export const summary = [
  'Full Stack Software Developer with over 3+ years of experience in designing and developing enterprise-level web applications using Microsoft technologies.',
  'Skilled in building scalable backend systems with .NET Core, ASP.NET MVC, and SQL Server, and in developing secure RESTful APIs for smooth system communication and integration.',
  'Delivered reliable and maintainable software solutions across fintech, retail, and document management domains, applying strong problem-solving and business logic understanding.',
  'Improved system performance by optimizing complex SQL queries by more than 90% and implementing secure JWT-based authentication for data protection and user session control.',
  'Experienced with modern development tools including Git/GitHub, Postman, and Swagger, and with workflows involving Azure DevOps, CI/CD pipelines, and Agile Scrum practices.',
  'Proficient in full-stack development using Razor Pages and custom CMS or dashboard interfaces, ensuring clean, efficient, and maintainable code.',
  'Collaborative and dependable team member with a strong sense of ownership, adaptability, and focus on delivering high-quality, practical solutions in both independent and team settings.'
];

export const experiences: Experience[] = [
  {
    company: 'GigaProfits',
    role: 'Junior Software Engineer (COOP - Internship)',
    location: 'Mississauga, ON',
    period: 'Jan. 2025 – Apr. 2025',
    responsibilities: [
      'Designed and developed data-driven customer analytics dashboards using jQuery Gridly, C#, and SQL Server, helping marketing teams track retention and engagement in real time.',
      'Built and integrated RESTful APIs to automate data exchange between analytics modules and backend services, improving data consistency and reducing manual processes by over 70%.',
      'Developed a dynamic email automation workflow using existing CMS and custom API endpoints to trigger event-based notifications throughout the customer lifecycle, increasing engagement and retention.',
      'Improved system performance by optimizing a mission-critical stored procedure with Common Table Expressions (CTEs), achieving a 91.7% performance gain (execution time reduced from 42s to 3.5s).',
      'Delivered end-to-end full-stack solutions using .NET Core, Azure, SQL Server, and GitHub, independently handling feature design, testing, and deployment under technical mentorship.',
      'Collaborated with cross-functional teams to translate business requirements into scalable API-driven architectures and enhance reliability through error handling and validation mechanisms.'
    ]
  },
  {
    company: 'Rysun Labs',
    role: 'Software Developer L1',
    location: 'Ahmedabad, India',
    period: 'Aug. 2021 – Jul. 2023',
    responsibilities: [
      'Designed and developed enterprise-grade applications using .NET Framework, .NET Core API, ASP.NET MVC, and SQL Server, delivering scalable, maintainable, and secure backend solutions.',
      'Led backend architecture and API development for major projects including GOGO-2 and ECMIS 2.0, while supporting high-impact system enhancements on the TDG Monitoring Panel.',
      'Implemented secure JWT-based authentication and API authorization flows to strengthen session management and protect sensitive data across distributed systems.',
      'Integrated the Twilio API to automate client communications through real-time notifications and two-way messaging, improving response time and engagement efficiency.',
      'Conducted end-to-end integration of third-party crypto payment gateway APIs into a mobile platform, enabling seamless and secure digital transactions.',
      'Mentored junior developers through structured knowledge transfer sessions, code reviews, and API integration guidance, while utilizing Dapper, LINQ, ADO.NET, Postman, and Swagger UI for backend development.'
    ]
  },
  {
    company: 'Rysun Labs',
    role: 'Software Developer Intern',
    location: 'Ahmedabad, India',
    period: 'Feb. 2021 – Jul. 2021',
    responsibilities: [
      'Contributed to the development of full-stack web applications using the .NET Framework and .NET Core, gaining hands-on experience in enterprise-level architecture and deployment workflows.',
      'Assisted in designing, implementing, and testing RESTful APIs for internal modules, focusing on data handling, response validation, and seamless integration with SQL Server back-end systems.',
      'Shadowed development tasks on the TDG Monitoring Panel project to understand large-scale enterprise codebases, version control workflows, and best practices in structured development.',
      'Collaborated with senior developers to enhance backend performance, improve API reliability, and apply industry standards for debugging and software design.',
      'Practiced collaborative development using Git for version control, ensuring clean, maintainable, and well-documented contributions within an Agile team environment.',
      'Participated in Agile/Scrum activities including sprint planning, daily stand-ups, and retrospectives, gaining practical exposure to iterative software delivery.',
      'Demonstrated strong initiative and continuous learning by exploring modern frameworks, tools, and design patterns to strengthen technical expertise.'
    ]
  }
];

export const education: Education[] = [
  {
    institution: 'Lambton College',
    degree: 'Post Graduation in Full Stack Software Development',
    location: 'Ontario, Canada',
    period: 'Sep. 2023 – May 2025'
  },
  {
    institution: 'Gujarat Technological University',
    degree: 'Bachelor of Engineering in Computer Science',
    location: 'Gujarat, India',
    period: 'Sep 2017 – Jul 2021'
  }
];

export const certifications: Certification[] = [
  {
    title: 'Sunshine of the Month',
    issuer: 'Rysun Labs - Recognised for exceptional commitment and contributions to team success',
    date: 'Jun. 2022'
  },
  {
    title: 'Client Appreciation',
    issuer: 'Rysun Labs - Awarded for effectively tackling challenging tasks',
    date: 'Jan. 2023'
  },
  {
    title: 'Scrum Master Certified',
    issuer: 'LinkedIn Learning - professional certification demonstrating Agile Scrum expertise',
    date: 'Oct. 2023'
  }
];

export const skills: Skill[] = [
  {
    category: 'Programming Languages',
    items: ['C#', 'ASP.NET Core', 'Razor', 'LINQ', 'Dapper', 'Python', 'C', 'C++', 'JavaScript', 'jQuery', 'React.js', 'HTML', 'CSS', 'Node.js', 'JSON', 'RESTful APIs']
  },
  {
    category: 'Frameworks & Technologies',
    items: ['.NET Framework (v4.0, 4.5, 4.7.2)', '.NET Core (v5.0)', 'ASP.NET MVC', 'Web API', 'Entity Framework', 'Razor']
  },
  {
    category: 'Databases',
    items: ['MS SQL Server', 'Oracle', 'MongoDB', 'SQL Server Management Studio', 'SQL']
  },
  {
    category: 'Version Control & DevOps',
    items: ['Git', 'Azure DevOps', 'GitHub']
  },
  {
    category: 'Tools',
    items: ['Visual Studio', 'VS Code', 'Postman', 'Swagger UI']
  },
  {
    category: 'Soft Skills',
    items: ['Problem-solving', 'Teamwork', 'Communication', 'Adaptability', 'Time Management', 'Technical Writing', 'Presentation']
  }
];
