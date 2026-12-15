import { Component, signal } from '@angular/core';

@Component({
  selector: 'two-way-databinding',
  imports: [],
  templateUrl: './two-way-databinding.html',
  styleUrls: ['./two-way-databinding.css','../effect/effect.css']
})
export class TwoWayDatabinding {
  name = signal('Kumar Kartikey')
}
