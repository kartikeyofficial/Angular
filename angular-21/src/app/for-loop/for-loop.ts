import { Component, signal } from '@angular/core';

@Component({
  selector: 'for-loop',
  imports: [],
  templateUrl: './for-loop.html',
  styleUrls: ['./for-loop.css','../effect/effect.css']
})
export class ForLoop {
  users = signal(['Kartikey','Aman','Harshit'])
  fruits = signal([
    {id:1,name:'Grapes',colour:'Green',taste:'Sweet'},
    {id:2,name:'Apple',colour:'Red',taste:'Sweet'},
    {id:3,name:'Guauva',colour:'Green',taste:'Sweet'},
    {id:4,name:'Pineapple',colour:'Yellow',taste:'Sour'},
    {id:5,name:'Orange',colour:'Orange',taste:'Sour/Sweet'}
  ])
}
