import { Component, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AudioService } from '../../../services/audio.service';

interface Item {
  id: number;
  text: string;
  correctCategory: string;
  classifiedCategory?: string;
}

@Component({
  selector: 'app-game-classification',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './game-classification.component.html',
  styleUrls: ['./game-classification.component.css']
})
export class GameClassificationComponent implements OnInit {
  @Output() completed = new EventEmitter<void>();

  categories = [
    { name: 'Supervisor', description: 'Necesita datos etiquetados' },
    { name: 'No Supervisor', description: 'Encuentra patrones sin etiquetas' },
    { name: 'Refuerzo', description: 'Aprende por prueba y error' }
  ];

  items: Item[] = [
    { id: 1, text: 'Reconocimiento de correos spam', correctCategory: 'Supervisor' },
    { id: 2, text: 'Análisis de clientes similares', correctCategory: 'No Supervisor' },
    { id: 3, text: 'Robot jugando ajedrez', correctCategory: 'Refuerzo' },
    { id: 4, text: 'Diagnóstico médico', correctCategory: 'Supervisor' },
    { id: 5, text: 'Clustering de datos', correctCategory: 'No Supervisor' }
  ];

  correctCount = 0;
  totalItems = 5;
  showResults = false;

  constructor(private audioService: AudioService) {}

  ngOnInit(): void {}

  classifyItem(itemId: number, category: string): void {
    const item = this.items.find(i => i.id === itemId);
    if (item) {
      item.classifiedCategory = category;
      
      if (item.correctCategory === category) {
        this.correctCount++;
        this.audioService.playSound('correct');
      } else {
        this.audioService.playSound('incorrect');
      }

      if (this.items.every(i => i.classifiedCategory)) {
        this.showResults = true;
        
        if (this.correctCount === this.totalItems) {
          setTimeout(() => {
            this.completed.emit();
          }, 1500);
        }
      }
    }
  }

  resetGame(): void {
    this.items.forEach(item => {
      item.classifiedCategory = undefined;
    });
    this.correctCount = 0;
    this.showResults = false;
  }

  isClassified(itemId: number): boolean {
    return this.items.find(i => i.id === itemId)?.classifiedCategory !== undefined;
  }
}
