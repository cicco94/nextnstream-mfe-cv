import { Routes } from '@angular/router';
import { CvComponent } from './cv.component';

/**
 * PUBLIC API of this micro-frontend (see `exposes` in federation.config.mjs).
 * The shell mounts these routes under /cv.
 */
export const CV_ROUTES: Routes = [{ path: '', component: CvComponent, title: 'CV · Andrea Ciccotta' }];
