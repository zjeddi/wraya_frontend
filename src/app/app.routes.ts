import { RouterModule, Routes } from '@angular/router';
import { FrontPageComponent } from './front-page/front-page.component';
import { NgModule } from '@angular/core';
import { ContactPageComponent } from './contact-page/contact-page.component';
import { NewsPageComponent } from './news-page/news-page.component';
import { AlbumPageComponent } from './album-page/album-page.component';
import { OnlineExamsPageComponent } from './online-exams-page/online-exams-page.component';
import { OnlineExamPageComponent } from './online-exams-page/online-exam-page/online-exam-page.component';
import { OnlineDexamPageComponent } from './online-exams-page/online-dexam-page/online-dexam-page.component';
import { KarbargPageComponent } from './karbarg-page/karbarg-page.component';
import { NoexercisePageComponent } from './noexercise-page/noexercise-page.component';
import { MessagesPageComponent } from './messages-page/messages-page.component';
import { DisciplinePageComponent } from './discipline-page/discipline-page.component';
import { ReportsPageComponent } from './reports-page/reports-page.component';
import { CalendarPageComponent } from './calendar-page/calendar-page.component';
import { JappPageComponent } from './japp-page/japp-page.component';
import { FoodReservePageComponent } from './food-reserve-page/food-reserve-page.component';
import { ContentPageComponent } from './content-page/content-page.component';
import { RegPageComponent } from './reg-page/reg-page.component';
import { RegApplicationPageComponent } from './reg-page/reg-application-page/reg-application-page.component';
import { HtmPageComponent } from './htm-page/htm-page.component';
import { JobApplicationPageComponent } from './japp-page/job-application-page/job-application-page.component';
import { StaffPageComponent } from './staff-page/staff-page.component';
import { LibPageComponent } from './lib-page/lib-page.component';
import { FinancePageComponent } from './finance-page/finance-page.component';
import { GroupPageComponent } from './group-page/group-page.component';
import { GroupLinksPageComponent } from './group-page/group-links-page/group-links-page.component';
import { GroupAboutPageComponent } from './group-page/group-about-page/group-about-page.component';
import { GroupAlbumPageComponent } from './group-page/group-album-page/group-album-page.component';
import { FramePageComponent } from './frame-page/frame-page.component';
import { AppMenuPageComponent } from './application/app-menu-page/app-menu-page.component';
import { AppTodayPageComponent } from './application/app-today-page/app-today-page.component';
import { AppGroupsPageComponent } from './application/app-groups-page/app-groups-page.component';
import { AppContactPageComponent } from './application/app-contact-page/app-contact-page.component';
import { AppUserPageComponent } from './application/app-user-page/app-user-page.component';
import { FaqPageComponent } from './faq-page/faq-page.component';
import { KavoshPageComponent } from './kavosh-page/kavosh-page.component';
import { FormPageComponent } from './form-page/form-page.component';
import { TikReportPageComponent } from './tik-report-page/tik-report-page.component';
import { groupSettingsGuard } from './group-page/groupSettingsGuard';
import { GroupNewsPageComponent } from './group-page/group-news-page/group-news-page.component';

export const routes: Routes = [
    {
        path: "", redirectTo: "/firstpage", pathMatch: "full"
    }, {
        path: "firstpage",
        component: FrontPageComponent
    }, {
        path: "contact/:type",
        component: ContactPageComponent 
    }, {
        path: "content/:id",
        component: ContentPageComponent 
    }, {
        path: "faq",
        component: FaqPageComponent 
    }, {
        path: "news/:type/:page",
        component: NewsPageComponent 
    }, {
        path: "reg",
        component: RegPageComponent 
    }, {
        path: "reg/:op",
        component: RegApplicationPageComponent 
    }, {
        path: "japp",
        component: JappPageComponent 
    }, {
        path: "japp/:op",
        component: JobApplicationPageComponent 
    }, {
        path: "introduce/:target",
        component: HtmPageComponent 
    }, {
        path: "album/:year",
        component: AlbumPageComponent
    }, {
        path: "testExams/:type",
        component: OnlineExamsPageComponent
    }, {
        path: "exam/:intro/:id/:penalty/:emptynotallowed/:token",
        component: OnlineExamPageComponent
    }, {
        path: "dexam/:intro/:id/:penalty/:token",
        component: OnlineDexamPageComponent
    }, {
        path: "karbarg",
        component: KarbargPageComponent
    }, {
        path: "noExercise",
        component: NoexercisePageComponent
    }, {
        path: "messages",
        component: MessagesPageComponent
    }, {
        path: "reports/Tik",
        component: TikReportPageComponent
    }, {
        path: "reports/:type",
        component: ReportsPageComponent
    }, {
        path: "discipline/:type",
        component: DisciplinePageComponent
    }, {
        path: "calendar",
        component: CalendarPageComponent
    }, {
        path: "foodReserve/:tmp",
        component: FoodReservePageComponent
    }, {
        path: "staff/:type",
        component: StaffPageComponent
    }, {
        path: "lib/:type/:cat/:search/:page",
        component: LibPageComponent
    }, {
        path: "kavosh/:page",
        component: KavoshPageComponent
    }, {
        path: "payment/:tmp",
        component: FinancePageComponent
    }, {
        path: "group",
        canActivateChild: [(route: any) => { console.log('inline guard', route.params); return true; }],
        children: [
            { path: ":tid", component: GroupPageComponent },
            { path: "about/:tid", component: GroupAboutPageComponent },
            { path: "contact/:tid", component: ContactPageComponent },
            { path: "content/:tid/:id", component: ContentPageComponent },
            { path: "news/:tid/:tindex/:type/:page", component: GroupNewsPageComponent },
            { path: "links/:tid/:tindex/:group/:page", component: GroupLinksPageComponent },
            { path: "album/:tid/:tindex/:group/:page", component: GroupAlbumPageComponent }
        ]
    }, {
        path: "form/:op/:id",
        component: FormPageComponent
    }, {
        path: "frame/:type/:op/:id/:height",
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
        path: "app/user",
        component: AppUserPageComponent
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
  