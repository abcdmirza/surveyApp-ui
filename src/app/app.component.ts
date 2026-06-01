import { Component, OnInit } from '@angular/core';
import { MessageService, PrimeNGConfig } from 'primeng/api';
import { UserService } from './services/user.service';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {

    userData: Observable<any>;
    constructor(private router: Router, private primengConfig: PrimeNGConfig, private userService: UserService) {
        const windowLocation = window.location.protocol + '//' + window.location.host;
        const { hostname } = new URL(windowLocation);
        const [subdomain] = hostname.split('.');
        console.log(subdomain);
    }

    ngOnInit() {
        this.primengConfig.ripple = true;
        this.userData = this.userService.getUserDataObservable();
        this.userData.subscribe((data) => {
            console.log('data', data);
            console.log('userId',data.id)
            sessionStorage.setItem('userId',data.id)
        });
    }


}
