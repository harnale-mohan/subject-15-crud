import { Component, OnInit } from '@angular/core';
import { Itodo } from 'src/app/shared/models/todo';
import { TodoService2 } from 'src/app/shared/service/todo-service-2/todo.service';

@Component({
  selector: 'app-todo-dashboard-2',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent2 implements OnInit {
todosArr !: Itodo[]
  constructor(
    private _todoService : TodoService2
  ) { }

  ngOnInit(): void {
    this.fetchAllTodo()
  }

  fetchAllTodo(){
    this._todoService.fetchAllTodos()
      .subscribe({
        next : data =>{
          this.todosArr = data
        },
        error : err =>{
          console.log(err);
        }
      })

  }

}
