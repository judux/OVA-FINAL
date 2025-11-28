import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AudioService } from '../../../services/audio.service';

interface DataPoint {
    label: string;
    value: number;
}

interface Round {
    id: number;
    scenario: string;
    data: DataPoint[];
    trend: 'increasing' | 'decreasing' | 'stable';
    correctDecision: string;
    options: {
        label: string;
        value: string;
        explanation: string;
    }[];
}

@Component({
    selector: 'app-game-level-6',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './game-level-6.component.html',
    styleUrls: ['./game-level-6.component.css']
})
export class GameLevel6Component implements OnInit {
    @Output() completed = new EventEmitter<void>();

    currentRoundIndex = 0;
    score = 0;
    correctRounds = 0;
    totalRounds = 5;
    targetCorrect = 3;
    gameStarted = false;
    levelCompleted = false;
    showFeedback = false;
    feedbackCorrect = false;
    feedbackMessage = '';
    selectedOption: string | null = null;

    rounds: Round[] = [
        {
            id: 1,
            scenario: 'Ventas de Helados',
            data: [
                { label: 'Lun', value: 20 },
                { label: 'Mar', value: 25 },
                { label: 'Mié', value: 30 },
                { label: 'Jue', value: 35 },
                { label: 'Vie', value: 40 }
            ],
            trend: 'increasing',
            correctDecision: 'increase',
            options: [
                { label: 'Pedir MÁS helados', value: 'increase', explanation: '¡Correcto! La tendencia muestra que las ventas están subiendo.' },
                { label: 'Pedir MENOS helados', value: 'decrease', explanation: 'Incorrecto. Las ventas están aumentando, no bajando.' },
                { label: 'Mantener igual', value: 'maintain', explanation: 'Incorrecto. Deberías aprovechar el aumento en ventas.' }
            ]
        },
        {
            id: 2,
            scenario: 'Visitas al Parque',
            data: [
                { label: 'Sem 1', value: 100 },
                { label: 'Sem 2', value: 95 },
                { label: 'Sem 3', value: 90 },
                { label: 'Sem 4', value: 85 },
                { label: 'Sem 5', value: 80 }
            ],
            trend: 'decreasing',
            correctDecision: 'decrease',
            options: [
                { label: 'Contratar MÁS personal', value: 'increase', explanation: 'Incorrecto. Las visitas están bajando.' },
                { label: 'Reducir personal', value: 'decrease', explanation: '¡Correcto! Menos visitas significa que necesitas menos personal.' },
                { label: 'Mantener igual', value: 'maintain', explanation: 'Incorrecto. Deberías ajustar según la tendencia.' }
            ]
        },
        {
            id: 3,
            scenario: 'Uso de Bicicletas',
            data: [
                { label: 'Día 1', value: 50 },
                { label: 'Día 2', value: 52 },
                { label: 'Día 3', value: 51 },
                { label: 'Día 4', value: 49 },
                { label: 'Día 5', value: 50 }
            ],
            trend: 'stable',
            correctDecision: 'maintain',
            options: [
                { label: 'Comprar MÁS bicicletas', value: 'increase', explanation: 'Incorrecto. El uso se mantiene estable.' },
                { label: 'Vender bicicletas', value: 'decrease', explanation: 'Incorrecto. No hay razón para reducir.' },
                { label: 'Mantener igual', value: 'maintain', explanation: '¡Correcto! Los datos muestran estabilidad.' }
            ]
        },
        {
            id: 4,
            scenario: 'Préstamos de Libros',
            data: [
                { label: 'Ene', value: 60 },
                { label: 'Feb', value: 70 },
                { label: 'Mar', value: 80 },
                { label: 'Abr', value: 90 },
                { label: 'May', value: 100 }
            ],
            trend: 'increasing',
            correctDecision: 'increase',
            options: [
                { label: 'Comprar MÁS libros', value: 'increase', explanation: '¡Correcto! El interés está creciendo.' },
                { label: 'Donar libros', value: 'decrease', explanation: 'Incorrecto. La demanda está aumentando.' },
                { label: 'Mantener igual', value: 'maintain', explanation: 'Incorrecto. Deberías aumentar la colección.' }
            ]
        },
        {
            id: 5,
            scenario: 'Clientes en Cafetería',
            data: [
                { label: 'L', value: 80 },
                { label: 'M', value: 75 },
                { label: 'X', value: 70 },
                { label: 'J', value: 65 },
                { label: 'V', value: 60 }
            ],
            trend: 'decreasing',
            correctDecision: 'decrease',
            options: [
                { label: 'Preparar MÁS café', value: 'increase', explanation: 'Incorrecto. Los clientes están disminuyendo.' },
                { label: 'Preparar MENOS café', value: 'decrease', explanation: '¡Correcto! Menos clientes = menos preparación.' },
                { label: 'Mantener igual', value: 'maintain', explanation: 'Incorrecto. Deberías ajustar a la baja.' }
            ]
        }
    ];

    currentRound!: Round;
    maxValue = 0;

    constructor(private audioService: AudioService) { }

    ngOnInit() {
        this.currentRound = this.rounds[0];
        this.calculateMaxValue();
    }

    calculateMaxValue() {
        this.maxValue = Math.max(...this.currentRound.data.map(d => d.value)) + 10;
    }

    startGame() {
        this.gameStarted = true;
        this.currentRoundIndex = 0;
        this.score = 0;
        this.correctRounds = 0;
        this.currentRound = this.rounds[0];
        this.calculateMaxValue();
        this.selectedOption = null;
        this.showFeedback = false;
    }

    selectOption(option: { label: string; value: string; explanation: string }) {
        if (this.showFeedback) return;

        this.selectedOption = option.value;
        this.showFeedback = true;

        if (option.value === this.currentRound.correctDecision) {
            this.feedbackCorrect = true;
            this.feedbackMessage = option.explanation;
            this.score += 60;
            this.correctRounds++;
            this.audioService.playSound('correct');
        } else {
            this.feedbackCorrect = false;
            this.feedbackMessage = option.explanation;
            this.audioService.playSound('wrong');
        }

        setTimeout(() => {
            if (this.correctRounds >= this.targetCorrect || this.currentRoundIndex >= this.totalRounds - 1) {
                if (this.correctRounds >= this.targetCorrect) {
                    this.levelCompleted = true;
                    this.audioService.playSound('levelcomplete');
                } else {
                    // Game over - not enough correct
                    this.showFeedback = false;
                    this.gameStarted = false;
                }
            } else {
                this.nextRound();
            }
        }, 3000);
    }

    nextRound() {
        this.currentRoundIndex++;
        if (this.currentRoundIndex < this.rounds.length) {
            this.currentRound = this.rounds[this.currentRoundIndex];
            this.calculateMaxValue();
            this.selectedOption = null;
            this.showFeedback = false;
        }
    }

    getBarHeight(value: number): number {
        return (value / this.maxValue) * 100;
    }

    finishLevel() {
        this.completed.emit();
    }
}
