import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ProgressService } from '../../services/progress.service';
import { LevelService } from '../../services/level.service';
import { AudioService } from '../../services/audio.service';
import { Level } from '../../models/level.model';
import { LevelCardComponent } from './level-card/level-card.component';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-levels',
  standalone: true,
  imports: [CommonModule, LevelCardComponent],
  templateUrl: './levels.component.html',
  styleUrls: ['./levels.component.css']
})
export class LevelsComponent implements OnInit {
  levels: Level[] = [];
  maxUnlocked$: Observable<number>;
  progressPercentage: number = 0;

  constructor(
    private levelService: LevelService,
    private progressService: ProgressService,
    private audioService: AudioService,
    private router: Router
  ) {
    this.maxUnlocked$ = this.progressService.getMaxUnlocked();
  }

  ngOnInit(): void {
    this.levels = this.levelService.getAllLevels();

    this.maxUnlocked$.subscribe(maxUnlocked => {
      // Calculate progress as completed levels over total playable levels.
      // `maxUnlocked` is the highest unlocked level (1 = first level unlocked but not completed).
      // We treat completed levels = maxUnlocked - 1 so initial state shows 0%.
      const totalLevels = this.levels.length || 1;
      const completed = Math.max(0, maxUnlocked - 1);
      // Use totalLevels as denominator to represent total progress
      const progress = Math.round((completed / totalLevels) * 100);
      this.progressPercentage = Math.min(100, progress);
    });
  }

  onLevelClick(level: Level, maxUnlocked: number): void {
    if (level.id <= maxUnlocked) {
      this.audioService.playSound('click');
      this.router.navigate(['/level', level.id]);
    }
  }

  resetProgress(): void {
    if (confirm('¿Estás seguro de que quieres reiniciar el progreso?')) {
      this.progressService.resetProgress();
      this.audioService.playSound('click');
    }
  }

  isLevelUnlocked(levelId: number, maxUnlocked: number): boolean {
    return levelId <= maxUnlocked;
  }
}
