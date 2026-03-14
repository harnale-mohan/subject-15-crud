import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { UuidService } from 'src/app/shared/service/uuid/uuid.service';
import { TodoDashboardComponent } from '../todo-dashboard/todo-dashboard.component';
import { TodoServiceService } from 'src/app/shared/service/todo-service/todo-service.service';
import { Itodo } from 'src/app/shared/models/todo';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {
  @ViewChild('todoForm') todoForm !: NgForm
  @Output() emitNewTodo : EventEmitter<Itodo> = new EventEmitter<Itodo>()
  editId !: string
  isInEditMode : boolean = false
  constructor(
    private _uuidService : UuidService,
    private _todoService : TodoServiceService
  ) { }

  ngOnInit(): void {
    this.patchValue()
  }

  onSubmit(){
    if(this.todoForm.valid){
      let todoObj : Itodo = {...this.todoForm.value , todoId : this._uuidService.uuid()}
    
    this.todoForm.reset()
    this._todoService.createTodo(todoObj)
                                        .subscribe({
                                          next : data =>{
                                            this.emitNewTodo.emit(data)
                                          },
                                          error : err =>{
                                            console.log(err);
                                            
                                          }
                                        })
    }

   
  }

  patchValue(){
    this._todoService._todoEditObs$
                                  .subscribe({
                                    next : data =>{
                                      this.todoForm.form.patchValue(data)
                                      this.editId = data.todoId;
                                      this.isInEditMode = true
                                    },
                                    error : err =>{
                                      console.log(err);
                                      
                                    }
                                  })
  }

  onUpdate(){
    let UPDATED_OBJ : Itodo = {...this.todoForm.value, todoId : this.editId}
    this.todoForm.reset()

    this._todoService.updateTodo(UPDATED_OBJ)
                                              .subscribe({
                                                next : data =>{
                                                  console.log(data);
                                                  this.isInEditMode = false  
                                                },
                                                error : err =>{
                                                  console.log(err);
                                                  
                                                }
                                              })
  }



}
