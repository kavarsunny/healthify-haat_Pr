import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home.component').then((m) => m.HomeComponent),
    title: 'Healthify Haat | Building a Healthier Tomorrow',
  },
  {
    path: 'about-us',
    loadComponent: () =>
      import('./pages/about/about.component').then((m) => m.AboutComponent),
    title: 'About Us | Healthify Haat',
  },
  {
    path: 'our-mission',
    loadComponent: () =>
      import('./pages/mission/mission.component').then(
        (m) => m.MissionComponent
      ),
    title: 'Our Mission | Healthify Haat',
  },
  {
    path: 'our-approach',
    loadComponent: () =>
      import('./pages/approach/approach.component').then(
        (m) => m.ApproachComponent
      ),
    title: 'Our Approach | Healthify Haat',
  },
  {
    path: 'our-initiative',
    loadComponent: () =>
      import('./pages/initiative/initiative.component').then(
        (m) => m.InitiativeComponent
      ),
    title: 'Our Initiative | Healthify Haat',
  },
  {
    path: 'impact',
    loadComponent: () =>
      import('./pages/impact/impact.component').then((m) => m.ImpactComponent),
    title: 'Impact | Healthify Haat',
  },
  {
    path: 'team',
    loadComponent: () =>
      import('./pages/team/team.component').then((m) => m.TeamComponent),
    title: 'Team | Healthify Haat',
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./pages/contact/contact.component').then(
        (m) => m.ContactComponent
      ),
    title: 'Contact Us | Healthify Haat',
  },
  { path: '**', redirectTo: '' },
];
