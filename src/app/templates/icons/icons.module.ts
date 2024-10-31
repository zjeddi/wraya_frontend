import { NgModule } from '@angular/core';

import { BootstrapIconsModule } from 'ng-bootstrap-icons';
import { CheckCircle, ExclamationTriangle, ExclamationCircle, 
  SkipBackward, SkipForward, SkipStart, SkipEnd, Person, PersonBadge, Trash } from 'ng-bootstrap-icons/icons';

// Select some icons (use an object, not an array)
const icons = {
  CheckCircle,
  ExclamationTriangle,
  ExclamationCircle,
  SkipBackward, 
  SkipForward, 
  SkipStart, 
  SkipEnd,
  Person,
  PersonBadge,
  Trash
};

@NgModule({
  imports: [
    BootstrapIconsModule.pick(icons)
  ],
  exports: [
    BootstrapIconsModule
  ]
})
export class IconsModule { }
