import { Component, Input, OnInit } from '@angular/core';
import { TutorData } from 'src/app/pages/main/main.component';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.css']
})
export class CardComponent implements OnInit {

  @Input() tutorData!: TutorData;

  constructor() { }

  ngOnInit(): void {
  }

}
