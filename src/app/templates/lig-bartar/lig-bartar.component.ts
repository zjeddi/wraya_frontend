import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { LeagueTeam } from '../../models/league-team.model';
import { ToolIcon } from '../../models/tool-icon.model';

@Component({
  selector: 'app-lig-bartar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lig-bartar.component.html',
  styles: ``
})
export class LigBartarComponent {
  constructor() { }

  icon : ToolIcon = { class: "Icon", title: "تبريک تولد", url: "balloon.png" };
  @Input() teams: Array<LeagueTeam> = [];
}
