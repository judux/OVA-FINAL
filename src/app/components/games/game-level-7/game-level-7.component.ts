import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AudioService } from '../../../services/audio.service';

interface DataRow {
    id: number;
    feature1: number | null;
    feature2: number | null;
    feature3: number | null;
    label: string;
    hasNoise: boolean;
    isOutlier: boolean;
}

interface Model {
    id: string;
    name: string;
    description: string;
    noiseTolerance: number; // 0-1
    outlierPenalty: number; // 0-1
    rewardMultiplier: number;
}

interface Action {
    id: string;
    name: string;
    description: string;
    cost: number;
    icon: string;
}

@Component({
    selector: 'app-game-level-7',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './game-level-7.component.html',
    styleUrls: ['./game-level-7.component.css']
})
export class GameLevel7Component implements OnInit {
    @Output() completed = new EventEmitter<void>();

    gameStarted = false;
    levelCompleted = false;

    energy = 20;
    maxEnergy = 20;
    modelScore = 0;
    targetScore = 80;

    dataset: DataRow[] = [];
    selectedModel: Model | null = null;
    showModelSelection = true;
    showResults = false;
    resultMessage = '';

    models: Model[] = [
        {
            id: 'conservative',
            name: 'Modelo Conservador',
            description: 'Tolerante al ruido, pero aprende lento',
            noiseTolerance: 0.8,
            outlierPenalty: 0.3,
            rewardMultiplier: 1.0
        },
        {
            id: 'balanced',
            name: 'Modelo Balanceado',
            description: 'Equilibrio entre velocidad y precisión',
            noiseTolerance: 0.5,
            outlierPenalty: 0.5,
            rewardMultiplier: 1.2
        },
        {
            id: 'risky',
            name: 'Modelo Arriesgado',
            description: 'Alto rendimiento si los datos están limpios',
            noiseTolerance: 0.2,
            outlierPenalty: 0.8,
            rewardMultiplier: 1.5
        }
    ];

    actions: Action[] = [
        { id: 'clean_missing', name: 'Limpiar Faltantes', description: 'Rellena valores faltantes', cost: 2, icon: 'cleaning_services' },
        { id: 'remove_outliers', name: 'Eliminar Outliers', description: 'Quita datos extremos', cost: 2, icon: 'delete_sweep' },
        { id: 'remove_noise', name: 'Reducir Ruido', description: 'Suaviza datos ruidosos', cost: 2, icon: 'tune' }
    ];

    constructor(private audioService: AudioService) { }

    ngOnInit() {
        this.generateDataset();
    }

    generateDataset() {
        this.dataset = [];
        for (let i = 0; i < 20; i++) {
            const hasNoise = Math.random() > 0.7;
            const isOutlier = Math.random() > 0.85;
            const hasMissing = Math.random() > 0.8;

            this.dataset.push({
                id: i + 1,
                feature1: hasMissing ? null : Math.floor(Math.random() * 100) + (hasNoise ? Math.random() * 20 - 10 : 0),
                feature2: hasMissing ? null : Math.floor(Math.random() * 100) + (hasNoise ? Math.random() * 20 - 10 : 0),
                feature3: isOutlier ? Math.floor(Math.random() * 500) : Math.floor(Math.random() * 100),
                label: Math.random() > 0.5 ? 'A' : 'B',
                hasNoise,
                isOutlier
            });
        }
    }

    startGame() {
        this.gameStarted = true;
        this.energy = this.maxEnergy;
        this.modelScore = 0;
        this.showModelSelection = true;
        this.showResults = false;
        this.selectedModel = null;
        this.generateDataset();
    }

    selectModel(model: Model) {
        this.selectedModel = model;
        this.showModelSelection = false;
        this.audioService.playSound('correct');
    }

    applyAction(action: Action) {
        if (this.energy < action.cost) {
            this.audioService.playSound('wrong');
            return;
        }

        this.energy -= action.cost;
        this.audioService.playSound('correct');

        switch (action.id) {
            case 'clean_missing':
                this.cleanMissingValues();
                break;
            case 'remove_outliers':
                this.removeOutliers();
                break;
            case 'remove_noise':
                this.reduceNoise();
                break;
        }
    }

    cleanMissingValues() {
        this.dataset.forEach(row => {
            if (row.feature1 === null) row.feature1 = 50;
            if (row.feature2 === null) row.feature2 = 50;
        });
    }

    removeOutliers() {
        this.dataset = this.dataset.filter(row => !row.isOutlier);
    }

    reduceNoise() {
        this.dataset.forEach(row => {
            row.hasNoise = false;
            if (row.feature1) row.feature1 = Math.round(row.feature1);
            if (row.feature2) row.feature2 = Math.round(row.feature2);
        });
    }

    trainModel() {
        if (!this.selectedModel) return;

        // Calculate data quality metrics
        const missingCount = this.dataset.filter(r => r.feature1 === null || r.feature2 === null).length;
        const outlierCount = this.dataset.filter(r => r.isOutlier).length;
        const noiseCount = this.dataset.filter(r => r.hasNoise).length;

        // Start with a high base score
        let baseScore = 100;

        // Apply penalties for data quality issues
        const missingPenalty = missingCount * 5;
        const outlierPenalty = outlierCount * this.selectedModel.outlierPenalty * 10;
        const noisePenalty = noiseCount * (1 - this.selectedModel.noiseTolerance) * 5;

        // Bonus for having enough data
        const dataQuantityBonus = this.dataset.length >= 15 ? 10 : 0;

        // Calculate final score
        let rawScore = baseScore - missingPenalty - outlierPenalty - noisePenalty + dataQuantityBonus;

        // Apply model multiplier
        this.modelScore = Math.max(0, Math.min(100, rawScore * this.selectedModel.rewardMultiplier));

        this.showResults = true;

        if (this.modelScore >= this.targetScore) {
            this.resultMessage = `¡Excelente! Score: ${Math.round(this.modelScore)}. El modelo está listo para producción.`;
            this.audioService.playSound('levelcomplete');
            setTimeout(() => {
                this.levelCompleted = true;
            }, 2000);
        } else {
            const issuesRemaining = missingCount + outlierCount + noiseCount;
            if (issuesRemaining > 0) {
                this.resultMessage = `Score: ${Math.round(this.modelScore)}. Necesitas ${this.targetScore}+. Aún hay ${issuesRemaining} problemas en los datos.`;
            } else {
                this.resultMessage = `Score: ${Math.round(this.modelScore)}. Necesitas ${this.targetScore}+. ${this.energy > 0 ? 'Intenta con otro modelo.' : 'Sin energía.'}`;
            }
            this.audioService.playSound('wrong');
        }
    }

    resetRound() {
        this.showResults = false;
    }

    finishLevel() {
        this.completed.emit();
    }

    getDataQuality(): string {
        const missingCount = this.dataset.filter(r => r.feature1 === null || r.feature2 === null).length;
        const outlierCount = this.dataset.filter(r => r.isOutlier).length;
        const noiseCount = this.dataset.filter(r => r.hasNoise).length;

        const issues = missingCount + outlierCount + noiseCount;

        if (issues === 0) return 'Excelente';
        if (issues <= 3) return 'Buena';
        if (issues <= 6) return 'Regular';
        return 'Mala';
    }

    getEnergyPercentage(): number {
        return (this.energy / this.maxEnergy) * 100;
    }
}
