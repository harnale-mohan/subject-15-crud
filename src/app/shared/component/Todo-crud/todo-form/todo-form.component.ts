import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from 'src/app/shared/models/todo';
import { TodoService2 } from 'src/app/shared/service/todo-service-2/todo.service';
import { UuidService } from 'src/app/shared/service/uuid/uuid.service';

@Component({
  selector: 'app-todo-form-2',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent2 implements OnInit {
  @ViewChild('todoForm') todoForm !: NgForm
  isInEditMode : boolean = false
  editId !: string

  constructor(
    private _todoService : TodoService2,
    private _uuidService  : UuidService
  ) { }

  ngOnInit(): void {
    this.patchValue()
  }

  patchValue(){
    this._todoService._editObs$
      .subscribe({
        next : data =>{
          this.todoForm.form.patchValue(data)
          this.editId = data.todoId
          this.isInEditMode = true
        }
      })
  }

  onTodoSubmit(){
    let newTodo : Itodo = {...this.todoForm.value, todoId : this._uuidService.uuid()}
    this.todoForm.reset()

    this._todoService.todoSubmit(newTodo)
      .subscribe({
        next : data =>{
          console.log(data);
        },
        error : err =>{
          console.log(err);
          
        }
      })
  }

  onUpdate(){
    let UPDATED_TODO : Itodo = {...this.todoForm.value, todoId : this.editId}
    this.isInEditMode = false
    this.todoForm.reset()

    this._todoService.updateTodo(UPDATED_TODO)
      .subscribe({
        next : data =>{
          console.log(data);
        },
        error : err =>{
          console.log(err);
        }
      })
  }

}
