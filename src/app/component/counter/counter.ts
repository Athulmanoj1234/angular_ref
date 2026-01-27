import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styles: ``,
})
export class Counter {
  counterValue = signal(0);

  increament() {
    this.counterValue.update(prevValue => prevValue + 1);
  }
  decreament() {
    this.counterValue.update(prevValue => prevValue - 1);
  }
  reset() {
    this.counterValue.set(0);
  }
}
