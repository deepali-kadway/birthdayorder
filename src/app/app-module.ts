import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './components/home/home';
import { TaskComponent } from './components/task/task';
import { TasksComponent } from './components/tasks/tasks';
import { Navbar } from './components/navbar/navbar';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [
    App,
    Home,
    TaskComponent,
    TasksComponent,
    Navbar
  ],
  imports: [
    BrowserModule,
    CommonModule,
    AppRoutingModule,
    HttpClientModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
