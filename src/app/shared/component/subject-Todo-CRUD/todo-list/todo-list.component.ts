import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { TodoServiceService } from 'src/app/shared/service/todo-service/todo-service.service';
import { GetconfirmComponent } from '../../getconfirm/getconfirm.component';
import { Itodo } from 'src/app/shared/models/todo';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
  todoArr !: Itodo[]

  constructor(
    private _todoService : TodoServiceService,
    private _matdialog : MatDialog
  ) { }

  trackById(index : number, todo : Itodo){
    return todo.todoId
  }

  ngOnInit(): void {

    this._todoService.fetchTodos()
                                  .subscribe({
                                    next : data =>{
                                      this.todoArr = data
                                    },
                                    error : err =>{
                                      console.log(err);
                                      
                                    }
                                  })
  }

  onRemove(id : string){
    let matconfig = new MatDialogConfig();
    matconfig.disableClose = true  
    matconfig.data = `Are You Sure You Want To Remove Todo with id ${id}`
    matconfig.width = '600px'
    let matDialogRef = this._matdialog.open(GetconfirmComponent,matconfig)

    matDialogRef.afterClosed().subscribe(flag =>{
      if(flag){
        this._todoService.removeTodo(id)
                                        .subscribe({
                                          next : (data) =>{
                                            console.log(data);
                                          },
                                          error : err =>{
                                            console.log(err);
                                            
                                          }
                                        })

      }
    })
  }

  onEdit(todo : Itodo){
   this._todoService.editTodo(todo)
   console.log(todo);
   

  }

}
