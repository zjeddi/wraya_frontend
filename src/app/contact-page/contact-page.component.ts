import { SessionService } from './../services/session.service';
import { CommonModule } from '@angular/common';
import { Component, Input, inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { DeviceService } from '../services/device.service';
import { AllowInputDirective } from "../directives/allow-input.directive";

@Component({
    selector: 'app-contact-page',
    standalone: true,
    templateUrl: './contact-page.component.html',
    styles: ``,
    imports: [CommonModule]
})
export class ContactPageComponent {

    @Input() type: string = "";
    screenMode: string = "";
    ispublic: boolean = false;
    showComments: boolean = false;
    selectReceiver: boolean = false;
    receivers: Array<any> = [];
    showMobile: boolean = false;
    name: string = "";
    email: string = "";
    mobile: string = "";
    receiver: string = "";
    Message: string = "";

    constructor(private deviceService: DeviceService, 
        private sessionService: SessionService, 
        public authService: AuthService) { }

    submitComment() {
    }

    ngOnChanges() {
        if (this.type === "contact") {
            this.showComments = false;
            this.selectReceiver = true;
            this.showMobile = true;
            this.ispublic = true;
            this.receivers = [{ "code": "Manager", "title": "ارسال به مديريت" }, { "code": "PCommunity", "title": "ارسال به انجمن اوليا" }]
        } else if (this.type === "critic" || this.type === "suggestion") {
            this.showComments = false;
            this.selectReceiver = false;
            this.showMobile = true;
            this.ispublic = true;
        }
    }

    ngOnInit() {
        this.sessionService.setPageVisibleColumns(false, false, true, false, true);
        this.screenMode = this.deviceService.screenMode;
    }
}
