import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { routes } from './app.routes';
import { HttpLoadStatusInterceptor } from './services/http-interceptor';
import { GalleryModule } from 'ng-gallery';
import { provideNgxMask } from 'ngx-mask';

export const appConfig: ApplicationConfig = {
  providers: [
    provideNgxMask(),
    provideRouter(routes, withComponentInputBinding()),
    importProvidersFrom(GalleryModule),
    provideHttpClient(
      withInterceptors([HttpLoadStatusInterceptor])
    ),
    provideAnimationsAsync()
  ]
};
