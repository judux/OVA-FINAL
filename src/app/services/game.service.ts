import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ProgressService } from './progress.service';
import { LevelService } from './level.service';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  private correctAnswersSubject = new BehaviorSubject<number>(0);
  public correctAnswers$: Observable<number> = this.correctAnswersSubject.asObservable();

  constructor(private progressService: ProgressService, private levelService: LevelService) {}

  validateAnswer(answer: string, correct: string): boolean {
    return answer.toLowerCase().trim() === correct.toLowerCase().trim();
  }

  calculateScore(correct: number, total: number): number {
    return Math.round((correct / total) * 100);
  }

  incrementCorrectAnswers(): void {
    this.correctAnswersSubject.next(this.correctAnswersSubject.value + 1);
  }

  resetAnswers(): void {
    this.correctAnswersSubject.next(0);
  }

  incrementLevel(currentLevel: number): void {
    const levelIds = this.levelService.getAllLevels().map(l => l.id).sort((a, b) => a - b);
    const next = levelIds.find(id => id > currentLevel);
    if (next !== undefined) {
      this.progressService.unlockLevel(next);
    }
  }
}
