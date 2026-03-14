import { Injectable } from '@angular/core';
import { Observable, of, Subject } from 'rxjs';
import { Icard } from '../../models/card';

@Injectable({
  providedIn: 'root'
})
export class CardService2 {

  cardData  : Icard[] = [
  {
    id: 1,
    title: 'Angular Basics',
    content: 'Introduction to components, modules, and templates'
  },
  {
    id: 2,
    title: 'TypeScript',
    content: 'Strongly typed superset of JavaScript'
  },
  {
    id: 3,
    title: 'RxJS',
    content: 'Library for reactive programming using Observables'
  },
  {
    id: 4,
    title: 'Forms',
    content: 'Template-driven and Reactive forms in Angular'
  }
];
  constructor() { }

  private _editCardSub$ : Subject<Icard> = new Subject<Icard>()
  editCardObs$ : Observable<Icard> = this._editCardSub$

  fetchAllCards(){
    return of(this.cardData)
  }

  addCard(card : Icard){
    return of(card)
  }

  removeCard(id : number){
    let getIndex = this.cardData.findIndex(c => c.id == id)
    let removeCard = this.cardData.splice(getIndex,1)
    return of(removeCard)
  }

  onStdEdit(card : Icard){
    this._editCardSub$.next(card)
  }

  onUpdate(card : Icard){
    let getIndex = this.cardData.findIndex(c => c.id == card.id)
    this.cardData[getIndex] = card

    return of(card)
  }
}
