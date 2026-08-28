import { Component } from '@angular/core';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { Router } from '@angular/router';
import { FirebaseTSAuth } from 'firebasets/firebasetsAuth/firebaseTSAuth';
import { FirebaseTSFirestore } from 'firebasets/firebasetsFirestore/firebaseTSFirestore'

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'UniTutor';
  auth = new FirebaseTSAuth();
  isLoggedIn = false;
  firestore = new FirebaseTSFirestore();
  userHasProfile = true;
  userDocument! : UserDocument;

  constructor(private loginSheet: MatBottomSheet, private router : Router){
    this.auth.listenToSignInStateChanges(
      user => {
        this.auth.checkSignInState(
          {
            whenSignedIn: user => {
              
              this.getUserProfile();
            },
            whenSignedOut: user => {
              alert("Logged Out");
            }
          },
          
        )
      }
    );
  }

  getUserProfile(){
    this.firestore.listenToDocument(
      {
        name: "Getting Document",
        path: ["Users", this.auth.getAuth().currentUser!.uid],
        onUpdate: (result) => {
          this.userDocument = <UserDocument>result.data();
          this.userHasProfile = result.exists;
          if(this.userHasProfile){
            this.router.navigate(["main"]);
          }
        }
      }
    );
  }

  loggedIn(){
    return this.auth.isSignedIn()
  }

  onLogoutClick(){
    this.auth.signOut()
  }
}


export interface UserDocument {
  publicName: string;
  publicSurname: string;
  publicEmail: string;
  publicCourse: string;
  publicSubject: string;
  publicPrice: string;
  description: string;
  tutor: string;
}

