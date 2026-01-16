import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ArrosageService } from '../../../services/arrosage.service';
import { JournalArrosage } from '../../../models/journal-arrosage.model';

@Component({
  selector: 'app-journal-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './journal-list.component.html'
})
export class JournalListComponent implements OnInit {

  journal: JournalArrosage[] = [];

  constructor(private arrosageService: ArrosageService) {}

  ngOnInit(): void {
    this.arrosageService.getJournal().subscribe((data: JournalArrosage[]) => {
      this.journal = data;
    });
  }
}
