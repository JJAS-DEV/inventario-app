import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptors, withInterceptorsFromDi } from '@angular/common/http';
import { tokenInterceptor } from './interceptors/tokenInterceptor/token.interceptor';

export const appConfig: ApplicationConfig = {

providers: [
  provideZoneChangeDetection({ eventCoalescing: true }),
  provideRouter(routes),

  provideHttpClient(withInterceptorsFromDi()),

  {
    provide: HTTP_INTERCEPTORS,
    useClass: tokenInterceptor,
    multi: true
  },

  provideClientHydration(withEventReplay())
]
};
