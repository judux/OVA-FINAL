import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AudioService } from '../../../services/audio.service';

interface AITechnology {
    id: string;
    name: string;
    description: string;
    benefits: string[];
    risks: string[];
    innovationScore: number;
    ethicsScore: number;
    safetyScore: number;
}

interface Sector {
    id: string;
    name: string;
    icon: string;
    technologies: AITechnology[];
    selectedTech: AITechnology | null;
    completed: boolean;
}

@Component({
    selector: 'app-game-level-8',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './game-level-8.component.html',
    styleUrls: ['./game-level-8.component.css']
})
export class GameLevel8Component implements OnInit {
    @Output() completed = new EventEmitter<void>();

    gameStarted = false;
    levelCompleted = false;
    showSectorSelection = false;
    showTechSelection = false;
    showResults = false;

    currentSectorIndex = 0;
    currentSector: Sector | null = null;

    totalInnovation = 0;
    totalEthics = 0;
    totalSafety = 0;
    finalScore = 0;
    finalTitle = '';

    sectors: Sector[] = [
        {
            id: 'medicine',
            name: 'Medicina',
            icon: '🏥',
            completed: false,
            selectedTech: null,
            technologies: [
                {
                    id: 'tumor_detection',
                    name: 'IA Detecta Tumores',
                    description: 'Detecta cáncer automáticamente en radiografías',
                    benefits: ['Salva vidas detectando temprano', 'Más rápido que humanos'],
                    risks: ['Podría equivocarse si datos tienen sesgos', 'Necesita supervisión médica'],
                    innovationScore: 35,
                    ethicsScore: 30,
                    safetyScore: 15
                },
                {
                    id: 'personalized_treatment',
                    name: 'Tratamientos Personalizados',
                    description: 'Recomienda tratamientos según tu genética',
                    benefits: ['Medicina adaptada a cada persona', 'Mejores resultados'],
                    risks: ['Privacidad de datos genéticos', 'Acceso desigual'],
                    innovationScore: 30,
                    ethicsScore: 35,
                    safetyScore: 18
                },
                {
                    id: 'drug_creation',
                    name: 'Crea Medicinas Nuevas',
                    description: 'Diseña nuevos medicamentos con IA',
                    benefits: ['Cura enfermedades raras', 'Más rápido y barato'],
                    risks: ['Necesita muchas pruebas', 'Efectos secundarios desconocidos'],
                    innovationScore: 40,
                    ethicsScore: 25,
                    safetyScore: 12
                }
            ]
        },
        {
            id: 'energy',
            name: 'Energía',
            icon: '🔋',
            completed: false,
            selectedTech: null,
            technologies: [
                {
                    id: 'smart_solar',
                    name: 'Paneles Solares Inteligentes',
                    description: 'Optimizan energía solar automáticamente',
                    benefits: ['Energía limpia', 'Reduce costos'],
                    risks: ['Depende del clima', 'Inversión inicial alta'],
                    innovationScore: 30,
                    ethicsScore: 38,
                    safetyScore: 19
                },
                {
                    id: 'consumption_prediction',
                    name: 'Predicción de Consumo',
                    description: 'Predice cuánta energía necesitarás',
                    benefits: ['Evita desperdicio', 'Ahorra dinero'],
                    risks: ['Recopila datos de uso personal', 'Privacidad en riesgo'],
                    innovationScore: 28,
                    ethicsScore: 30,
                    safetyScore: 17
                },
                {
                    id: 'auto_grid',
                    name: 'Red Eléctrica Automática',
                    description: 'Distribuye energía sin intervención humana',
                    benefits: ['Eficiencia máxima', 'Sin apagones'],
                    risks: ['Vulnerable a hackeos', 'Fallas catastróficas'],
                    innovationScore: 38,
                    ethicsScore: 28,
                    safetyScore: 10
                }
            ]
        },
        {
            id: 'education',
            name: 'Educación',
            icon: '🎓',
            completed: false,
            selectedTech: null,
            technologies: [
                {
                    id: 'adaptive_tutor',
                    name: 'Tutor IA Personalizado',
                    description: 'Se adapta a tu ritmo de aprendizaje',
                    benefits: ['Aprende a tu velocidad', 'Siempre disponible'],
                    risks: ['¿Qué pasa con tus datos?', 'Reduce interacción humana'],
                    innovationScore: 32,
                    ethicsScore: 32,
                    safetyScore: 16
                },
                {
                    id: 'auto_grading',
                    name: 'IA Califica Tareas',
                    description: 'Evalúa trabajos automáticamente',
                    benefits: ['Feedback instantáneo', 'Ahorra tiempo a profesores'],
                    risks: ['Puede ser injusta', 'No entiende creatividad'],
                    innovationScore: 25,
                    ethicsScore: 28,
                    safetyScore: 18
                },
                {
                    id: 'custom_classes',
                    name: 'Clases Generadas por IA',
                    description: 'Crea lecciones únicas para cada estudiante',
                    benefits: ['Educación totalmente personalizada', 'Muy efectivo'],
                    risks: ['Contenido sin supervisión', 'Sesgo en información'],
                    innovationScore: 36,
                    ethicsScore: 26,
                    safetyScore: 14
                }
            ]
        },
        {
            id: 'transport',
            name: 'Transporte',
            icon: '🚗',
            completed: false,
            selectedTech: null,
            technologies: [
                {
                    id: 'self_driving',
                    name: 'Autos Autónomos',
                    description: 'Conducen solos sin conductor',
                    benefits: ['Menos accidentes', 'Más tiempo libre'],
                    risks: ['Decisiones éticas difíciles', 'Hackeos peligrosos'],
                    innovationScore: 40,
                    ethicsScore: 22,
                    safetyScore: 12
                },
                {
                    id: 'traffic_optimization',
                    name: 'Optimización de Tráfico',
                    description: 'Controla semáforos inteligentemente',
                    benefits: ['Menos congestión', 'Viajes más rápidos'],
                    risks: ['Vigilancia constante', 'Privacidad de ubicación'],
                    innovationScore: 30,
                    ethicsScore: 32,
                    safetyScore: 17
                },
                {
                    id: 'public_transport_ai',
                    name: 'Transporte Público IA',
                    description: 'Rutas dinámicas según demanda',
                    benefits: ['Servicio eficiente', 'Reduce contaminación'],
                    risks: ['Excluye zonas rurales', 'Dependencia tecnológica'],
                    innovationScore: 28,
                    ethicsScore: 36,
                    safetyScore: 18
                }
            ]
        }
    ];

