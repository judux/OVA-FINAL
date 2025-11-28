import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AudioService } from '../../../services/audio.service';

interface GameItem {
    id: number;
    name: string;
    icon: string;
    isML: boolean;
    state: 'default' | 'correct' | 'wrong'; // visual state
    selected: boolean;
}

@Component({
    selector: 'app-game-level-2',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './game-level-2.component.html',
    styleUrls: ['./game-level-2.component.css']
})
export class GameLevel2Component {
    @Output() completed = new EventEmitter<void>();

    items: GameItem[] = [
        { id: 1, name: 'Reconocimiento facial', icon: 'face', isML: true, state: 'default', selected: false },
        { id: 2, name: 'Escoba', icon: 'cleaning_services', isML: false, state: 'default', selected: false },
        { id: 3, name: 'Teclado predictivo', icon: 'keyboard', isML: true, state: 'default', selected: false },
        { id: 4, name: 'Reloj analógico', icon: 'schedule', isML: false, state: 'default', selected: false },
        { id: 5, name: 'Cámara inteligente', icon: 'photo_camera', isML: true, state: 'default', selected: false },
        { id: 6, name: 'YouTube', icon: 'smart_display', isML: true, state: 'default', selected: false },
        { id: 7, name: 'Lápiz', icon: 'edit', isML: false, state: 'default', selected: false },
        { id: 8, name: 'Google', icon: 'search', isML: true, state: 'default', selected: false },
        { id: 9, name: 'Redes sociales', icon: 'group', isML: true, state: 'default', selected: false },
        { id: 10, name: 'Tijeras', icon: 'content_cut', isML: false, state: 'default', selected: false },
        { id: 11, name: 'Coches inteligentes', icon: 'directions_car', isML: true, state: 'default', selected: false },
        { id: 12, name: 'Doctores modernos', icon: 'medical_services', isML: true, state: 'default', selected: false },
        { id: 13, name: 'Videojuegos', icon: 'sports_esports', isML: true, state: 'default', selected: false }
    ];

    gameStarted = false;
    levelCompleted = false;
    feedbackMessage = '';
    feedbackType: 'success' | 'error' | 'info' = 'info';

    constructor(private audioService: AudioService) {
        // Shuffle items on init
        this.shuffleItems();
    }

    shuffleItems() {
        for (let i = this.items.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.items[i], this.items[j]] = [this.items[j], this.items[i]];
        }
    }

    startGame() {
        this.gameStarted = true;
    }

    onItemClick(item: GameItem) {
        if (this.levelCompleted || item.state === 'correct') return;

        if (item.isML) {
            item.state = 'correct';
            item.selected = true;
            this.audioService.playSound('correct');
            this.feedbackMessage = '✔️ ¡Correcto! Esto usa Machine Learning.';
            this.feedbackType = 'success';
            this.checkCompletion();
        } else {
            item.state = 'wrong';
            this.audioService.playSound('wrong');
            this.feedbackMessage = '❌ Incorrecto, esto NO usa Machine Learning.';
            this.feedbackType = 'error';

            // Reset wrong state after a moment
            setTimeout(() => {
                item.state = 'default';
                this.feedbackMessage = '';
            }, 1500);
        }
    }

    checkCompletion() {
        const allMLItems = this.items.filter(i => i.isML);
        const foundMLItems = allMLItems.filter(i => i.state === 'correct');

        if (allMLItems.length === foundMLItems.length) {
            this.levelCompleted = true;
            this.audioService.playSound('levelcomplete');
            this.feedbackMessage = '¡Bien! Clasificaste todos los objetos, igual que un modelo de Machine Learning.';
            this.feedbackType = 'success';
        }
    }

    finishLevel() {
        this.completed.emit();
    }
}
