import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MeteoService } from '../../../services/meteo.service';
import { StationMeteo } from '../../../models/station.model';

@Component({
  selector: 'app-station-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './station-list.component.html'
})
export class StationListComponent implements OnInit {

  stations: StationMeteo[] = [];

  newStation: StationMeteo = {
    nom: '',
    latitude: 0,
    longitude: 0,
    fournisseur: ''
  };

  constructor(private meteoService: MeteoService) {}

  ngOnInit(): void {
    this.loadStations();
  }

  loadStations() {
    this.meteoService.getStations().subscribe((data: StationMeteo[]) => {
      this.stations = data;
    });
  }

  createStation() {
    this.meteoService.createStation(this.newStation).subscribe(() => {
      this.loadStations();
    });
  }
}
