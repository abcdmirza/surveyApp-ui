import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseService } from './base.service';
import { TokenService } from './token.service';
import { environment } from '../../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class OrganizationService extends BaseService{

    constructor(private http: HttpClient, tokenService: TokenService) {
        super(tokenService);
      }
  getOrganizationsList(): Observable<any> {
    return this.http.get<any>(`${environment.apiURL}v1/organisations/list`,{ headers: this.buildHeaders() })
  }

  createOrganization(reqBody:any): Observable<any> {
    return this.http.post<any>(`${environment.apiURL}v1/organisations/`, reqBody, { headers: this.buildHeaders() })
  }

  getAllOrganizations():Observable<any>{
    return this.http.get<any>(`${environment.apiURL}v1/organisations/`,{ headers: this.buildHeaders() })
  }
}
