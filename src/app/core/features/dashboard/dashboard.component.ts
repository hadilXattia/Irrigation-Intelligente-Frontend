import { Component, OnInit } from '@angular/core';
import { MeteoService } from '../../services/meteo.service';
import { ArrosageService } from '../../services/arrosage.service';
import { Prevision } from '../../models/prevision.model';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {

  latestPrevision: Prevision | null = null;
  programmesCount = 0;
  journalCount = 0;

  constructor(
    private meteoService: MeteoService,
    private arrosageService: ArrosageService
  ) {}

  ngOnInit(): void {
    this.meteoService.getLatestPrevision()
      .subscribe(p => this.latestPrevision = p);

    this.arrosageService.getProgrammes()
      .subscribe(p => this.programmesCount = p.length);

    this.arrosageService.getJournal()
      .subscribe(j => this.journalCount = j.length);
  }
}

