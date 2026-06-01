import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent }
  from './sidebar/sidebar.component';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent],
  styleUrls: ['./layout.component.scss'],
  template: `
    <div class="layout">
      <app-sidebar></app-sidebar>
      <main class="layout__main">
        <router-outlet></router-outlet>
      </main>
    </div>
  `
})
export class LayoutComponent { }