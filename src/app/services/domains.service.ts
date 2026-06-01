import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { environment } from '../../environments/environment';
import { BaseService } from './base.service';
import { TokenService } from './token.service';

@Injectable({
    providedIn: 'root'
})
export class DomainsService extends BaseService {

    constructor(private _http: HttpClient, tokenService: TokenService) { super(tokenService); }

    getAllDomains() {
        return this._http
            .get<any>(`${environment.apiURL}v1/domains`, { headers: this.buildHeaders() })
            .pipe(
                map(data => {
                    return data;
                })
            );
    }

    createNewTenantDomain(name: string) {
        return this._http
            .post<any>(`${environment.apiURL}v1/domains`, { name }, { headers: this.buildHeaders() })
            .pipe(
                map(data => {
                    return data;
                })
            );
    }

}
