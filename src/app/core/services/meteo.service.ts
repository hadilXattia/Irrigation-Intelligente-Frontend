import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { StationMeteo } from '../models/station.model';
import { Prevision } from '../models/prevision.model';

@Injectable({ providedIn: 'root' })
export class MeteoService {

  private baseUrl = environment.apiUrl + '/meteo';

  constructor(private http: HttpClient) {}

  getStations() {
    return this.http.get<StationMeteo[]>(`${this.baseUrl}/api/stations`);
  }

  createStation(station: StationMeteo) {
    return this.http.post(`${this.baseUrl}/api/stations`, station);
  }

  getPrevisions() {
    return this.http.get<Prevision[]>(`${this.baseUrl}/api/previsions`);
  }

  createPrevision(prevision: Prevision) {
    return this.http.post(`${this.baseUrl}/api/previsions`, prevision);
  }

  getLatestPrevision() {
    return this.http.get<Prevision>(`${this.baseUrl}/api/previsions/latest`);
  }
}
