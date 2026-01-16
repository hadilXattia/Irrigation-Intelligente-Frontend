import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MeteoService } from '../../../services/meteo.service';
import { Prevision } from '../../../models/prevision.model';

@Component({
  selector: 'app-prevision-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './prevision-list.component.html'
})
export class PrevisionListComponent implements OnInit {

  previsions: Prevision[] = [];

  newPrevision: Prevision = {
    date: '',
    temperatureMax: 0,
    temperatureMin: 0,
    pluiePrevue: false,
    vent: 0
  };

  constructor(private meteoService: MeteoService) {}

  ngOnInit(): void {
    this.loadPrevisions();
  }

  loadPrevisions() {
this.meteoService.getPrevisions().subscribe((data: Prevision[]) => {
  this.previsions = data;
});

  }

  createPrevision() {
    this.meteoService.createPrevision(this.newPrevision).subscribe(() => {
      this.loadPrevisions();
      this.newPrevision = {
        date: '',
        temperatureMax: 0,
        temperatureMin: 0,
        pluiePrevue: false,
        vent: 0
      };
    });
  }
}
