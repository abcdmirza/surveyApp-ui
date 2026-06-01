import { Component, OnInit } from '@angular/core';
import * as Constants from 'src/app/utils/constants';

@Component({
    selector: 'app-my-profile',
    templateUrl: './my-profile.component.html',
    styleUrls: ['./my-profile.component.scss']
})
export class MyProfileComponent implements OnInit {
    fullName: string;
    email: string;
    planName: string;
    expiryDate: string;
    planDescription: string;

    ngOnInit(): void {
        const tokenKey = sessionStorage.getItem(Constants.TOKEN_KEY);
        if (tokenKey) {
            const loginResponse = JSON.parse(tokenKey);
            this.fullName = loginResponse.user.name;
            this.email = loginResponse.user.email;
            this.planName = loginResponse.user.plan.name;
            this.expiryDate = loginResponse.user.planExpiry;
            this.planDescription = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed lobortis, sem vitae scelerisque porta, tortor ex auctor mi, vitae vestibulum erat tortor id turpis.';
        }
    }

}
