import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ArrosageService } from '../../../services/arrosage.service';
import { ProgrammeArrosage } from '../../../models/programme-arrosage.model';

@Component({
  selector: 'app-programme-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './programme-list.component.html'
})
export class ProgrammeListComponent implements OnInit {

  programmes: ProgrammeArrosage[] = [];

  newProgramme: ProgrammeArrosage = {
    parcelleId: 0,
    datePlanifiee: '',
    duree: 0,
    volumePrevu: 0,
    statut: 'PLANIFIE'
  };

  constructor(private arrosageService: ArrosageService) {}

  ngOnInit(): void {
    this.loadProgrammes();
  }

  loadProgrammes(): void {
    this.arrosageService.getProgrammes()
      .subscribe(data => this.programmes = data);
  }

  createProgramme(): void {
    this.arrosageService.createProgramme(this.newProgramme)
      .subscribe(() => {
        this.loadProgrammes();
        this.resetForm();
      });
  }

  deleteProgramme(id?: number): void {
    if (!id) return;
    this.arrosageService.deleteProgramme(id)
      .subscribe(() => this.loadProgrammes());
  }

  resetForm() {
    this.newProgramme = {
      parcelleId: 0,
      datePlanifiee: '',
      duree: 0,
      volumePrevu: 0,
      statut: 'PLANIFIE'
    };
  }
}
