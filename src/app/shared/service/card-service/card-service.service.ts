import { Injectable } from '@angular/core';
import { of } from 'rxjs/internal/observable/of';
import { SnackBarService } from '../snackBar/snack-bar.service';
import { Observable, Subject } from 'rxjs';
import { Icard } from '../../models/card';

@Injectable({
  providedIn: 'root'
})
export class CardServiceService {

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


  constructor(
    private _snackBar : SnackBarService
  ) { }

  private editCardSub$ : Subject<Icard> = new Subject<Icard>()
  editStdObs$ : Observable<Icard> = this.editCardSub$


  onStdEdit(card : Icard){
    this.editCardSub$.next(card)
  }

  onUpdate(card : Icard){
    let getIndex = this.cardData.findIndex(c => c.id == card.id)
    this.cardData[getIndex] = card
     this._snackBar.openSnackBar(`The Card With id ${card.id} is Updated successfully.`)
     
     return of(card)
  }

  fetchAllCaard(){
    return of(this.cardData)
  }

  onCardAdd(card : Icard){
    this.cardData.push(card)
     this._snackBar.openSnackBar(`The New Card With id ${card.id} is Created successfully.`)

    return of(card)
  }

  onRemove(id : number){
    let getIndex = this.cardData.findIndex(c => c.id == id)
    this.cardData.splice(getIndex,1)
    this._snackBar.openSnackBar(`The New Card With id ${id} is Removed successfully.`)
    
    return of(this.cardData[0])
  }

  
}


