import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Header } from './component/header/header';
import { Home } from './component/home/home';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, RouterLink],
  template: `
    <app-header />
    <main>
      <router-outlet />
      // now the router outlet is inside the main so now we can work with routes
    </main>
  `,
  styles: [
    `p {
    background-color: red;
    }`
  ],
})
export class App {
  protected title = signal('sample_app');
  
}
