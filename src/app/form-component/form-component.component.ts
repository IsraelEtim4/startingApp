import { Component } from '@angular/core';

@Component({
  selector: 'app-form-component',
  templateUrl: './form-component.component.html',
  styleUrls: ['./form-component.component.css']
})
export class FormComponentComponent {

  // This code did not work. This is the original code used in the tutorial
  
  // submit(login){
  //   console.log("Form submitted", login);
  // }

  submit(){
    console.log("Form submitted");
  }

}
