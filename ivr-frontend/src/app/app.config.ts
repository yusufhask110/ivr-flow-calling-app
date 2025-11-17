import { ApplicationConfig } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';
import Lara from '@primeuix/themes/lara';

import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes'; 
// import { SidebarComponent } from './Componets/SideBarComponets/sidebarcontrol/sidebarcontrol';


export const appConfig: ApplicationConfig = {
  providers: [
    provideAnimationsAsync(), // ✅ animations
    provideHttpClient(),      // ✅ HttpClientModule ka replacement
    provideRouter(routes),    // ✅ RouterOutlet ka support
    providePrimeNG({
      theme: {
        preset: Lara,
        options: {
          darkModeSelector: false  
        }
      }
    })
  ]
};