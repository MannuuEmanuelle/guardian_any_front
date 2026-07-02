import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app'; // <-- Garanta que termina em app.component

bootstrapApplication(AppComponent, appConfig) // <-- Mude de App para AppComponent
  .catch((err) => console.error(err));