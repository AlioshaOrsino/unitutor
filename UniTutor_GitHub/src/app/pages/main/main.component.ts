import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FirebaseTSAuth } from 'firebasets/firebasetsAuth/firebaseTSAuth';
import { FirebaseTSFirestore, Limit, OrderBy, Where } from 'firebasets/firebasetsFirestore/firebaseTSFirestore';

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.css']
})
export class MainComponent implements OnInit {

  auth = new FirebaseTSAuth;
  firestore = new FirebaseTSFirestore;
  tutors: TutorData [] = [];

  constructor(private router : Router) { }

  ngOnInit(): void {
    this.getInformation()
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

  getInformation(){
    this.firestore.getCollection(
      {
        path: ["Users"],
        where: [
          new Where("tutor","==","yes"),
          new Limit(9)
        ],
        onComplete: (result) => {
          result.docs.forEach(
            doc => {
              let tutor = <TutorData>doc.data();
              this.tutors.push(tutor);
            }
          )

        },
        onFail: err => {

        }
      }
    )
  }



}

export interface TutorData {
  publicName: string;
  publicSurname: string;
  publicEmail: string;
  publicCourse: string;
  publicSubject: string;
  publicPrice: string;
  
  
}