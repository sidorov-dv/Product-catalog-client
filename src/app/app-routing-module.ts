import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login-component/login-component';
import { MainLayoutComponent } from './components/main-layout-component/main-layout-component';
import { ProductListComponent } from './components/product-list-component/product-list-component';
import { ProductFormComponent } from './components/product-form-component/product-form-component';
import { UserListComponent } from './components/user-list-component/user-list-component';
import { UserFormComponent } from './components/user-form-component/user-form-component';
import { CategoryListComponent } from './components/category-list-component/category-list-component';
import { CategoryFormComponent } from './components/category-form-component/category-form-component';
import { LogsComponent } from './components/logs-component/logs-component';
import { AuthGuard } from './guards/auth.guard';
import { RoleGuard } from './guards/role.guard';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'users',
        component: UserListComponent,
        canActivate: [RoleGuard],
        data: { roles: ['admin'] },
      },
      {
        path: 'users/new',
        component: UserFormComponent,
        canActivate: [RoleGuard],
        data: { roles: ['admin'] },
      },
      {
        path: 'categories',
        component: CategoryListComponent,
        canActivate: [RoleGuard],
        data: { roles: ['admin', 'advanced'] },
      },
      {
        path: 'categories/new',
        component: CategoryFormComponent,
        canActivate: [RoleGuard],
        data: { roles: ['admin', 'advanced'] },
      },
      {
        path: 'categories/:catId/edit',
        component: CategoryFormComponent,
        canActivate: [RoleGuard],
        data: { roles: ['admin', 'advanced'] },
      },
      { path: 'products', component: ProductListComponent },
      { path: 'products/new', component: ProductFormComponent },
      { path: 'products/:prodId/edit', component: ProductFormComponent },
      { path: 'logs', component: LogsComponent },
      { path: '', redirectTo: 'products', pathMatch: 'full' },
    ]
  },
  { path: '**', redirectTo: 'login' },
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
