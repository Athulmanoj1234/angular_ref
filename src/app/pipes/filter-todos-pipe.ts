import { Pipe, PipeTransform } from '@angular/core';
import { TodoType } from '../model/todo.types';

@Pipe({
  name: 'filterTodos',
})
export class FilterTodosPipe implements PipeTransform {

  transform(todo: TodoType[], searchTerm: string): TodoType[] {
    if (searchTerm == "") return todo;

    const toBeSearched = searchTerm.toLowerCase();
    return todo.filter((todoItem: TodoType) => {
      return todoItem.title.toLowerCase().includes(toBeSearched);
    });
  }

}
