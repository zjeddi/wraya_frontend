import { trigger, style, transition, animate, state, keyframes, sequence } from '@angular/animations';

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

export const bounceLeftAnimation = trigger('bounceleft', [
  transition('inactive => active', [
    animate('0.1s ease-out', style({ transform: 'translateX(0)' })),
    animate('0.2s ease-in', style({ transform: 'translateX(-7%)' })),
    animate('0.2s ease-in', style({ transform: 'translateX(5%)' })),
    animate('0.1s ease-out', style({ transform: 'translateX(0)' }))
  ]),
]);

export const bounceUpAnimation = trigger('bounceup', [
  transition('inactive => active', [
    animate('0.1s ease-out', style({ transform: 'translateY(0)' })),
    animate('0.2s ease-in', style({ transform: 'translateY(-4%)' })),
    animate('0.2s ease-in', style({ transform: 'translateY(4%)' })),
    animate('0.2s ease-in', style({ transform: 'translateY(0)' })),
    animate('0.2s ease-in', style({ transform: 'translateY(4%)' })),
    animate('0.1s ease-out', style({ transform: 'translateY(0)' }))
  ]),
]);
