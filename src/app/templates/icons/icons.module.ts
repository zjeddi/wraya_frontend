import { NgModule } from '@angular/core';

import { BootstrapIconsModule } from 'ng-bootstrap-icons';
import { Check, CheckCircle, Exclamation, ExclamationTriangle, ExclamationCircle, SkipBackward, SkipForward, SkipStart, 
  SkipEnd, Person, PersonBadge, Trash, CaretDown, CaretDownFill, List, XLg, BookHalf, DiscFill, ChevronLeft, BarChartLineFill } from 'ng-bootstrap-icons/icons';

// Select some icons (use an object, not an array)
const icons = {
  Check,
  CheckCircle,
  Exclamation,
  ExclamationTriangle,
  ExclamationCircle,
  SkipBackward, 
  SkipForward, 
  SkipStart, 
  SkipEnd,
  Person,
  PersonBadge,
  Trash,
  CaretDown,
  CaretDownFill,
  List,
  XLg,
  BookHalf,
  DiscFill,
  ChevronLeft,
  BarChartLineFill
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
