import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing-module';

import { App } from './app';
import { ProductListComponent } from './components/product-list-component/product-list-component';
import { MainLayoutComponent } from './components/main-layout-component/main-layout-component';
import { UserListComponent } from './components/user-list-component/user-list-component';
import { UserFormComponent } from './components/user-form-component/user-form-component';
import { CategoryListComponent } from './components/category-list-component/category-list-component';
import { CategoryFormComponent } from './components/category-form-component/category-form-component';
import { ProductFormComponent } from './components/product-form-component/product-form-component';
import { LogsComponent } from './components/logs-component/logs-component';
import { LoginComponent } from './components/login-component/login-component';

import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { LoggerInterceptor } from './interceptors/logger.interceptor';


@NgModule({
  declarations: [
    App,
    ProductListComponent,
    MainLayoutComponent,
    UserListComponent,
    UserFormComponent,
    CategoryListComponent,
    CategoryFormComponent,
    ProductFormComponent,
    LogsComponent,
    LoginComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FontAwesomeModule,
    HttpClientModule,
    ReactiveFormsModule,
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    { provide: HTTP_INTERCEPTORS, useClass: LoggerInterceptor, multi: true },
  ],
  bootstrap: [App]
})
export class AppModule { }
