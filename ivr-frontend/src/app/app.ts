

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenubarModule } from 'primeng/menubar';
import { Router } from '@angular/router';
import { IvrDesignerComponent } from "./components/ivr-designer/ivr-designer";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MenubarModule, RouterOutlet, IvrDesignerComponent,FormsModule, CommonModule],
      templateUrl: './app.html',
         styleUrl: './app.scss',
  
})
export class App {
  selectedCompany: any = null;
  items = [
    { label: 'IVR Configuration', routerLink: '/company' },
    { label: 'IVR Designer', routerLink: '/designer' }
  ];
}




