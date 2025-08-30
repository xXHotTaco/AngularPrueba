import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    // Aquí puedes agregar más providers como routing, HTTP client, etc.
    // provideRouter(routes),
    // provideHttpClient(),
  ]
};