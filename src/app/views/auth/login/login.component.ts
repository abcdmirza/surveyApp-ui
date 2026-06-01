import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { LayoutService } from 'src/app/layout/service/app.layout.service';
import { AuthService } from 'src/app/services/auth.service';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styles: [`
        :host ::ng-deep .pi-eye,
        :host ::ng-deep .pi-eye-slash {
            transform:scale(1.6);
            margin-right: 1rem;
            color: var(--primary-color) !important;
        }
    `]
})
export class LoginComponent {
    valCheck: string[] = ['remember'];
    loginForm: FormGroup;
    loginByOTPAndSession() {
        throw new Error('Method not implemented.');
    }

    mobile: any;
    otp: any;
    username: any;
    iseditMobileNo: any;
    sessionId: any;
    timerDisplay: any;

    constructor(private fb: FormBuilder, private authService: AuthService, protected router: Router, public layoutService: LayoutService, private messageService: MessageService) {
        this.loginForm = this.fb.group({
            username: ['', Validators.required],
            password: ['', Validators.required]
        });
    }

    onSubmit() {
        if (this.loginForm.valid) {
            const username = this.loginForm.get('username')?.value;
            const password = this.loginForm.get('password')?.value;
            this.authService.loginByIdentifier(username, password).subscribe((res) => {
                this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Logging you IN Securely!' });
                setTimeout(()=>{
                    this.router.navigateByUrl('/home');
                },1500);
            }, (err) => {
                this.messageService.add({ severity: 'error', summary: 'Error', detail: err.error.message ? err.error.message : err.error });
            });
        } else {
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Both Username and Passowrd are mandatory' });
        }
    }

}
