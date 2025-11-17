// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-right-panel',
//   imports: [],
//   templateUrl: './right-panel.html',
//   styleUrl: './right-panel.scss',
// })
// export class RightPanel {

// }

import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-right-panel',
  standalone: true,
  imports: [CommonModule, InputTextModule, ButtonModule, FormsModule],
  templateUrl: './right-panel.html',
  styleUrl: './right-panel.scss',
})
export class RightPanelComponent {
  @Input() control: any;
  @Output() update = new EventEmitter<number>();

  onUpdate() {
    this.update.emit(this.control.time);
  }
}
