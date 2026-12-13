import { Component, signal, WritableSignal } from '@angular/core';

@Component({
  selector: 'app-data-type',
  imports: [],
  templateUrl: './data-type.html',
  styleUrl: '../effect/effect.css',
})
export class DataTypes {
  data:WritableSignal<String| number|boolean> = signal("Kartikey");
  user:WritableSignal<String[]> = signal(['Kumar Kartikey','Harshit Mishra','Aman'])

  handleData(){
    // this.data.set("Kumar Kartikey");
    this.user.update((item)=>[...item,'Rohit']);
    console.log(this.user());
  }
}