    constructor(private audioService: AudioService) { }

    ngOnInit() { }

    startGame() {
        this.gameStarted = true;
        this.showSectorSelection = true;
        this.currentSectorIndex = 0;
        this.totalInnovation = 0;
        this.totalEthics = 0;
        this.totalSafety = 0;
        this.sectors.forEach(s => {
            s.completed = false;
            s.selectedTech = null;
        });
    }

    selectSector(sector: Sector) {
        this.currentSector = sector;
        this.showSectorSelection = false;
        this.showTechSelection = true;
        this.audioService.playSound('correct');
    }

    selectTechnology(tech: AITechnology) {
        if (!this.currentSector) return;

        this.currentSector.selectedTech = tech;
        this.currentSector.completed = true;

        this.totalInnovation += tech.innovationScore;
        this.totalEthics += tech.ethicsScore;
        this.totalSafety += tech.safetyScore;

        this.audioService.playSound('correct');

        setTimeout(() => {
            this.showTechSelection = false;
            this.currentSectorIndex++;

            if (this.currentSectorIndex >= this.sectors.length) {
                this.calculateFinalScore();
            } else {
                this.showSectorSelection = true;
            }
        }, 1500);
    }

    calculateFinalScore() {
        const maxInnovation = 40;
        const maxEthics = 40;
        const maxSafety = 20;

        const innovationPercent = (this.totalInnovation / (this.sectors.length * 40)) * maxInnovation;
        const ethicsPercent = (this.totalEthics / (this.sectors.length * 40)) * maxEthics;
        const safetyPercent = (this.totalSafety / (this.sectors.length * 20)) * maxSafety;

        this.finalScore = Math.round(innovationPercent + ethicsPercent + safetyPercent);

        if (this.finalScore >= 90) {
            this.finalTitle = 'Guardián del Futuro';
        } else if (this.finalScore >= 70) {
            this.finalTitle = 'Diseñador Responsable';
        } else if (this.finalScore >= 50) {
            this.finalTitle = 'Constructor Novato';
        } else {
            this.finalTitle = 'Ciudad Caótica';
        }

        this.showResults = true;

        if (this.finalScore >= 80) {
            this.audioService.playSound('levelcomplete');
            setTimeout(() => {
                this.levelCompleted = true;
            }, 3000);
        } else {
            this.audioService.playSound('wrong');
        }
    }

    getAvailableSectors(): Sector[] {
        return this.sectors.filter(s => !s.completed);
    }

    finishLevel() {
        this.completed.emit();
    }

    restartGame() {
        this.startGame();
        this.showResults = false;
    }
}
