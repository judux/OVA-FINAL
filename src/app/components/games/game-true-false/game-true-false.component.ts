import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AudioService } from '../../../services/audio.service';

interface TrueFalseQuestion {
  question: string;
  answer: boolean;
}

@Component({
  selector: 'app-game-true-false',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './game-true-false.component.html',
  styleUrls: ['./game-true-false.component.css']
})
export class GameTrueFalseComponent {
  @Input() questions: TrueFalseQuestion[] = [];
  @Output() completed = new EventEmitter<void>();

  currentQuestion = 0;
  correctAnswers = 0;
  answered = false;
  selectedAnswer: boolean | null = null;
  isCorrect = false;
  finished = false;
  Math = Math;

  constructor(private audioService: AudioService) {}

  selectAnswer(answer: boolean): void {
    if (this.answered) return;

    this.selectedAnswer = answer;
    this.answered = true;
    this.isCorrect = answer === this.questions[this.currentQuestion].answer;

    if (this.isCorrect) {
      this.correctAnswers++;
      this.audioService.playSound('correct');
    } else {
      this.audioService.playSound('incorrect');
    }

    setTimeout(() => {
      if (this.currentQuestion < this.questions.length - 1) {
        this.currentQuestion++;
        this.answered = false;
        this.selectedAnswer = null;
      } else {
        this.finished = true;
        if (this.correctAnswers >= Math.ceil(this.questions.length / 2)) {
          this.audioService.playSound('levelcomplete');
          setTimeout(() => this.completed.emit(), 500);
        }
      }
    }, 1000);
  }

  getButtonClass(answer: boolean): string {
    if (!this.answered) return '';
    if (answer === this.selectedAnswer) {
      return this.isCorrect ? 'selected-correct' : 'selected-incorrect';
    }
    return '';
  }
}
