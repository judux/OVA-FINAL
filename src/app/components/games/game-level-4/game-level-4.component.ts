import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AudioService } from '../../../services/audio.service';

interface ImageChallenge {
    id: number;
    name: string;
    emoji: string;
    gridSize: number;
    pixelData: string[][]; // Simplified pixel representation
    clues: { row: number; col: number; hint: string }[];
    options: string[];
    correctAnswer: string;
}

@Component({
    selector: 'app-game-level-4',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './game-level-4.component.html',
    styleUrls: ['./game-level-4.component.css']
})
export class GameLevel4Component implements OnInit {
    @Output() completed = new EventEmitter<void>();

    currentChallengeIndex = 0;
    score = 0;
    targetScore = 3; // Need to solve 3 images
    levelCompleted = false;
    gameStarted = false;

    revealedClues: Set<string> = new Set();
    selectedAnswer: string | null = null;
    showFeedback = false;
    feedbackCorrect = false;

    challenges: ImageChallenge[] = [
        {
            id: 1,
            name: 'Manzana',
            emoji: '🍎',
            gridSize: 8,
            pixelData: this.generatePixelGrid('🍎', 8),
            clues: [
                { row: 2, col: 3, hint: 'Bordes redondeados detectados' },
                { row: 4, col: 4, hint: 'Color rojo intenso' },
                { row: 1, col: 4, hint: 'Pequeño tallo verde' }
            ],
            options: ['Manzana', 'Pelota', 'Tomate'],
            correctAnswer: 'Manzana'
        },
        {
            id: 2,
            name: 'Pelota',
            emoji: '⚽',
            gridSize: 8,
            pixelData: this.generatePixelGrid('⚽', 8),
            clues: [
                { row: 3, col: 3, hint: 'Patrón circular perfecto' },
                { row: 4, col: 5, hint: 'Contraste blanco y negro' },
                { row: 2, col: 4, hint: 'Forma esférica' }
            ],
            options: ['Manzana', 'Pelota', 'Luna'],
            correctAnswer: 'Pelota'
        },
        {
            id: 3,
            name: 'Taza',
            emoji: '☕',
            gridSize: 8,
            pixelData: this.generatePixelGrid('☕', 8),
            clues: [
                { row: 3, col: 2, hint: 'Asa lateral detectada' },
                { row: 5, col: 4, hint: 'Base plana' },
                { row: 2, col: 4, hint: 'Líquido caliente dentro' }
            ],
            options: ['Taza', 'Vaso', 'Botella'],
            correctAnswer: 'Taza'
        }
    ];

    currentChallenge!: ImageChallenge;

    constructor(private audioService: AudioService) { }

    ngOnInit() {
        this.currentChallenge = this.challenges[0];
    }

    generatePixelGrid(emoji: string, size: number): string[][] {
        const grid: string[][] = [];
        for (let i = 0; i < size; i++) {
            const row: string[] = [];
            for (let j = 0; j < size; j++) {
                // Create a simplified pixelated effect
                if (i >= 1 && i < size - 1 && j >= 1 && j < size - 1) {
                    row.push(emoji);
                } else {
                    row.push('');
                }
            }
            grid.push(row);
        }
        return grid;
    }

    startGame() {
        this.gameStarted = true;
        this.currentChallengeIndex = 0;
        this.score = 0;
        this.revealedClues.clear();
        this.currentChallenge = this.challenges[0];
        this.selectedAnswer = null;
        this.showFeedback = false;
    }

    revealClue(clue: { row: number; col: number; hint: string }) {
        const clueKey = `${clue.row}-${clue.col}`;
        if (!this.revealedClues.has(clueKey)) {
            this.revealedClues.add(clueKey);
            this.audioService.playSound('correct');
        }
    }

    selectAnswer(answer: string) {
        if (this.showFeedback) return;

        this.selectedAnswer = answer;
        this.showFeedback = true;

        if (answer === this.currentChallenge.correctAnswer) {
            this.feedbackCorrect = true;
            this.score++;
            this.audioService.playSound('correct');

            setTimeout(() => {
                if (this.score >= this.targetScore) {
                    this.levelCompleted = true;
                    this.audioService.playSound('levelcomplete');
                } else {
                    this.nextChallenge();
                }
            }, 2000);
        } else {
            this.feedbackCorrect = false;
            this.audioService.playSound('wrong');

            setTimeout(() => {
                this.showFeedback = false;
                this.selectedAnswer = null;
            }, 2000);
        }
    }

    nextChallenge() {
        this.currentChallengeIndex++;
        if (this.currentChallengeIndex < this.challenges.length) {
            this.currentChallenge = this.challenges[this.currentChallengeIndex];
            this.revealedClues.clear();
            this.selectedAnswer = null;
            this.showFeedback = false;
        }
    }

    isClueRevealed(row: number, col: number): boolean {
        return this.revealedClues.has(`${row}-${col}`);
    }

    finishLevel() {
        this.completed.emit();
    }
}
