import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styles: ``,
})
export class Home {
  title = signal("this is the home signal");
  paragraph = "paragraph";
}
