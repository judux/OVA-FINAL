import { Component, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AudioService } from '../../../services/audio.service';

interface Card {
  id: number;
  text: string;
  matched: boolean;
  flipped: boolean;
}

@Component({
  selector: 'app-game-matching',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './game-matching.component.html',
  styleUrls: ['./game-matching.component.css']
})
export class GameMatchingComponent implements OnInit {
  @Output() completed = new EventEmitter<void>();

  pairs = [
    { term: 'Machine Learning', definition: 'Aprender de ejemplos' },
    { term: 'Reconocimiento Facial', definition: 'Desbloquea tu celular' },
    { term: 'Recomendaciones', definition: 'Sugerencias en YouTube' },
    { term: 'Datos', definition: 'Ejemplos para aprender' }
  ];

  leftCards: Card[] = [];
  rightCards: Card[] = [];
  selectedLeft: number | null = null;
  selectedRight: number | null = null;
  matchedPairs = 0;
  totalPairs = 4;

  constructor(private audioService: AudioService) {}

  ngOnInit(): void {
    this.initializeCards();
  }

  private initializeCards(): void {
    const shuffledPairs = this.shuffleArray([...this.pairs]);
    
    this.leftCards = this.pairs.map((pair, index) => ({
      id: index,
      text: pair.term,
      matched: false,
      flipped: false
    }));

    this.rightCards = shuffledPairs.map((pair, index) => ({
      id: index,
      text: pair.definition,
      matched: false,
      flipped: false
    }));
  }

  private shuffleArray<T>(array: T[]): T[] {
    return array.sort(() => Math.random() - 0.5);
  }

  selectLeft(id: number): void {
    if (this.leftCards[id].matched) return;
    this.selectedLeft = this.selectedLeft === id ? null : id;
    this.checkMatch();
  }

  selectRight(id: number): void {
    if (this.rightCards[id].matched) return;
    this.selectedRight = this.selectedRight === id ? null : id;
    this.checkMatch();
  }

  private checkMatch(): void {
    if (this.selectedLeft !== null && this.selectedRight !== null) {
      const leftTerm = this.pairs[this.selectedLeft].term;
      const rightDef = this.rightCards[this.selectedRight].text;
      const correctDef = this.pairs[this.selectedLeft].definition;

      if (rightDef === correctDef) {
        this.leftCards[this.selectedLeft].matched = true;
        this.rightCards[this.selectedRight].matched = true;
        this.matchedPairs++;
        this.audioService.playSound('correct');

        if (this.matchedPairs === this.totalPairs) {
          setTimeout(() => {
            this.audioService.playSound('levelcomplete');
            this.completed.emit();
          }, 500);
        }
      } else {
        this.audioService.playSound('incorrect');
      }

      setTimeout(() => {
        this.selectedLeft = null;
        this.selectedRight = null;
      }, 800);
    }
  }
}
