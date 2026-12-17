import { SessionService } from './../services/session.service';
import { WebService } from './../services/web.service';
import { Component, Input, OnChanges } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { DeviceService } from '../services/device.service';
import { UtilService } from '../services/util.service';
import { FormsModule, NgForm } from '@angular/forms';
import { AllowInputDirective } from '../services/directives/allow-input.directive';
import { TextareaInputComponent } from "../templates/input-fields/textarea-input.component";
import { TitleInputComponent } from '../templates/input-fields/title-input.component';
import { MobileNumComponent } from '../templates/input-fields/mobile-num.component';
import { IconsModule } from '../templates/icons/icons.module';
import { ProfanityFilter, WordList } from 'persian-text-guard';

const profanityFilter = new ProfanityFilter(WordList.all);
const categoryNames: Record<string, string> = {
    profanity: 'فحاشی',
    sexual: 'محتوای جنسی',
    insult: 'توهین',
    slur: 'نفرت‌پراکنی',
    harassment: 'آزار و اذیت',
    mild: 'الفاظ ناشایست'
};

@Component({
    selector: 'contact-page',
    templateUrl: './contact-page.component.html',
    styleUrl: './contact-page.component.css',
    imports: [
        FormsModule, 
        AllowInputDirective,
        TitleInputComponent,
        MobileNumComponent, 
        TextareaInputComponent,
        IconsModule
    ]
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
        if (!form.valid) {
            await this.utilService.alertIncompleteForm();
            return;
        }

        const abuse = this.findAbuse(this.uname, this.umessage);
        if (abuse.length) {
            await this.utilService.modalError(
                `پیام شما ارسال نشد، زیرا شامل موارد نامناسب است: ${abuse.join('، ')}`,
                "danger", false);
            return;
        }

        const response = await this.webService.postComment(this.type, this.tid, this.uname, this.uemail, this.umobile, this.umessage);
        if (response.entity) {
            await this.utilService.modalAlert("پيام شما با موفقيت ارسال شد", "success", false);
            this.umessage = "";
        }
        else {
            await this.utilService.modalError(response.message, "danger", false);
        }
    }

    private findAbuse(...texts: string[]): string[] {
        const categories = texts
            .flatMap(text => profanityFilter.findMatches(text ?? ''))
            .map(match => categoryNames[match.word.category] ?? match.word.category);
        return [...new Set(categories)];
    }

    ngOnChanges() {
        this.screenMode = this.deviceService.screenMode;
        this.sessionService.setPageVisibleColumns(true, false, true, false, true, true, true, this.tid);
    }
}
