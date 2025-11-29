import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RecordService {
// To create array for employees

  info1: string[] = ["Adam Taylor", "E234", "at@abc.net"]
  info2: string[] = ["Shawn Micheal", "E236", "sm@abc.net"]
  info3: string[] = ["Mark Fisher", "E764", "mf@abc.net"]

  getinfo1(): string[]{
    return this.info1
  }
  getinfo2(): string[]{
    return this.info2
  }
  getinfo3(): string[]{
    return this.info3
  }

  constructor() { }
}
