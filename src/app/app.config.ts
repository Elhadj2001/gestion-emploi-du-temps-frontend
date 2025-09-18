import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http'; // Importer withInterceptors
import { routes } from './app.routes';
import { authInterceptor } from './auth-interceptor'; // Importer notre intercepteur
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideAnimationsAsync(),
    // On dit à HttpClient d'utiliser notre intercepteur pour chaque requête
    provideHttpClient(withInterceptors([authInterceptor]))
  ]
};