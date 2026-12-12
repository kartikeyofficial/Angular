import { Component, signal, WritableSignal } from '@angular/core';

@Component({
  selector: 'set-get',
  imports: [],
  templateUrl: './set-get.html',
  styleUrl: './set-get.css',
})
export class SetGet {
  name:WritableSignal<String> = signal('');

  resetValue(){
    this.name.set('Kumar Kartikey')
  }
  setValue(val:String){
    this.name.set(val);
  }

}
