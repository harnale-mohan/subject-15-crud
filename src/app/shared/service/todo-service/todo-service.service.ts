import { Injectable } from '@angular/core';
import { Observable, of, Subject } from 'rxjs';
import { SnackBarService } from '../snackBar/snack-bar.service';
import { Itodo } from '../../models/todo';

@Injectable({
  providedIn: 'root'
})
export class TodoServiceService {

  todos : Array<Itodo> = [
    {
      todoItem : 'angular',
      todoId : '101'
    },
    {
      todoItem : 'SASS',
      todoId : '102'
    },
    {
      todoItem : 'TS',
      todoId : '103'
    },

  ]

  constructor(
    private _snackbarService : SnackBarService

  ) { }

  private _todoEditSub$ : Subject<Itodo> = new Subject<Itodo>()
  public _todoEditObs$ : Observable<Itodo> = this._todoEditSub$.asObservable()


  editTodo(todo : Itodo){
    this._todoEditSub$.next(todo)
  }


  fetchTodos() : Observable<Itodo[]> {
    return of(this.todos)
  }

  createTodo(todo : Itodo){
    return of(todo)
  }

  removeTodo(id : string){
    let getIndex = this.todos.findIndex(t => t.todoId == id)
    this.todos.splice(getIndex,1)
    this._snackbarService.openSnackBar(`The Todo Item With id ${id} is Removed Successfully.`)
    return of(this.todos[0])
  }

  

  updateTodo(todo : Itodo) : Observable<Itodo> {
    let getIndex = this.todos.findIndex(t => t.todoId == todo.todoId)
    this.todos[getIndex] = todo
    this._snackbarService.openSnackBar(`The Todo With id ${todo.todoId} is Updated Successfully.`)

    return of(todo)

  }


}
