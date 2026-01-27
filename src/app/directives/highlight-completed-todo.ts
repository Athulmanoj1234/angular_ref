import { Directive, effect, ElementRef, inject, input } from '@angular/core';

@Directive({
  selector: '[appHighlightCompletedTodo]',
})
export class HighlightCompletedTodo {

  el = inject(ElementRef);
  isCompleted = input(false);

  constructor() { }

  styleEffect = effect(() => {  //effect is used to reruns whenever a style signal changes
    if (this.isCompleted()) {
      this.el.nativeElement.style.textDecoration = "line-through";
    } else {
      this.el.nativeElement.style.textDecoration = "none";
    }
  })

}
