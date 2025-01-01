import { RouterModule, Routes } from '@angular/router';
import { FrontPageComponent } from './front-page/front-page.component';
import { NgModule } from '@angular/core';
import { ContactPageComponent } from './contact-page/contact-page.component';
import { NewsPageComponent } from './news-page/news-page.component';
import { AlbumPageComponent } from './album-page/album-page.component';
import { OnlineExamsPageComponent } from './online-exams-page/online-exams-page.component';
import { OnlineExamPageComponent } from './online-exam-page/online-exam-page.component';
import { OnlineDexamPageComponent } from './online-dexam-page/online-dexam-page.component';
import { KarbargPageComponent } from './karbarg-page/karbarg-page.component';
import { NoexercisePageComponent } from './noexercise-page/noexercise-page.component';
import { MessagesPageComponent } from './messages-page/messages-page.component';
import { DisciplinePageComponent } from './discipline-page/discipline-page.component';
import { ReportPageComponent } from './report-page/report-page.component';
import { CalendarPageComponent } from './calendar-page/calendar-page.component';
import { JappPageComponent } from './japp-page/japp-page.component';
import { FoodReservePageComponent } from './food-reserve-page/food-reserve-page.component';
import { ContentPageComponent } from './content-page/content-page.component';
import { RegPageComponent } from './reg-page/reg-page.component';
import { RegApplicationPageComponent } from './reg-application-page/reg-application-page.component';
import { HtmPageComponent } from './htm-page/htm-page.component';
import { JobApplicationPageComponent } from './job-application-page/job-application-page.component';
import { StaffPageComponent } from './staff-page/staff-page.component';
import { LibPageComponent } from './lib-page/lib-page.component';
import { FinancePageComponent } from './finance-page/finance-page.component';
import { GroupPageComponent } from './group-page/group-page.component';
import { GroupLinksPageComponent } from './group-links-page/group-links-page.component';
import { GroupAboutPageComponent } from './group-about-page/group-about-page.component';
import { GroupAlbumPageComponent } from './group-album-page/group-album-page.component';
import { FramePageComponent } from './frame-page/frame-page.component';
import { AppMenuPageComponent } from './application/app-menu-page/app-menu-page.component';
import { AppTodayPageComponent } from './application/app-today-page/app-today-page.component';
import { AppGroupsPageComponent } from './application/app-groups-page/app-groups-page.component';
import { AppContactPageComponent } from './application/app-contact-page/app-contact-page.component';

export const routes: Routes = [
    {
        path: "", redirectTo: "/firstpage", pathMatch: "full"
    }, {
        path: "firstpage",
        component: FrontPageComponent
    }, {
        path: "contact/:type",
        title: "تماس", 
        component: ContactPageComponent 
    }, {
        path: "content/:id",
        title: "مشاهده مطلب", 
        component: ContentPageComponent 
    }, {
        path: "news/:type/:page",
        title: "خبر", 
        component: NewsPageComponent 
    }, {
        path: "reg",
        title: "پيش ثبت نام", 
        component: RegPageComponent 
    }, {
        path: "reg/:op",
        title: "فرم پيش ثبت نام", 
        component: RegApplicationPageComponent 
    }, {
        path: "japp",
        title: "دعوت به همکاری", 
        component: JappPageComponent 
    }, {
        path: "japp/:op",
        title: "فرم دعوت به همکاری", 
        component: JobApplicationPageComponent 
    }, {
        path: "introduce/:target",
        component: HtmPageComponent 
    }, {
        path: "album/:year",
        title: "آلبوم تصاوير", 
        component: AlbumPageComponent
    }, {
        path: "testExams/:type",
        title: "آزمونهای برخط", 
        component: OnlineExamsPageComponent
    }, {
        path: "exam/:intro/:id/:wp/:token",
        title: "آزمون برخط چندگزينه ای", 
        component: OnlineExamPageComponent
    }, {
        path: "dexam/:intro/:id/:wp/:token",
        title: "آزمون برخط تشريحی", 
        component: OnlineDexamPageComponent
    }, {
        path: "karbarg",
        title: "کاربرگ", 
        component: KarbargPageComponent
    }, {
        path: "noExercise",
        title: "گزارش عدم انجام تکاليف", 
        component: NoexercisePageComponent
    }, {
        path: "messages",
        title: "پيامها", 
        component: MessagesPageComponent
    }, {
        path: "reports/:type",
        title: "گزارشهای درسی", 
        component: ReportPageComponent
    }, {
        path: "discipline/:type",
        title: "گزارش انظباطی", 
        component: DisciplinePageComponent
    }, {
        path: "calendar",
        title: "تقويم مدرسه", 
        component: CalendarPageComponent
    }, {
        path: "foodReserve/:tmp",
        title: "رزرو غذا", 
        component: FoodReservePageComponent
    }, {
        path: "staff/:type",
        title: "معرفی کادر مجموعه", 
        component: StaffPageComponent
    }, {
        path: "lib/:type/:cat/:search/:page",
        title: "معرفی کتابها", 
        component: LibPageComponent
    }, {
        path: "payment/:tmp",
        title: "پرداخت برخط", 
        component: FinancePageComponent
    }, {
        path: "group/:tid",
        title: "صفحه گروه", 
        component: GroupPageComponent
    }, {
        path: "group/about/:tid",
        title: "درباره صفحه گروه", 
        component: GroupAboutPageComponent
    }, {
        path: "group/contact/:tid",
        title: "تماس با مدير گروه", 
        component: ContactPageComponent
    }, {
        path: "group/content/:tid/:id",
        title: "مطلب گروه", 
        component: ContentPageComponent
    }, {
        path: "group/news/:tid/:tindex/:type/:page",
        title: "اخبار گروه", 
        component: NewsPageComponent
    }, {
        path: "group/links/:tid/:tindex/:group/:page",
        title: "لينکهای گروه", 
        component: GroupLinksPageComponent
    }, {
        path: "group/album/:tid/:tindex/:group/:page",
        title: "آلبوم تصاوير گروه", 
        component: GroupAlbumPageComponent
    }, {
        path: "frame/:type/:op/:id/:height",
        title: "فرمساز", 
        component: FramePageComponent
    }, {
        path: "app/menu",
        component: AppMenuPageComponent
    }, {
        path: "app/today",
        component: AppTodayPageComponent
    }, {
        path: "app/groups",
        component: AppGroupsPageComponent
    }, {
        path: "app/contact",
        component: AppContactPageComponent
    }, { 
        path: '**', 
        component: FrontPageComponent
    }
];

@NgModule({ 
    imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: "top" })], 
    exports: [RouterModule], 
    providers: [] 
  }) 

export class AppRoutingModule { } 
  