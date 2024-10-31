import { WebService } from './../services/web.service';
import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { DeviceService } from '../services/device.service';
import { UtilService } from '../services/util.service';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
    selector: 'app-contact-page',
    standalone: true,
    templateUrl: './contact-page.component.html',
    styles: ``,
    imports: [CommonModule, FormsModule]
})

export class ContactPageComponent implements OnInit {
    @Input() type!: string;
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
        private webService: WebService) { }

    submitComment(form: NgForm) {
        if (form.valid) {
            this.webService.postComment(this.type, this.uname, this.uemail, this.umobile, this.umessage).subscribe(
                response => {
                    this.utilService.modalAlert("پيام شما با موفقيت ارسال شد", "success", false);
                    this.umessage = "";
                }
            );
        }
        else {
        }
    }    

    ngOnInit() {
        this.screenMode = this.deviceService.screenMode;
        this.utilService.setPageVisibleColumns(false, false, true, false, false);
    }
}
