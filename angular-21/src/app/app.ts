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

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Interpolation,Login,Binding,PropertyBinding,Signals,Effect,DataTypes,CounterApp,SetGet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
