import { Routes } from '@angular/router';
import { IntroComponent } from './components/intro/intro.component';
import { LevelsComponent } from './components/levels/levels.component';
import { ContentComponent } from './components/content/content.component';
import { levelGuard } from './guards/level.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/intro', pathMatch: 'full' },
  { path: 'intro', component: IntroComponent },
  { path: 'levels', component: LevelsComponent },
  { path: 'level/:id', component: ContentComponent, canActivate: [levelGuard] },
  { path: '**', redirectTo: '/intro' }
];
