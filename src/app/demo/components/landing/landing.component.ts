import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { LayoutService } from 'src/app/layout/service/app.layout.service';
import { AuthService } from 'src/app/services/auth.service';

@Component({
    selector: 'app-landing',
    templateUrl: './landing.component.html'
})
export class LandingComponent implements OnInit {

    premiumPlanDialogVisible: boolean = false;

    constructor(public layoutService: LayoutService, public router: Router, private route: ActivatedRoute, private authService: AuthService, private messageService: MessageService) { }

    ngOnInit(): void {
        this.router.events.subscribe((event) => {
            this.verifyEmailByToken();
            // if (event instanceof NavigationEnd) {
            //     const previousRoute = event.url;
            //     console.log('previousRoute', previousRoute)
            //     if (previousRoute.startsWith('/verify-email')) {

            //     }
            // }
        });
    }

    verifyEmailByToken() {
        this.route.queryParams
            .subscribe(params => {
                if (params?.['token']) {
                    this.authService.verifyEmailByToken(params?.['token']).subscribe((res) => {
                        this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Email Verification Done!', life: 3000 });
                    }, (err) => {
                        this.messageService.add({ severity: 'error', summary: 'Error', detail: err.error.message ? err.error.message : err.error, life: 3000 });
                    });
                }
            }
            );
    }

}
