import { Component, inject, OnInit, signal } from '@angular/core';
import { todoService } from '../services/todo';
import { TodoType } from '../model/todo.types';
import { HttpClient } from '@angular/common/http';
import { catchError, Observable } from 'rxjs';
import { NgIf, UpperCasePipe } from '@angular/common';
import { HighlightCompletedTodo } from '../directives/highlight-completed-todo';
import { FormsModule } from '@angular/forms';
import { FilterTodosPipe } from '../pipes/filter-todos-pipe';

@Component({
  selector: 'app-todo',
  imports: [NgIf, HighlightCompletedTodo, UpperCasePipe, FormsModule, FilterTodosPipe],
  templateUrl: './todo.html',
  styles: ``,
})
export class Todo implements OnInit {
  todoService = inject(todoService); //we have injected the todo servive into todo component
  //for accessing the todoItem in the signal we need to first declare using
  todoItems = signal<TodoType[]>([]);
  searchTerm = signal('');

  ngOnInit(): void {
    this.todoService.getToDosFromApi()
        .pipe(catchError((err: Error) => { // pipe is also used to modify data before it reaches to subscribe
          console.log("error in todo response", err.message); //in this we can alert the error messege/give a toast of error messege
          throw err;
        }))
        .subscribe({
          next: (todos) => this.todoItems.set(todos)
        })   
  }
}
