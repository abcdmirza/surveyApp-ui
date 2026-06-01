import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { AuthService } from 'src/app/services/auth.service';
import { UserService } from 'src/app/services/user.service';
import * as Constants from 'src/app/utils/constants';
import { environment } from 'src/environments/environment';

@Component({
    selector: 'app-list-agents',
    templateUrl: './list-agents.component.html',
    styleUrls: ['./list-agents.component.scss']
})
export class ListAgentsComponent implements OnInit {
    userList: any;
    selectedUsers: any[] = [];
    loginResponse: any;
    agentModalVisible: boolean;
    agentRegistrationForm: FormGroup;
    isFormValidated: boolean = false;
    mobileApkURl: string = environment.mobileApkUrl;

    constructor(private authService: AuthService, private fb: FormBuilder, private router: Router, private userService: UserService, private messageService: MessageService) {

    }

    ngOnInit(): void {
        const tokenKey = sessionStorage.getItem(Constants.TOKEN_KEY);
        if (tokenKey) {
            this.loginResponse = JSON.parse(tokenKey);
        }
        this.agentRegistrationForm = this.fb.group({
            name: ['', Validators.required],
            mobile: ['', [Validators.required, Validators.pattern(/^[2-9]\d{9}$/)]],
            otp: ['', ''],
            session: ['', ''],
        });
        this.getAgents();
    }

    getAgents() {
        this.userService.getAgents().subscribe((res) => {
            this.userList = res.results;
        }, (err) => {
            this.messageService.add({ severity: 'error', summary: 'Error', detail: err.error.message, life: 5000 });
        });
    }

    onClickNewAgentAdd() {
        if (this.loginResponse.user?.role === 'admin') {
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Agents Cannot be created in Demo Account', life: 5000 });
        } else {
            this.agentModalVisible = true;
        }
    }


    onSubmit() {
        if (this.agentRegistrationForm.valid) {
            const name = this.agentRegistrationForm.get('name')?.value;
            const mobile = this.agentRegistrationForm.get('mobile')?.value;
            if (!mobile.match(/^[2-9]\d{9}$/)) {
                this.messageService.add({ severity: 'error', summary: 'Error', detail: 'password must contain only numbers!', life: 5000 });
                return;
            }
            this.authService.getOtpForAgentRegistration(mobile).subscribe((res) => {
                this.agentRegistrationForm.get('mobile')?.disable();
                this.isFormValidated = true;
                this.agentRegistrationForm.get('session')?.setValue(res.Details);
                this.messageService.add({ severity: 'info', summary: 'Info', detail: 'OTP Sent to your mobile number!', life: 5000 });
            }, (err) => {
                this.messageService.add({ severity: 'error', summary: 'Error', detail: err.error.message ? err.error.message : err.error, life: 5000 });
            });
        } else {
            Object.keys(this.agentRegistrationForm.controls).forEach(controlName => {
                const control = this.agentRegistrationForm.controls[controlName];
                if (control.invalid) {
                    // Check if control has errors
                    if (control.errors) {
                        // Check for specific validation errors and display corresponding error messages
                        if (control.errors['required']) {
                            this.messageService.add({ severity: 'error', summary: 'Error', detail: `${controlName} is required.`, life: 5000 });
                        }

                        if (control.errors['minlength']) {
                            this.messageService.add({ severity: 'error', summary: 'Error', detail: `${controlName} should have a minimum length of ${control.errors['minlength'].requiredLength}.`, life: 5000 });
                        }

                        if (control.errors['pattern']) {
                            this.messageService.add({ severity: 'error', summary: 'Error', detail: `Invalid mobile number format.`, life: 5000 });
                        }
                        // Add additional conditions and error messages as needed for other validations
                    }
                }
            });
        }
    }

    submitAgentRegistartionForm() {
        const name = this.agentRegistrationForm.get('name')?.value;
        const mobile = this.agentRegistrationForm.get('mobile')?.value;
        const otp = this.agentRegistrationForm.get('otp')?.value;
        const session = this.agentRegistrationForm.get('session')?.value;
        this.userService.newAgentRegistration({ name, mobile, otp, session }).subscribe((res) => {
            this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Agent Registration Succesful!' });
            this.agentModalVisible = false;
            this.userService.getInitData().subscribe((res) => {
                this.ngOnInit();
            }, (err) => {
                this.messageService.add({ severity: 'error', summary: 'Error', detail: err.error.message ? err.error.message : err.error, life: 5000 });
            });
        }, (err) => {
            this.messageService.add({ severity: 'error', summary: 'Error', detail: err.error.message ? err.error.message : err.error, life: 5000 });
        });
    }
}
