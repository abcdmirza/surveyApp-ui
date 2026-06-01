import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, Subject } from 'rxjs';
import { environment } from '../../environments/environment';
import { BaseService } from './base.service';
import { TokenService } from './token.service';
import * as Constants from 'src/app/utils/constants';

@Injectable({
    providedIn: 'root'
})
export class UserService extends BaseService {

    private userData: Subject<any> = new Subject<any>();

    updateUserData(data: any): void {
        const tokenKey = sessionStorage.getItem(Constants.TOKEN_KEY);
        if (tokenKey) {
            let loginResponse = JSON.parse(tokenKey);
            loginResponse.user = data;
            const updatedTokenKey = JSON.stringify(loginResponse);
            sessionStorage.setItem(Constants.TOKEN_KEY, updatedTokenKey);
        }
        this.userData.next(data);
    }
    getUserDataObservable(): Observable<any> {
        return this.userData.asObservable();
    }

    constructor(private _http: HttpClient, tokenService: TokenService) { super(tokenService); }

    getAgents() {
        return this._http
            .get<any>(`${environment.apiURL}v1/users/agent`, { headers: this.buildHeaders() })
            .pipe(
                map(data => {
                    return data;
                })
            );
    }

    newAgentRegistration(reqBody: any) {
        return this._http
            .post<any>(`${environment.apiURL}v1/users/agent`, reqBody, { headers: this.buildHeaders() })
            .pipe(
                map(data => {
                    return data;
                })
            );
    }

    getInitData() {
        return this._http
            .get<any>(`${environment.apiURL}v1/users/init`, { headers: this.buildHeaders() })
            .pipe(
                map(data => {
                    this.updateUserData(data);
                    return data;
                })
            );
    }

}
