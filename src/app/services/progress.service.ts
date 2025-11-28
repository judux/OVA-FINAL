import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProgressService {
  private maxUnlockedSubject = new BehaviorSubject<number>(this.getStoredProgress());
  public maxUnlocked$: Observable<number> = this.maxUnlockedSubject.asObservable();

  constructor() {}

  private getStoredProgress(): number {
    const stored = localStorage.getItem('maxUnlocked');
    return stored ? parseInt(stored, 10) : 1;
  }

  getMaxUnlocked(): Observable<number> {
    return this.maxUnlocked$;
  }

  saveMaxUnlocked(level: number): void {
    if (level > this.maxUnlockedSubject.value) {
      localStorage.setItem('maxUnlocked', level.toString());
      this.maxUnlockedSubject.next(level);
    }
  }

  unlockLevel(level: number): void {
    this.saveMaxUnlocked(level);
  }

  resetProgress(): void {
    localStorage.setItem('maxUnlocked', '1');
    this.maxUnlockedSubject.next(1);
  }
}
