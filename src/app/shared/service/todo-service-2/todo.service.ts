import { Injectable } from '@angular/core';
import { Observable, of, Subject } from 'rxjs';
import { SnackBarService } from '../snackBar/snack-bar.service';
import { Itodo } from '../../models/todo';

@Injectable({
  providedIn: 'root'
})
export class TodoService2 {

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
    private _snackBar : SnackBarService
  ) { }

  private _editSub$ : Subject<Itodo> = new Subject<Itodo>()
  _editObs$ : Observable<Itodo> = this._editSub$


  editTodo(todo : Itodo){
    this._editSub$.next(todo)
  }

  updateTodo(todo : Itodo){
    let getIndex = this.todos.findIndex(t => t.todoId == todo.todoId)
    this.todos[getIndex] = todo
    this._snackBar.openSnackBar(`TheTodo  With Id ${todo.todoId} is Updated Successfully.`)

    return of(todo)
  }

  fetchAllTodos(){
    return of(this.todos)
  }

  todoSubmit(todo : Itodo){
    this.todos.push(todo)
    this._snackBar.openSnackBar(`The New Todo With Id ${todo.todoId} is Created Successfully.`)
    return of(todo)
  }

  todoRemove(id : string){
    let getIndex = this.todos.findIndex(t => t.todoId == id)
    let removeTodo = this.todos.splice(getIndex,1)
    this._snackBar.openSnackBar(`The Todo With Id ${id} is Removed Successfully.`)

    return of(removeTodo[0])
  }

}
