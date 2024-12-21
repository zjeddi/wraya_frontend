import { NgModule } from '@angular/core';

import { BootstrapIconsModule } from 'ng-bootstrap-icons';
import { House, HouseFill, Newspaper, Telephone, Check, CheckCircle, Exclamation, ExclamationTriangle, ExclamationCircle, SkipBackward, SkipForward, SkipStart, 
  SkipEnd, People, PeopleFill, Person, PersonBadge, PersonLinesFill, Trash, CaretDown, CaretDownFill, List, XLg, BookHalf, DiscFill, ChevronLeft, BarChartLineFill, 
  ChatText, PencilSquare, Building, Images, PersonFill} from 'ng-bootstrap-icons/icons';

// Select some icons (use an object, not an array)
const icons = {
  House,
  HouseFill,
  Newspaper,
  Telephone,
  People,
  PeopleFill,
  ChatText,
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
  PersonFill,
  PersonBadge,
  PersonLinesFill,
  Trash,
  CaretDown,
  CaretDownFill,
  List,
  XLg,
  BookHalf,
  DiscFill,
  ChevronLeft,
  BarChartLineFill,
  PencilSquare,
  Building,
  Images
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
