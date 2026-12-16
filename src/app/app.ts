import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly email = 'trivinoszair@gmail.com';
  protected readonly gmailUrl =
    'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(this.email);
  protected readonly socials = [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/zair-trivi%C3%B1o-484023338/' },
    { name: 'GitHub', url: 'https://github.com/zair-l' },
  ];
  protected readonly menuOpen = signal(false);
  protected readonly copyLabel = signal('Copiar correo');
  protected readonly techGroups = [
    {
      name: 'Frontend',
      items: [
        ['React', 'react'],
        ['TypeScript', 'typescript'],
        ['JavaScript', 'javascript'],
        ['Angular', 'angular'],
        ['Next.js', 'nextdotjs'],
        ['HTML', 'html5'],
        ['SCSS', 'sass'],
        ['Tailwind CSS', 'tailwindcss'],
        ['Vite', 'vite'],
      ],
    },
    {
      name: 'Backend',
      items: [
        ['Node.js', 'nodedotjs'],
        ['NestJS', 'nestjs'],
        ['Express', 'express'],
        ['C#', 'csharp'],
        ['.NET', 'dotnet'],
        ['PHP', 'php'],
        ['Laravel', 'laravel'],
        ['Python', 'python'],
        ['Django', 'django'],
      ],
    },
    {
      name: 'Datos y APIs',
      items: [
        ['PostgreSQL', 'postgresql'],
        ['pgvector', 'sql'],
        ['MySQL', 'mysql'],
        ['SQL', 'sql'],
        ['Prisma', 'prisma'],
        ['MongoDB', 'mongodb'],
        ['Supabase', 'supabase'],
        ['GraphQL', 'graphql'],
        ['APIs REST', 'api'],
      ],
    },
    {
      name: 'Desarrollo móvil',
      items: [
        ['Kotlin', 'kotlin'],
        ['Jetpack Compose', 'jetpackcompose'],
        ['Firebase', 'firebase'],
      ],
    },
    {
      name: 'Plataformas y herramientas',
      items: [
        ['Shopify', 'shopify'],
        ['Git', 'git'],
        ['Docker', 'docker'],
        ['Cloudflare', 'cloudflare'],
        ['n8n', 'n8n'],
        ['Hostinger', 'hostinger'],
        ['Google Analytics', 'googleanalytics'],
        ['Tag Manager', 'googletagmanager'],
      ],
    },
  ];

  protected async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.email);
      this.copyLabel.set('Correo copiado');
    } catch {
      this.copyLabel.set('Selecciona el correo para copiarlo');
    }
  }
}
