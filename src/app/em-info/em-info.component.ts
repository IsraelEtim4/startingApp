import { Component, OnInit } from '@angular/core';
import { RecordService } from '../record.service';

@Component({
  selector: 'app-em-info',
  templateUrl: './em-info.component.html',
  styleUrls: ['./em-info.component.css'],

  // You create or declare this provider for the RecordService import
  providers: [RecordService]
})
export class EmInfoComponent implements OnInit {

  // Services are implimented with the help of Dependecy Injection
  // These arrays are to save the array content from record.ts
  infoReceived1: string[]=[];
  infoReceived2: string[]=[];
  infoReceived3: string[]=[];

  // Methods created will retreive our data and paste in infoReceived array
  getInfoFromServiceClass1(){
    this.infoReceived1 = this.service.getinfo1()
  }
  getInfoFromServiceClass2(){
    this.infoReceived2 = this.service.getinfo2()
  }
  getInfoFromServiceClass3(){
    this.infoReceived3 = this.service.getinfo3()
  }
  

  // This constructor is with object of service. The Object will help retrieve data from the RecordService
  constructor(private service: RecordService) { }

  ngOnInit(): void {
  }

}
