import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { environment } from '../../../src/environments/environment';
import { BaseService } from './base.service';
import { CryptoSessionStorageService } from './crypto-session-storage.service';
import { TokenService } from './token.service';
import * as Constants from '../../../src/app/utils/constants';
import { UserService } from './user.service';
import { userInfo } from 'os';

@Injectable({
    providedIn: 'root'
})
export class AuthService extends BaseService {

    constructor(private _http: HttpClient, tokenService: TokenService, private cryptoStorage: CryptoSessionStorageService, private userService: UserService) { super(tokenService); }

    newUserRegistration(reqBody: any) {
        return this._http
            .post<any>(`${environment.apiURL}v1/auth/register`, reqBody)
            .pipe(
                map(data => {
                    return data;
                })
            );
    }

    loginByIdentifier(email: string, password: string) {
        return this._http
            .post<any>(`${environment.apiURL}v1/auth/login`, { email, password })
            .pipe(
                map(data => {
                    sessionStorage.setItem(Constants.TOKEN_KEY, JSON.stringify(data));
                    this.userService.updateUserData(data.user);
                    // this.cryptoStorage.setItem(Constants.LOGIN_RESPONSE, data);
                    this.tokenService.authenticate(data);
                    return data;
                })
            );
    }

    getOtpForRegistration(mobile: string) {
        return this._http
            .post<any>(`${environment.apiURL}v1/auth/register/otp`, { mobile })
            .pipe(
                map(data => {
                    return data;
                })
            );
    }

    getOtpForAgentRegistration(mobile: string) {
        return this._http
            .post<any>(`${environment.apiURL}v1/auth/register/agent/otp`, { mobile }, { headers: this.buildHeaders() })
            .pipe(
                map(data => {
                    return data;
                })
            );
    }

    verifyEmailByToken(token: string) {
        return this._http
            .get<any>(`${environment.apiURL}v1/auth/verify-email?token=${token}`)
            .pipe(
                map(data => {
                    return data;
                })
            );
    }

}
