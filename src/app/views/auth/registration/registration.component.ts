import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { LayoutService } from 'src/app/layout/service/app.layout.service';
import { AuthService } from 'src/app/services/auth.service';

@Component({
    selector: 'app-registration',
    templateUrl: './registration.component.html',
    styleUrls: ['./registration.component.scss']
})
export class RegistrationComponent {
    valCheck: string[] = ['remember'];
    password!: string;
    confirmPassword!: string;
    registrationForm: FormGroup;
    errorMessage: any;
    isFormValidated: boolean = false;
    mobile: any;
    otp: any;
    username: any;
    iseditMobileNo: any;
    sessionId: any;
    timerDisplay: any;

    constructor(private fb: FormBuilder, private authService: AuthService, protected router: Router, public layoutService: LayoutService, private messageService: MessageService) {
        this.registrationForm = this.fb.group({
            name: ['', Validators.required],
            mobile: ['', [Validators.required, Validators.pattern(/^[2-9]\d{9}$/)]],
            email: ['', Validators.required],
            password: ['', Validators.required],
            confirmPassword: ['', Validators.required],
            otp: ['', ''],
            session: ['', ''],
            acceptedTermsAndConditions: ['', '']
        });
    }

    onSubmit() {
        if (this.registrationForm.valid) {
            const name = this.registrationForm.get('name')?.value;
            const mobile = this.registrationForm.get('mobile')?.value;
            const email = this.registrationForm.get('email')?.value;
            const password = this.registrationForm.get('password')?.value;
            const confirmPassword = this.registrationForm.get('confirmPassword')?.value;
            if (!mobile.match(/^[2-9]\d{9}$/)) {
                this.messageService.add({ severity: 'error', summary: 'Error', detail: 'password must contain only numbers!', life: 5000 });
                return;
            }
            if (password !== confirmPassword) {
                this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Password and Confirm Password does not match!', life: 5000 });
                return;
            }
            this.authService.getOtpForRegistration(mobile).subscribe((res) => {
                this.registrationForm.get('mobile')?.disable();
                this.isFormValidated = true;
                this.registrationForm.get('session')?.setValue(res.Details);
                this.messageService.add({ severity: 'info', summary: 'Info', detail: 'OTP Sent to your mobile number!', life: 5000 });
            }, (err) => {
                this.messageService.add({ severity: 'error', summary: 'Error', detail: err.error.message ? err.error.message : err.error, life: 5000 });
            });
        } else {
            Object.keys(this.registrationForm.controls).forEach(controlName => {
                const control = this.registrationForm.controls[controlName];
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

    submitRegistartionForm() {
        const name = this.registrationForm.get('name')?.value;
        const mobile = this.registrationForm.get('mobile')?.value;
        const otp = this.registrationForm.get('otp')?.value;
        const session = this.registrationForm.get('session')?.value;
        const email = this.registrationForm.get('email')?.value;
        const password = this.registrationForm.get('password')?.value;
        this.authService.newUserRegistration({name, mobile, email, password, otp, session}).subscribe((res) => {
            this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Registration Succesful, Please verify you email!' });
            setTimeout(() => {
                this.router.navigateByUrl('/auth/login');
            }, 2000);
        }, (err) => {
            this.messageService.add({ severity: 'error', summary: 'Error', detail: err.error.message ? err.error.message : err.error, life: 5000 });
        });
    }
}
