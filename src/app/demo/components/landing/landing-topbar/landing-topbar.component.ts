import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LayoutService } from 'src/app/layout/service/app.layout.service';

@Component({
    selector: 'app-landing-topbar',
    templateUrl: './landing-topbar.component.html',
    styleUrls: ['./landing-topbar.component.scss']
})
export class LandingTopbarComponent {

    constructor(public layoutService: LayoutService, public router: Router) { }
}
