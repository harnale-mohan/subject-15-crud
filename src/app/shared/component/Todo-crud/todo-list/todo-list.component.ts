import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
import { Itodo } from 'src/app/shared/models/todo';
import { TodoService2 } from 'src/app/shared/service/todo-service-2/todo.service';
import { GetconfirmComponent } from '../../getconfirm/getconfirm.component';

@Component({
  selector: 'app-todo-list-2',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent2 implements OnInit {
  @Input() todosArr !: Itodo[]

  constructor(
    private _todoService: TodoService2,
    private _matDialog: MatDialog
  ) { }

  ngOnInit(): void {
  }

  onRemove(id: string) {
    let MatConfig = new MatDialogConfig()
    MatConfig.disableClose = true
    MatConfig.data = `Are You Sure You Want to Remove That Tdo with id ${id}`
    MatConfig.width = '600px'

    let matDialogRef = this._matDialog.open(GetconfirmComponent, MatConfig)

    matDialogRef.afterClosed().subscribe(
      flag => {
        if (flag) {
          this._todoService.todoRemove(id)
            .subscribe({
              next: data => {
                console.log(data);
              },
              error: err => {
                console.log(err);

              }
            })
        }
      }
    )}

    onEdit(todo : Itodo){
      this._todoService.editTodo(todo)

    }

}
