import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProfileMangementRoutingModule } from './profile-mangement-routing.module';
import { MyProfileComponent } from './my-profile/my-profile.component';
import { SharedPackageModule } from 'src/app/shared/shared-packge.module';


@NgModule({
  declarations: [
    MyProfileComponent
  ],
  imports: [
    CommonModule,
    ProfileMangementRoutingModule,
    SharedPackageModule
  ]
})
export class ProfileMangementModule { }
