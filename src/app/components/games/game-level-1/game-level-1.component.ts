import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AudioService } from '../../../services/audio.service';

@Component({
    selector: 'app-game-level-1',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './game-level-1.component.html',
    styleUrls: ['./game-level-1.component.css']
})
export class GameLevel1Component {
    @Output() completed = new EventEmitter<void>();

    gameStarted = false;

    // Activity 1: Pattern
    activity1Completed = false;
    patternItems = [
        { id: 1, symbol: '●', isDifferent: false, state: 'default' }, // state: default, error, success
        { id: 2, symbol: '●', isDifferent: false, state: 'default' },
        { id: 3, symbol: '●', isDifferent: false, state: 'default' },
        { id: 4, symbol: '●', isDifferent: false, state: 'default' },
        { id: 5, symbol: '■', isDifferent: true, state: 'default' },
        { id: 6, symbol: '●', isDifferent: false, state: 'default' },
        { id: 7, symbol: '●', isDifferent: false, state: 'default' },
        { id: 8, symbol: '●', isDifferent: false, state: 'default' },
        { id: 9, symbol: '●', isDifferent: false, state: 'default' }
    ];

    // Activity 2: Captcha
    activity2Completed = false;
    captchaItems = [
        { id: 1, symbol: '🚗', isVehicle: true, selected: false, solved: false },
        { id: 2, symbol: '🌳', isVehicle: false, selected: false, solved: false },
        { id: 3, symbol: '🚌', isVehicle: true, selected: false, solved: false },
        { id: 4, symbol: '🏠', isVehicle: false, selected: false, solved: false }
    ];

    // Activity 3: Classification
    activity3Completed = false;
    classificationState: 'default' | 'success' | 'error' = 'default';

    constructor(private audioService: AudioService) { }

    startGame() {
        this.gameStarted = true;
    }

    // Activity 1 Logic
    checkPattern(item: any) {
        if (this.activity1Completed) return;

        if (item.isDifferent) {
            item.state = 'success';
            this.activity1Completed = true;
            this.audioService.playSound('correct');
            this.checkAllCompleted();
        } else {
            item.state = 'error';
            this.audioService.playSound('wrong');
            setTimeout(() => {
                item.state = 'default';
            }, 1000);
        }
    }

    // Activity 2 Logic
    checkCaptcha(item: any) {
        if (this.activity2Completed) return;

        if (item.isVehicle) {
            if (!item.solved) {
                item.solved = true;
                item.selected = true;
                this.audioService.playSound('correct');
                this.checkCaptchaCompletion();
            }
        } else {
            item.selected = true; // Show error state
            this.audioService.playSound('wrong');
            setTimeout(() => {
                item.selected = false;
            }, 1000);
        }
    }

    checkCaptchaCompletion() {
        const vehicles = this.captchaItems.filter(i => i.isVehicle);
        const solvedVehicles = vehicles.filter(i => i.solved);

        if (vehicles.length === solvedVehicles.length) {
            this.activity2Completed = true;
            this.checkAllCompleted();
        }
    }

    // Activity 3 Logic
    checkClassification(type: string) {
        if (this.activity3Completed) return;

        if (type === 'banana') {
            this.classificationState = 'success';
            this.activity3Completed = true;
            this.audioService.playSound('correct');
            this.checkAllCompleted();
        } else {
            this.classificationState = 'error';
            this.audioService.playSound('wrong');
            setTimeout(() => {
                this.classificationState = 'default';
            }, 1000);
        }
    }

    checkAllCompleted() {
        if (this.activity1Completed && this.activity2Completed && this.activity3Completed) {
            this.audioService.playSound('levelcomplete');
        }
    }

    finishLevel() {
        this.completed.emit();
    }
}
