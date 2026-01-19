import { Routes } from '@angular/router';
import { HomePage } from './components/home-page/home-page';
import { Navbar } from './components/navbar/navbar';
import { LoginPage } from './components/login-page/login-page'
import { ManageClothes } from './components/manage-clothes/manage-clothes';
import { Profile } from './components/profile/profile';
import { Statistics } from './components/statistics/statistics';

export const routes: Routes = [
  {
    path: '',
    component: LoginPage,
  },
  {
    path: '',
    component: Navbar,  // Parent component with navbar
    children: [
      {
        path: 'dashboard',
        component: HomePage,
      },
      {
        path: 'profile',
        component: Profile,
      },
      {
        path: 'manageClothes',
        component: ManageClothes,
      },
      {
        path: 'statistics',
        component: Statistics,
      },
    ],
  },
];