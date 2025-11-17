// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-left-sidebar',
//   imports: [],
//   templateUrl: './left-sidebar.html',
//   styleUrl: './left-sidebar.scss',
// })
// export class LeftSidebar {

// }

import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-left-sidebar',
  standalone: true,
  imports: [CommonModule, ButtonModule],

   templateUrl: './left-sidebar.html',
  styleUrl: './left-sidebar.scss',
})
export class LeftSidebarComponent {
  @Input() controls: any[] = [];
  @Output() add = new EventEmitter<any>();

  onAdd(ctrl: any) {
    this.add.emit(ctrl);
    
  }


}

