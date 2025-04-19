import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { LeagueTeam } from '../../models/league-team.model';
import { tableAnimation } from '../../services/animations';

@Component({
    selector: 'app-lig-bartar',
    imports: [CommonModule],
    templateUrl: './lig-bartar.component.html',
    styleUrl: './lig-bartar.component.less',
    animations: [tableAnimation]
})
export class LigBartarComponent {
  constructor() { }

  @Input() teams: Array<LeagueTeam> = [];
  @Input() className!: string;
}
