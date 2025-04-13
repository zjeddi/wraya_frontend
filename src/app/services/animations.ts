import { trigger, style, transition, animate, query, stagger } from '@angular/animations';

export const fadeInAnimation = trigger('fadeIn', [
  transition(':enter', [
    style({ opacity: 0 }),
    animate('2s ease-in', style({ opacity: 1 }))
  ])
]);

export const bounceAnimation = trigger('bounce', [
  transition(':enter', [
    style({ transform: 'translateY(-100%)' }),
    animate('0.5s ease-out', style({ transform: 'translateY(0)' })),
    animate('0.2s ease-in', style({ transform: 'translateY(-10%)' })),
    animate('0.1s ease-out', style({ transform: 'translateY(0)' }))
  ])
]);

export const bdatesAnimation = trigger('bdatesanimation', [
  transition('* => *', [
    query('.BirthdateBox', style({ transform: 'scale(0.5)', opacity: 0.3 })),
    query('.BirthdateBox', stagger('1000ms ease-in', [
      animate('1500ms ease-out', style({ transform: 'scale(1)', opacity: 1 }))
    ]))
  ])
]);
