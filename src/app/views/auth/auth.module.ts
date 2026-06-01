import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthRoutingModule } from './auth-routing.module';
import { LoginComponent } from './login/login.component';
import { SharedPackageModule } from 'src/app/shared/shared-packge.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LandingModule } from 'src/app/demo/components/landing/landing.module';
import { RegistrationComponent } from './registration/registration.component';


@NgModule({
  declarations: [
    LoginComponent,
    RegistrationComponent
  ],
  imports: [
    CommonModule,
    AuthRoutingModule,
    SharedPackageModule,
    FormsModule,
    ReactiveFormsModule,
    LandingModule
  ]
})
export class AuthModule { }
