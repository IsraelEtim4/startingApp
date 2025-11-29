import { Component, OnInit } from '@angular/core';

@Component({
  // selector: 'app-textcomponent',
  // Selcetor name can be changed to whatever name you wish
  selector: 'component',
  templateUrl: './textcomponent.component.html',
  styleUrls: ['./textcomponent.component.css']
})
export class TextcomponentComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
