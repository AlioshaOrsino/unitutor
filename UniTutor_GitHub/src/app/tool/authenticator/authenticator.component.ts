import { Component, OnInit } from '@angular/core';
import { FirebaseTSAuth } from 'firebasets/firebasetsAuth/firebaseTSAuth';
import { MatBottomSheetRef } from '@angular/material/bottom-sheet';

@Component({
  selector: 'app-authenticator',
  templateUrl: './authenticator.component.html',
  styleUrls: ['./authenticator.component.css']
})
export class AuthenticatorComponent implements OnInit {

  state = AuthenticatorCompState.LOGIN;
  firebasetsAuth: FirebaseTSAuth;
  constructor(private bottomSheetRef : MatBottomSheetRef) { 
    this.firebasetsAuth = new FirebaseTSAuth();
  }

  ngOnInit(): void {
  }

  onResetClick(
    resetEmail: HTMLInputElement,
  ){
    let email = resetEmail.value;
    if(this.isNotEmpty(email) )
    this.firebasetsAuth.sendPasswordResetEmail(
      {
      email: email,
      onComplete: (err) => {
        this.bottomSheetRef.dismiss();
      }

    }
    );
  }



  onLogin(
    loginEmail: HTMLInputElement,
    loginPassword: HTMLInputElement
  ){
    let email = loginEmail.value;
    let password = loginPassword.value;
    if(
      this.isNotEmpty(email)&&
      this.isNotEmpty(password)
    )
    this.firebasetsAuth.signInWith({
      email: email,
      password: password,
      onComplete: (uc) => {
        this.bottomSheetRef.dismiss();
      },
      onFail: (err) => {
        alert(err);
        
      }

    }
    );
  }


  onRegisterClick(
    registerEmail: HTMLInputElement,
    registerPassword: HTMLInputElement,
    registerConfirmPassword : HTMLInputElement
  ){
    let email = registerEmail.value;
    let password = registerPassword.value;
    let confirmPassword = registerConfirmPassword.value;
    if(
      this.isNotEmpty(email)&&
      this.isNotEmpty(password)&&
      this.isNotEmpty(confirmPassword)&&
      this.isAMatch(password, confirmPassword)
    )
    this.firebasetsAuth.createAccountWith({
      email: email,
      password: password,
      onComplete: (uc) => {
        this.bottomSheetRef.dismiss();
      },
      onFail: (err) => {
        alert("Failed to create the account.");
        
      }

    }
    );
  }

  isNotEmpty(text: String){
    return text != null && text.length > 0;
  }

  isAMatch(text: String, comparedWith: string){
    return text == comparedWith ;
  }
  
  onForgotPasswordClick(){
    this.state = AuthenticatorCompState.FORGOT_PASSWORD
  }
  onCreateAccountClick(){
    this.state = AuthenticatorCompState.REGISTER
  }
  onLoginClick(){
    this.state = AuthenticatorCompState.LOGIN
  }

  isLoginState(){
    return this.state == AuthenticatorCompState.LOGIN
  }
  isForgotPasswordState(){
    return this.state == AuthenticatorCompState.FORGOT_PASSWORD
  }

  isSignupState(){
    return this.state == AuthenticatorCompState.REGISTER  
  }

  getStateText(){
    switch(this.state){
      case AuthenticatorCompState.LOGIN:
        return "Login";
      case AuthenticatorCompState.FORGOT_PASSWORD:
        return "Forgot password";
      case AuthenticatorCompState.REGISTER:
        return "Create an account";


    }
  }

}

export enum AuthenticatorCompState{
  LOGIN,
  REGISTER,
  FORGOT_PASSWORD,
}