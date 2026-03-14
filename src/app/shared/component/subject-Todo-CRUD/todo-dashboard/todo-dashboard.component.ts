import { Component, OnInit } from '@angular/core';
import { Itodo } from 'src/app/shared/models/todo';
import { TodoServiceService } from 'src/app/shared/service/todo-service/todo-service.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {
  todoArr !: Itodo[]

  constructor(
    private _todoService : TodoServiceService
  ) { }

  ngOnInit(): void {
    this._todoService.fetchTodos()
                                  .subscribe({
                                    next : arr =>{
                                      this.todoArr = arr
                                    },
                                    error : err =>{
                                      console.log(err);
                                      
                                    }
                                  })
  }

  newTodo(todo : Itodo){
    this.todoArr.push(todo)
  }

}
