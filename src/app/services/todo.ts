import { inject, Injectable } from '@angular/core';
import { TodoType } from '../model/todo.types';
import { HttpClient } from '@angular/common/http';


@Injectable({
  providedIn: 'root',
})
export class todoService {
  http = inject(HttpClient);
  getToDosFromApi() {
    return this.http.get<Array<TodoType>>("https://jsonplaceholder.typicode.com/todos");
  }
}
