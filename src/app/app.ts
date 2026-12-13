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
  protected readonly projects = [
    {
      name: 'AuditLaw',
      image: 'auditlaw',
      url: 'https://auditlaw.site/',
      action: 'Visitar AuditLaw',
      type: 'Tesis en equipo · IA',
      intro:
        '¿Qué conviene revisar antes de firmar un contrato? AuditLaw ayuda a freelancers en Perú a identificar cláusulas que merecen atención.',
      work: 'Trabajé en el frontend y el backend con un compañero. Combinamos IA y búsqueda por similitud para encontrar referencias legales aunque el contrato use otras palabras.',
      tags: ['Next.js', 'NestJS', 'PostgreSQL', 'pgvector', 'VPS'],
    },
    {
      name: 'Montcafé',
      image: 'montcafe',
      url: 'https://cafe.montcafe.com/',
      action: 'Visitar tienda',
      type: 'Tienda de café peruano',
      intro:
        'Desarrollé la tienda desde el catálogo hasta el carrito. Conecté las fichas de producto con Shopify y adapté la navegación para comprar desde el celular.',
      tags: ['React', 'TypeScript', 'Shopify', 'GraphQL'],
    },
    {
      name: 'Dasmitec',
      image: 'dasmitec',
      url: null,
      type: 'Tienda de tecnología',
      intro:
        'Organicé el catálogo de equipos y accesorios por categorías. Adapté los menús, los filtros y la cuenta de cliente para celulares y tabletas.',
      tags: ['React', 'TypeScript', 'Shopify'],
    },
  ];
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
        ['MongoDB', 'mongodb'],
        ['Supabase', 'supabase'],
        ['GraphQL', 'graphql'],
        ['APIs REST', 'api'],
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
