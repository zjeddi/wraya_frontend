import { Component, Input, OnInit } from '@angular/core';
import { SessionData } from '../../models/common/session-data.model';
import { SessionService } from '../../services/session.service';
import { DeviceService } from '../../services/device.service';

@Component({
  selector: 'app-application-menu',
  imports: [],
  templateUrl: './application-menu.component.html',
  styleUrl: './application-menu.component.less'
})

export class ApplicationMenuComponent implements OnInit {

  constructor(private deviceService: DeviceService,
    private sessionService: SessionService) { }

  ngOnInit() {
    
  }
}
