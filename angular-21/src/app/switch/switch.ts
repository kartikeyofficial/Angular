import { Component, signal } from '@angular/core';

@Component({
  selector: 'switch',
  imports: [],
  templateUrl: './switch.html',
  styleUrls: ['./switch.css','../effect/effect.css']
})
export class Switch {
  status = signal('loading');
}
