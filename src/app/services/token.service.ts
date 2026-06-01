import { Injectable } from '@angular/core';
import * as Constants from 'src/app/utils/constants';

@Injectable({
  providedIn: 'root'
})
export class TokenService {

  private tokenKey: string = Constants.TOKEN_KEY;

  private token: Token;

  public authenticate(token: any): void {
    try {
      this.token = this.populateToken(token);
    } catch (e) {
      console.error(e);
      return;
    }
  }
  populateToken(claim: any): Token {
    if (this.token != null) {
      return this.token
    } else {
      let tokenObj: Token = {};
      tokenObj.isAuthenticated = true;
      tokenObj.authToken = claim.tokens.access.token;
      tokenObj.authExpiresIn = claim.tokens.access.expires;
      tokenObj.refreshToken = claim.tokens.refresh.token;
      tokenObj.refreshExpiresIn = claim.tokens.refresh.expires;
      tokenObj.nonce = this.createNonce();
      tokenObj.user = claim.user;
      return tokenObj;
    }

  }

  public retrieve(): Token {
    try {
      if (this.token != null) {
        return this.token;
      } else {
        const claim = JSON.parse(sessionStorage.getItem(this.tokenKey)!);
        return this.populateToken(claim);
      }
    } catch (e) {
      console.error(e);
      return new Token();
    }
  }

  public initializeForRefresh() {
    this.token.nonce = this.createNonce();
    //this.token.state = this.createRandomString();
  }


  private createRandomString(): string {
    let text = "";
    const possible = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    for (let i = 0; i < 32; i++) {
      text += possible.charAt(Math.floor(Math.random() * possible.length));
    }
    return text;
  }

  private createNonce(): string {
    return this.createRandomString() + Date.now().toString();
  }

  public clear(): void {
    try {
      this.token = new Token();
      sessionStorage.removeItem(this.tokenKey);
    } catch (e) {
      return;
    }
  }
}

export class Token {
  public authToken?: string;
  public authExpiresIn?: string;
  public refreshToken?: string;
  public refreshExpiresIn?: string;
  public isAuthenticated?: boolean = false;
  public user?: any;
  public nonce?: string;
}
