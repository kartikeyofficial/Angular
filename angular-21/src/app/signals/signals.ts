import { Component, effect, signal } from '@angular/core';

@Component({
  selector: 'app-signals',
  imports: [],
  templateUrl: './signals.html',
  styleUrl: './signals.css',
})
export class Signals {
  data = 10;
  count = signal(10);

  constructor(){
    effect(()=>{
      console.log('This is data:',this.count())
      if(this.count()==10){
        this.count.set(0);
      }
    })
  }

  updateData(){
    this.data++;
  }
  updateCount(){
    this.count.set(this.count()+1);
  }
}
