import { Component, OnInit } from '@angular/core';
import { Router, IsActiveMatchOptions } from '@angular/router';
import { SessionService } from '../../../services/session.service';
import { IconsModule } from '../../../templates/icons/icons.module';
import { ConstantService } from '../../../services/constant.service';

@Component({
    selector: 'app-footer-menu',
    imports: [
      IconsModule
    ],
    templateUrl: './footer-menu.component.html',
    styleUrl: './footer-menu.component.css'
})
export class FooterMenuComponent implements OnInit {
    album = false;
    news = true;
    today = true;
    menu = true;
    contact = true;

    private readonly matchOptions: IsActiveMatchOptions = {
        paths: 'subset',
        queryParams: 'ignored',
        matrixParams: 'ignored',
        fragment: 'ignored'
    };

    constructor(
        private router: Router,
        public constantService: ConstantService,
        public sessionService: SessionService
    ) {}

    ngOnInit() {
        this.album = this.sessionService.data.appItems.indexOf('آلبوم') >= 0;
        this.router.navigate(['app/menu']);
    }

    isActive(url: string): boolean {
        return this.router.isActive(
            this.router.createUrlTree([url]),
            this.matchOptions
        );
    }

    menuClick() {
        this.router.navigate(['app/menu']);
    }

    todayClick() {
        this.router.navigate(['app/today']);
        this.sessionService.resetNotification('today');
    }

    newsClick() {
        this.router.navigate([this.constantService.links.fpNewsLink]);
        this.sessionService.resetNotification('news');
    }

    albumClick() {
        this.router.navigate(['album/0']);
        this.sessionService.resetNotification('album');
    }

    contactClick() {
        this.router.navigate(['app/contact']);
    }
}
