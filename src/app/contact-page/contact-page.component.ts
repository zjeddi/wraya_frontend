import { SessionService } from './../services/session.service';
import { WebService } from './../services/web.service';
import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { DeviceService } from '../services/device.service';
import { UtilService } from '../services/util.service';
import { FormsModule, NgForm } from '@angular/forms';
import { AllowInputDirective } from '../services/directives/allow-input.directive';
import { NgxMaskDirective } from 'ngx-mask';

@Component({
    selector: 'app-contact-page',
    templateUrl: './contact-page.component.html',
    styleUrl: './contact-page.component.less',
    imports: [CommonModule, FormsModule, AllowInputDirective, NgxMaskDirective]
})

export class ContactPageComponent implements OnChanges {
    @Input() type: string = "";
    @Input() tid: string = "-";
    ispublic!: boolean;
    screenMode: string = "";
    showComments!: boolean;
    showMobile!: boolean;
    uname: string = "";
    uemail: string = "";
    umobile: string = "";
    umessage: string = "";

    constructor(private deviceService: DeviceService, 
        private utilService: UtilService,
        public authService: AuthService,
        private sessionService: SessionService,
        private webService: WebService) { }

    async submitComment(form: NgForm) {
        if (form.valid) {
            const response = await this.webService.postComment(this.type, this.tid, this.uname, this.uemail, this.umobile, this.umessage);
            if (response.entity) {
                await this.utilService.modalAlert("پيام شما با موفقيت ارسال شد", "success", false);
                this.umessage = "";
            }
            else {
                await this.utilService.modalError(response.message, "danger", false);
            }
        } else {
            await this.utilService.alertIncompleteForm();
        }
    }    

    ngOnChanges() {
        this.screenMode = this.deviceService.screenMode;
        this.sessionService.setPageVisibleColumns(true,  true, false, false, true, false, false, true, true, true, this.tid);
    }
}
