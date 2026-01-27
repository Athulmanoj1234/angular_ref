import { Component, signal } from '@angular/core';
import { Counter } from '../counter/counter';

@Component({
  selector: 'app-home',
  imports: [Counter],
  templateUrl: './home.html',
  styles: ``,
})
export class Home {
  title = signal("this is the home signal");
  paragraph = "paragraph";
}
