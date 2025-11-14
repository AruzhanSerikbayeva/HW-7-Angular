import { Routes } from '@angular/router';
import { Layout } from './pages/admin/layout/layout';
import { Home } from './pages/admin/home/home';
import { About } from './pages/admin/about/about';
import { ItemsListComponent } from './pages/admin/items/items-list/items-list';
import { ItemDetailsComponent } from './pages/admin/items/item-details/item-details';
import { LoginComponent } from './pages/admin/login/login';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', component: Home },
      { path: 'about', component: About },
      { path: 'items', component: ItemsListComponent },
      { path: 'items/:id', component: ItemDetailsComponent },
      { path: 'login', component: LoginComponent }
    ]
  }
];
