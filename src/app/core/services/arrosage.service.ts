import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { ProgrammeArrosage } from '../models/programme-arrosage.model';
import { JournalArrosage } from '../models/journal-arrosage.model';

@Injectable({ providedIn: 'root' })
export class ArrosageService {

  private baseUrl = environment.apiUrl + '/arrosage';

  constructor(private http: HttpClient) {}

  getProgrammes() {
    return this.http.get<ProgrammeArrosage[]>(`${this.baseUrl}/api/arrosage/programmes`);
  }

  createProgramme(p: ProgrammeArrosage) {
    return this.http.post(`${this.baseUrl}/api/arrosage/programmes`, p);
  }

  deleteProgramme(id: number) {
    return this.http.delete(`${this.baseUrl}/api/arrosage/programmes/${id}`);
  }

  getJournal() {
    return this.http.get<JournalArrosage[]>(`${this.baseUrl}/api/arrosage/journal`);
  }
}
