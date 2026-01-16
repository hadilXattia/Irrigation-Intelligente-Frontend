import { Routes } from '@angular/router';
import { DashboardComponent } from './core/features/dashboard/dashboard.component';
import { MeteoListComponent } from './core/features/meteo/meteo-list/meteo-list.component';
import { ProgrammeListComponent } from './core/features/arrosage/programme-list/programme-list.component';
import { PrevisionListComponent } from './core/features/meteo/prevision-list/prevision-list.component';
import { StationListComponent } from './core/features/meteo/station-list/station-list.component';
import { JournalListComponent } from './core/features/arrosage/journal-list/journal-list.component';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'meteo', component: MeteoListComponent },
   { path: 'meteo/stations', component: StationListComponent },
  { path: 'meteo/previsions', component: PrevisionListComponent },
  { path: 'arrosage', component: ProgrammeListComponent },
    { path: 'arrosage/programmes', component: ProgrammeListComponent },
  { path: 'arrosage/journal', component: JournalListComponent },
  { path: '**', redirectTo: '' }
];
