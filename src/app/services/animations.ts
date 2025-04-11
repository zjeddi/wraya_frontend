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
    animate('220ms ease-in', style({ transform: 'translateY(-5%)' })),
    animate('200ms ease-in', style({ transform: 'translateY(4%)' })),
    animate('130ms ease-out', style({ transform: 'translateY(0)' })),
    animate('120ms ease-in', style({ transform: 'translateY(-3%)' })),
    animate('110ms ease-in', style({ transform: 'translateY(1%)' })),
    animate('100ms ease-out', style({ transform: 'translateY(0)' })),
  ]),
]);

export const bdatesAnimation = trigger('bdatesanimation', [
  transition('* => *', [
    query('.BirthdateBox', style({ transform: 'scale(0.5)', opacity: 0.3 })),
    query('.BirthdateBox', stagger('1000ms ease-in', [
      animate('1500ms ease-out', style({ transform: 'scale(1)', opacity: 1 }))
    ]))
  ])
]);
