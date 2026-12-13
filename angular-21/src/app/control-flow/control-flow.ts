import { Component, signal, WritableSignal } from '@angular/core';

@Component({
  selector: 'control-flow',
  imports: [],
  templateUrl: './control-flow.html',
  styleUrls: ['./control-flow.css','../effect/effect.css']
})
export class ControlFlow {
  isLogin:WritableSignal<boolean>= signal(true);
  show = signal(true);

  handleLogin(status:boolean){
    this.isLogin.set(status);
  }

}
