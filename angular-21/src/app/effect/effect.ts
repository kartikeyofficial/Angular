import { Component, effect, signal } from '@angular/core';

@Component({
  selector: 'app-effect',
  imports: [],
  templateUrl: './effect.html',
  styleUrl: './effect.css',
})
export class Effect {
  speed = signal(0);
  color="black"

  constructor(){
    effect(()=>{
      if(this.speed()>0 && this.speed()<80){
        this.color='green'
      }
      if(this.speed()>80 && this.speed()<120){
        this.color = 'yellow';
      }
      if(this.speed()>120){
        this.color = 'red';
      }
      console.log("Speed: ",this.speed())
    })
  }

  increaseSpeed(){
    this.speed.set(this.speed()+10);
  }
}
