import { NgModule } from '@angular/core';

import { BootstrapIconsModule } from 'ng-bootstrap-icons';
import { House, HouseFill, Newspaper, Telephone, Check, CheckCircle, Exclamation, ExclamationTriangle, ExclamationCircle, SkipBackward, SkipForward, SkipStart, 
  SkipEnd, People, PeopleFill, Person, PersonBadge, PersonLinesFill, Trash, CaretDown, CaretDownFill, List, XLg, BookHalf, DiscFill, ChevronLeft, BarChartLineFill, 
  ChatText, PencilSquare, Building, Images, PersonFill, CalendarCheck, EmojiLaughing, CalendarEvent,
  SkipBackwardFill, SkipForwardFill, SkipStartFill, SkipEndFill, ArrowLeft, Eye, EyeSlash,
  QuestionSquare, Award,
  CardImage,
  PersonCheck,
  MortarboardFill,
  Mortarboard,
  PersonVideo3,
  AwardFill,
  ClockHistory,
  Stars,
  Star,
  StarFill,
  Bank,
  Fullscreen,
  Dribbble} from 'ng-bootstrap-icons/icons';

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
  SkipBackwardFill,
  SkipForward, 
  SkipForwardFill,
  SkipStart, 
  SkipStartFill,
  SkipEnd,
  SkipEndFill,
  Person,
  PersonCheck,
  PersonFill,
  PersonBadge,
  PersonLinesFill,
  Trash,
  CaretDown,
  CaretDownFill,
  CardImage,
  List,
  XLg,
  BookHalf,
  DiscFill,
  ChevronLeft,
  BarChartLineFill,
  PencilSquare,
  Building,
  Images,
  CalendarCheck,
  EmojiLaughing,
  CalendarEvent,
  ArrowLeft,
  Eye,
  EyeSlash,
  QuestionSquare,
  Award,
  AwardFill,
  Mortarboard,
  MortarboardFill,
  PersonVideo3,
  ClockHistory,
  Stars,
  Star,
  StarFill,
  Bank,
  Fullscreen,
  Dribbble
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
