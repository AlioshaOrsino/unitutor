import { Component, Input, OnInit } from '@angular/core';
import { FirebaseTSFirestore } from 'firebasets/firebasetsFirestore/firebaseTSFirestore';
import { FirebaseTSAuth } from 'firebasets/firebasetsAuth/firebaseTSAuth';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {

  @Input() show: boolean = false;
  state = ProfileCompState.LEARN;
  firestore: FirebaseTSFirestore;
  auth:FirebaseTSAuth;
  constructor() {
    this.firestore = new FirebaseTSFirestore;
    this.auth = new FirebaseTSAuth;
   }

  ngOnInit(): void {
  }

  continueAsTutorClick(
    nameInput : HTMLInputElement,
    surnameInput : HTMLInputElement,
    emailInput : HTMLInputElement,
    courseInput : HTMLInputElement,
    subjectInput : HTMLInputElement,
    priceInput : HTMLInputElement,
    descriptionInput : HTMLTextAreaElement
  ){
    let name = nameInput.value;
    let surname = surnameInput.value;
    let email = emailInput.value;
    let course = courseInput.value;
    let subject = subjectInput.value;
    let price = priceInput.value;
    let description = descriptionInput.value;
    this.firestore.create(
      {
        path: ["Users", this.auth.getAuth().currentUser!.uid],
        data: {
          publicName: name,
          publicSurname: surname,
          publicEmail: email,
          publicCourse: course,
          publicSubject: subject,
          publicPrice: price,
          description: description,
          tutor: "yes"
        },
        onComplete: (docId) => {
          alert("Profile Created");
          nameInput.value = "",
          surnameInput.value = "",
          emailInput.value = "",
          courseInput.value = "",
          subjectInput.value = "",
          priceInput.value = "",
          descriptionInput.value = ""
        },
        onFail: (err) => {
        }
      }
    )
  }

  continueAsStudentClick(
    nameInput : HTMLInputElement,
    surnameInput : HTMLInputElement,
    emailInput : HTMLInputElement,
    courseInput : HTMLInputElement,
    descriptionInput : HTMLTextAreaElement
  ){
    let name = nameInput.value;
    let surname = surnameInput.value;
    let email = emailInput.value;
    let course = courseInput.value;
    let description = descriptionInput.value;
    this.firestore.create(
      {
        path: ["Users", this.auth.getAuth().currentUser!.uid],
        data: {
          publicName: name,
          publicSurname: surname,
          publicEmail: email,
          publicCourse: course,
          publicSubject: "",
          publicPrice: "",
          description: description,
          tutor: "no"
        },
        onComplete: (docId) => {
          alert("Profile Created");
          nameInput.value = "",
          surnameInput.value = "",
          emailInput.value = "",
          courseInput.value = "",
          descriptionInput.value = ""
        },
        onFail: (err) => {
        }
      }
    )
  }

  onTutorClick(){
    this.state = ProfileCompState.TEACH
  }

  isTutor(){
    return this.state == ProfileCompState.TEACH  
  }

  isStudent(){
    return this.state == ProfileCompState.LEARN  
  }

}

export enum ProfileCompState{
  LEARN,
  TEACH
}
