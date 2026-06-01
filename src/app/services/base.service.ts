import { HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TokenService } from './token.service';

@Injectable()
export abstract class BaseService {
  protected tokenService: TokenService;

  constructor(tokenService: TokenService) {
    this.tokenService = tokenService;
  }

  // TODO: Add error handler and logging system into project
  handleError(error: any) {
    let errorMessage = '';
    if (error.error instanceof ErrorEvent) {
      // client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // server-side error
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    console.error(errorMessage);
    //return throwError(errorMessage);
    return errorMessage;
  }

  protected buildHeaders(): any {
    const token = this.tokenService.retrieve();
    let headers;
    if (token.isAuthenticated) {
      headers = new HttpHeaders().set('Accept', 'application/json').set('Authorization', `Bearer ${token.authToken}`).set('Accept', 'application/json');
    }
    // headers = new HttpHeaders().set('Accept', 'application/json').set('Authorization', `Bearer ${`eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI2NDUzZjc3NTQzMTk1NjRlNWI4MmM1MTAiLCJpYXQiOjE2ODM2MjE0MjMsImV4cCI6MTY4MzgzNzQyMywidHlwZSI6ImFjY2VzcyJ9.m76horH3QvZaaO3XULtoWR-R9twLFMZrYxn62bFLtRI`}`).set('Accept', 'application/json');
    return headers;
  }
}
