import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AudioService } from '../../../services/audio.service';

interface Option {
  id: number;
  text: string;
  isDifferent: boolean;
}

@Component({
  selector: 'app-game-find-different',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './game-find-different.component.html',
  styleUrls: ['./game-find-different.component.css']
})
export class GameFindDifferentComponent {
  @Output() completed = new EventEmitter<void>();

  options: Option[] = [
    { id: 1, text: 'Machine Learning aprende de datos', isDifferent: false },
    { id: 2, text: 'Machine Learning siempre necesita programador', isDifferent: true },
    { id: 3, text: 'Machine Learning mejora con más datos', isDifferent: false },
    { id: 4, text: 'Machine Learning encuentra patrones', isDifferent: false }
  ];

  selectedOption: number | null = null;
  showFeedback = false;
  isCorrect = false;

  constructor(private audioService: AudioService) {}

  selectOption(optionId: number): void {
    this.selectedOption = optionId;
    this.showFeedback = true;
    const option = this.options.find(o => o.id === optionId);
    
    if (option && option.isDifferent) {
      this.isCorrect = true;
      this.audioService.playSound('correct');
      setTimeout(() => {
        this.completed.emit();
      }, 1500);
    } else {
      this.isCorrect = false;
      this.audioService.playSound('incorrect');
      setTimeout(() => {
        this.resetGame();
      }, 1500);
    }
  }

  resetGame(): void {
    this.selectedOption = null;
    this.showFeedback = false;
  }
}
