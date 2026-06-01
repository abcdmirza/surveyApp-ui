import { Component, OnInit } from '@angular/core';

@Component({
    selector: 'app-payment-success',
    templateUrl: './payment-success.component.html',
    styleUrls: ['./payment-success.component.scss']
})
export class PaymentSuccessComponent {

    items = [
        {
            label: 'Plan Selected',
        },
        {
            label: 'Payment Success',
        },
        {
            label: 'Register Agents'
        }
    ];
}
