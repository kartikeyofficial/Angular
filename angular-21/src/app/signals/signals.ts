import { Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-signals',
  imports: [],
  templateUrl: './signals.html',
  styleUrl: './signals.css',
})
export class Signals {
  data = 10;
  count = signal(10);

  // constructor(){
  //   effect(()=>{
  //     console.log('This is data:',this.count())
      
  //     if(this.count()==10){
  //       this.count.set(0);
  //     }
  //   })
  // }

  updateData(){
    this.data++;
  }
  updateCount(){
    this.count.set(this.count()+1);
  }
  height = signal(100);
  width = signal(20);
  area = computed(()=> this.height()*this.width());

  constructor(){
    effect(()=>{
      console.log('Area is: ',this.area)
    })
  }

  handleHeight(){
    this.height.set(this.height()+10);
  }
}
