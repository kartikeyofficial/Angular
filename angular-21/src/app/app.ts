import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Login } from './login/login';
import { Interpolation } from './interpolation/interpolation';
import { Binding } from './binding/binding';
import { PropertyBinding } from './property-binding/property-binding';
import { Signals } from './signals/signals';
import { Effect } from './effect/effect';
import { DataTypes } from './data-type/data-type';
import { CounterApp } from './counter-app/counter-app';
import { SetGet } from './set-get/set-get';
import { ControlFlow } from './control-flow/control-flow';
import { ForLoop } from './for-loop/for-loop';
import { Switch } from './switch/switch';
import { TwoWayDatabinding } from './two-way-databinding/two-way-databinding';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Interpolation,Login,Binding,PropertyBinding,Signals,Effect,DataTypes,CounterApp,SetGet,ControlFlow,ForLoop,Switch,TwoWayDatabinding],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
