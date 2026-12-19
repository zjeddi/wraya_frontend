import { Component, Input } from '@angular/core';
import { LeagueTeam } from '../../models/league-team.model';
import { tableAnimation } from '../../services/animations';

@Component({
    selector: 'lig-bartar',
    imports: [],
    templateUrl: './lig-bartar.component.html',
    styleUrl: './lig-bartar.component.css',
    animations: [tableAnimation]
})
export class LigBartarComponent {
  constructor() { }

  @Input() teams: Array<LeagueTeam> = [];
}
