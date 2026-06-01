import { Component, ElementRef, ViewChild } from '@angular/core';
import { MenuItem, MessageService } from 'primeng/api';
import { LayoutService } from "./service/app.layout.service";
import { Router } from '@angular/router';
import { UserService } from '../services/user.service';

@Component({
    selector: 'app-topbar',
    templateUrl: './app.topbar.component.html'
})
export class AppTopBarComponent {

    items!: MenuItem[];

    @ViewChild('menubutton') menuButton!: ElementRef;

    @ViewChild('topbarmenubutton') topbarMenuButton!: ElementRef;

    @ViewChild('topbarmenu') menu!: ElementRef;

    constructor(private userService: UserService, public layoutService: LayoutService, private router: Router, private messageService: MessageService) { }

    logout(){
        sessionStorage.clear();
        this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Logging you OUT Securely!' });
        setTimeout(()=>{
            this.router.navigateByUrl('/landing');
            this.userService.updateUserData(undefined);
        }, 1500);
    }
}
