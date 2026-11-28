import { AfterViewInit, Component, DestroyRef, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

@Component({
  imports: [MatButtonModule],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App implements AfterViewInit {
  protected readonly gmailComposeUrl = 'https://mail.google.com/mail/?view=cm&to=trivinoszair%40gmail.com&su=Contacto%20desde%20tu%20portafolio';
  private reducedMotion = false;
  private pointerFrame = 0;
  private pointerX = 0;
  private pointerY = 0;
  private readonly destroyRef = inject(DestroyRef);

  private updateHeroPosition(stage: HTMLElement, x: number, y: number): void {
    this.pointerX = x;
    this.pointerY = y;
    if (this.pointerFrame) return;
    this.pointerFrame = requestAnimationFrame(() => {
      stage.style.setProperty('--pointer-x', `${this.pointerX}px`);
      stage.style.setProperty('--pointer-y', `${this.pointerY}px`);
      this.pointerFrame = 0;
    });
  }

  protected moveHero(event: PointerEvent): void {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const stage = event.currentTarget as HTMLElement;
    const bounds = stage.getBoundingClientRect();
    this.updateHeroPosition(stage, ((event.clientX - bounds.left) / bounds.width - 0.5) * 14, ((event.clientY - bounds.top) / bounds.height - 0.5) * 10);
  }

  protected resetHero(event: PointerEvent): void {
    const stage = event.currentTarget as HTMLElement;
    this.updateHeroPosition(stage, 0, 0);
  }
  protected readonly techGroups = [
    { name: 'Frontend', description: 'Interfaces y experiencias web', items: [{name:'TypeScript',icon:'typescript'}, {name:'HTML',icon:'html5'}, {name:'SCSS',icon:'sass'}, {name:'Angular',icon:'angular'}, {name:'React',icon:'react'}, {name:'Next.js',icon:'nextdotjs'}] },
    { name: 'Backend', description: 'Aplicaciones y servicios', items: [{name:'Node.js',icon:'nodedotjs'}, {name:'Express',icon:'express'}, {name:'NestJS',icon:'nestjs'}, {name:'Python',icon:'python'}, {name:'Django',icon:'django'}, {name:'Laravel',icon:'laravel'}] },
    { name: 'Datos', description: 'Bases de datos y plataformas', items: [{name:'SQL',icon:'sql'}, {name:'MySQL',icon:'mysql'}, {name:'PostgreSQL',icon:'postgresql'}, {name:'Supabase',icon:'supabase'}, {name:'MongoDB',icon:'mongodb'}] },
    { name: 'Herramientas y plataformas', description: 'Desarrollo, comercio y automatización', items: [{name:'Docker',icon:'docker'}, {name:'Git',icon:'git'}, {name:'n8n',icon:'n8n'}, {name:'Shopify',icon:'shopify'}, {name:'Cloudflare',icon:'cloudflare'}, {name:'Hostinger',icon:'hostinger'}] },
  ];

  constructor() {
    this.destroyRef.onDestroy(() => cancelAnimationFrame(this.pointerFrame));
  }

  ngAfterViewInit(): void {
      const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
      this.reducedMotion = motion.matches;
      const onMotionChange = (event: MediaQueryListEvent) => {
        this.reducedMotion = event.matches;
      };
      motion.addEventListener('change', onMotionChange);
      this.destroyRef.onDestroy(() => motion.removeEventListener('change', onMotionChange));
      const commerceVideo = document.querySelector<HTMLVideoElement>('.commerce-film video');
      let commerceVisible = false;
      const syncCommerce = () => {
        if (!commerceVideo) return;
        if (commerceVisible && !this.reducedMotion) {
          commerceVideo.muted = true;
          if (!commerceVideo.hasAttribute('src')) commerceVideo.src = commerceVideo.dataset['src'] ?? '';
          commerceVideo.play().catch(() => { /* The poster remains visible if autoplay is blocked. */ });
        } else commerceVideo.pause();
      };
      motion.addEventListener('change', syncCommerce);
      this.destroyRef.onDestroy(() => motion.removeEventListener('change', syncCommerce));
      const commerceSection = document.querySelector<HTMLElement>('.commerce-section');
      if (commerceSection && 'IntersectionObserver' in window) {
        const commerceObserver = new IntersectionObserver(([entry]) => {
          commerceVisible = entry.isIntersecting;
          syncCommerce();
        }, { threshold: 0, rootMargin: '160px 0px' });
        commerceObserver.observe(commerceSection);
        this.destroyRef.onDestroy(() => commerceObserver.disconnect());
      } else {
        commerceVisible = true;
        syncCommerce();
      }
      if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const elements = document.querySelectorAll('.reveal, .project-card, .about-copy, .contact-card');
      const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      }, { threshold: 0.12 });
      elements.forEach((element) => {
        element.classList.add('will-reveal');
        observer.observe(element);
      });
  }
}
