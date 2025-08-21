import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  photo: String = 'https://png.pngtree.com/png-clipart/20200225/original/pngtree-task-cards-attached-to-board-using-pins-png-image_5305651.jpg';
  constructor() {}

  ngOnInit() {
    // Initialization logic can go here
  }

}
