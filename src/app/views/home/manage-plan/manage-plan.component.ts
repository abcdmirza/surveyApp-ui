import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { PlanService } from 'src/app/services/plan.service';
import { UserService } from 'src/app/services/user.service';
import * as Constants from 'src/app/utils/constants';

@Component({
    selector: 'app-manage-plan',
    templateUrl: './manage-plan.component.html',
    styleUrls: ['./manage-plan.component.scss']
})
export class ManagePlanComponent implements OnInit {
    formGroup: FormGroup;
    visible: boolean;
    plans: any[];
    teamSize: number;
    minTeamSize: number;
    maxTeamSize: number;
    loginResponse: any;

    constructor(private userService: UserService, private messageService: MessageService, private planService: PlanService, private router: Router) {

    }

    ngOnInit() {
        this.formGroup = new FormGroup({
            selectedPlan: new FormControl()
        });
        const tokenKey = sessionStorage.getItem(Constants.TOKEN_KEY);
        if (tokenKey) {
            this.loginResponse = JSON.parse(tokenKey);
        }
        this.planService.getAllPlans().subscribe((res) => {
            this.plans = res;
            this.formGroup.get('selectedPlan')?.setValue(this.plans[0]);
            this.minTeamSize = this.plans[0]?.limits?.minUsers;
            this.maxTeamSize = this.plans[0]?.limits?.maxUsers;
            this.teamSize = this.minTeamSize;
        }, (err) => {
            this.messageService.add({ severity: 'error', summary: 'Error', detail: err.error.message, life: 3000 });
        });
    }

    planRadioChange(plan: any) {
        this.minTeamSize = plan.limits?.minUsers;
        this.maxTeamSize = plan.limits?.maxUsers;
        this.teamSize = this.minTeamSize;
    }

    declinePayment() {
        this.visible = false;
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Payment Declined!', life: 5000 });
    }
    approvePayment() {
        this.visible = false;
        let reqbody = {
            data: {
                planId: this.formGroup.get('selectedPlan')?.value?.id,
                teamSize: this.teamSize,
            }
        };
        this.planService.buyPlan(reqbody).subscribe((res) => {
            this.userService.updateUserData(res);
            this.router.navigateByUrl('/home/success');
        }, (err) => {
            this.messageService.add({ severity: 'error', summary: 'Error', detail: err.error.message, life: 5000 });
        });
    }

}
