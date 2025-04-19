import { trigger, style, transition, animate, query, stagger } from '@angular/animations';

export const fadeInAnimation = trigger('fadeIn', [
  transition(':enter', [
    style({ opacity: 0 }),
    animate('2s ease-in', style({ opacity: 1 }))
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

export const tableAnimation = trigger('tableanimation', [
  transition('* => *', [
    query('tr', style({ opacity: 0.1 })),
    query('tr', stagger('1000ms ease-in', [
      animate('1000ms ease-out', style({ opacity: 1 }))
    ]))
  ])
]);

export const slideInUpAnimation = trigger('slideInUp', [
  transition(':enter', [
    style({ transform: 'translateY(-100%)' }),
    animate('1500ms ease-out', style({ transform: 'translateY(0)' })),
  ]),
  transition(":leave", [
    animate('1500ms ease-out', style({ transform: 'translateY(-100%)' })),
  ])
]);


export const slideInLeftAnimation = trigger('slideInLeft', [
  transition(':enter', [
    style({ transform: 'translateX(-100%)' }),
    animate('1500ms ease-out', style({ transform: 'translateX(0)' })),
  ]),
  transition(":leave", [
    animate('1500ms ease-out', style({ transform: 'translateX(-100%)' })),
  ])
]);

