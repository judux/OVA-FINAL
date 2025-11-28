import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AudioService } from '../../../services/audio.service';

@Component({
  selector: 'app-game-sequence',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './game-sequence.component.html',
  styleUrls: ['./game-sequence.component.css']
})
export class GameSequenceComponent {
  @Output() completed = new EventEmitter<void>();

  sequence = [2, 4, 6, 8, '?'];
  selectedAnswer: string | null = null;
  showFeedback = false;
  isCorrect = false;
  correctAnswer = '10';

  constructor(private audioService: AudioService) {}

  selectAnswer(answer: string): void {
    this.selectedAnswer = answer;
    this.showFeedback = true;
    
    if (answer === this.correctAnswer) {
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
    this.selectedAnswer = null;
    this.showFeedback = false;
  }
}
