import { Routes } from '@angular/router';
import { CompanyFormComponent } from './components/company-form/company-form';
import { IvrDesignerComponent } from './components/ivr-designer/ivr-designer';

export const routes: Routes = [
  { path: '', redirectTo: 'company', pathMatch: 'full' },
   { path: 'company', component: CompanyFormComponent },
  { path: 'designer', component: IvrDesignerComponent }
];