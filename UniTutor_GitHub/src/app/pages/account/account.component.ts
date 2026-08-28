import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FirebaseTSAuth } from 'firebasets/firebasetsAuth/firebaseTSAuth';
import { UserDocument } from 'src/app/app.component';

@Component({
  selector: 'app-account',
  templateUrl: './account.component.html',
  styleUrls: ['./account.component.css']
})
export class AccountComponent implements OnInit {
  @Input() userData!: UserDocument
  auth = new FirebaseTSAuth;

  constructor(private router : Router) { }

  ngOnInit(): void {
  }

  loggedIn(){
    return this.auth.isSignedIn()
  }

  onLogoutClick(){
    this.auth.signOut()
    this.router.navigate(["home"]);
  }

  onProfileClick()
  {
    this.router.navigate(["account"]);
  }

  onSearchClick()
  {
    this.router.navigate(["main"]);
  }


}
