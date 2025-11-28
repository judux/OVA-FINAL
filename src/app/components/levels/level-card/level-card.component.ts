import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Level } from '../../../models/level.model';

@Component({
  selector: 'app-level-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './level-card.component.html',
  styleUrls: ['./level-card.component.css']
})
export class LevelCardComponent {
  @Input() level!: Level;
  @Input() isUnlocked: boolean = false;
  @Output() levelClicked = new EventEmitter<Level>();

  onClick(): void {
    if (this.isUnlocked) {
      this.levelClicked.emit(this.level);
    }
  }
}
