import { Component, signal } from '@angular/core';

@Component({
  selector: 'switch',
  imports: [],
  templateUrl: './switch.html',
  styleUrls: ['./switch.css','../effect/effect.css']
})
export class Switch {
  status = signal('loading');
  handleSwitch(event:Event){
    const target = event.target as HTMLSelectElement
    this.status.set(target.value)
  }
}
