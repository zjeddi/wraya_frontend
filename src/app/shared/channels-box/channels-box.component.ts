import { AuthService } from './../../services/auth.service';
import { Component, Input } from '@angular/core';
import { ChannelItem } from '../../models/channel-item.model';
import { SessionService } from '../../services/session.service';
import { ConstantService } from '../../services/constant.service';
import { IconsModule } from '../icons/icons.module';

@Component({
  selector: 'channels-box',
  imports: [
    IconsModule
  ],
  templateUrl: './channels-box.component.html',
  styleUrl: './channels-box.component.css'
})
export class ChannelsBoxComponent {
  @Input() channels: Array<ChannelItem> = [];

  constructor(public readonly authService: AuthService,
    private readonly sessionService: SessionService, 
    private readonly constantService: ConstantService) { }

  ngOnChanges() {
    let ftitle = this.sessionService.data.config.imgalt;
    for (let i = 0; i < this.channels.length; i++) {
      this.channels[i].alt = ftitle + " --- " + this.channels[i].title; 
    }
  }
  
  iconPath(icon: string) {
    return this.constantService.urls.newsLogoUri + icon + ".png";
  }

}
