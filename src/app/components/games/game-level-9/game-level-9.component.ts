import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AudioService } from '../../../services/audio.service';

interface Question {
    id: number;
    category: string;
    question: string;
    options: { label: string; text: string; isCorrect: boolean; explanation: string }[];
    answered: boolean;
    selectedAnswer: string | null;
    score: number;
}

@Component({
    selector: 'app-game-level-9',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './game-level-9.component.html',
    styleUrls: ['./game-level-9.component.css']
})
export class GameLevel9Component implements OnInit {
    @Output() completed = new EventEmitter<void>();

    gameStarted = false;
    levelCompleted = false;
    showQuestion = false;
    showResults = false;
    showFeedback = false;

    currentQuestionIndex = 0;
    currentQuestion: Question | null = null;
    totalScore = 0;
    maxScore = 100;
    targetScore = 80;
    feedbackMessage = '';
    feedbackCorrect = false;

    questions: Question[] = [
        {
            id: 1,
            category: '¿Qué es Machine Learning?',
            question: 'María usa una app que le recomienda canciones según lo que escucha. ¿Por qué esto es Machine Learning?',
            options: [
                {
                    label: 'A',
                    text: 'Porque la app tiene muchas canciones guardadas',
                    isCorrect: false,
                    explanation: 'Incorrecto. Tener muchas canciones no significa que aprenda de tus gustos.'
                },
                {
                    label: 'B',
                    text: 'Porque la app aprende de tus gustos y mejora sus recomendaciones',
                    isCorrect: true,
                    explanation: '¡Correcto! ML aprende de datos (tus gustos) y mejora con el tiempo.'
                },
                {
                    label: 'C',
                    text: 'Porque la app reproduce música automáticamente',
                    isCorrect: false,
                    explanation: 'Incorrecto. Reproducir automáticamente es solo automatización, no aprendizaje.'
                }
            ],
            answered: false,
            selectedAnswer: null,
            score: 0
        },
        {
            id: 2,
            category: 'ML en tu Vida',
            question: 'Tu teléfono desbloquea con tu cara incluso si cambias de peinado. ¿Qué característica de ML permite esto?',
            options: [
                {
                    label: 'A',
                    text: 'El teléfono guarda fotos de todos los peinados posibles',
                    isCorrect: false,
                    explanation: 'Incorrecto. Sería imposible guardar todas las combinaciones.'
                },
                {
                    label: 'B',
                    text: 'El teléfono aprende las características únicas de tu rostro, no solo tu peinado',
                    isCorrect: true,
                    explanation: '¡Correcto! ML identifica patrones profundos (forma de ojos, nariz) que no cambian con el peinado.'
                },
                {
                    label: 'C',
                    text: 'El teléfono compara tu foto actual con la primera foto que tomaste',
                    isCorrect: false,
                    explanation: 'Incorrecto. Una simple comparación fallaría con cambios de apariencia.'
                }
            ],
            answered: false,
            selectedAnswer: null,
            score: 0
        },
        {
            id: 3,
            category: 'Componentes de ML',
            question: 'Un modelo de ML predice si lloverá mañana. ¿Qué necesita PRIMERO para funcionar?',
            options: [
                {
                    label: 'A',
                    text: 'Datos históricos del clima (temperatura, humedad, presión)',
                    isCorrect: true,
                    explanation: '¡Correcto! Los datos son el primer paso. Sin datos históricos, el modelo no puede aprender patrones.'
                },
                {
                    label: 'B',
                    text: 'Una computadora muy potente para hacer cálculos rápidos',
                    isCorrect: false,
                    explanation: 'Incorrecto. Aunque ayuda, sin datos no hay nada que calcular.'
                },
                {
                    label: 'C',
                    text: 'Un algoritmo que ya sepa predecir el clima perfectamente',
                    isCorrect: false,
                    explanation: 'Incorrecto. El algoritmo aprende de los datos, no viene pre-programado con predicciones.'
                }
            ],
            answered: false,
            selectedAnswer: null,
            score: 0
        },
        {
            id: 4,
            category: 'Reconocimiento de Imágenes',
            question: 'Una IA médica detecta tumores en radiografías. ¿Qué problema podría tener si solo se entrenó con datos de adultos?',
            options: [
                {
                    label: 'A',
                    text: 'Funcionaría igual de bien en niños porque los tumores son iguales',
                    isCorrect: false,
                    explanation: 'Incorrecto. Los cuerpos de niños y adultos son diferentes, la IA podría fallar.'
                },
                {
                    label: 'B',
                    text: 'Podría no detectar bien tumores en niños porque sus cuerpos son diferentes',
                    isCorrect: true,
                    explanation: '¡Correcto! Este es un problema de sesgo en datos. La IA solo aprende de lo que ve en entrenamiento.'
                },
                {
                    label: 'C',
                    text: 'No importa, la IA es inteligente y se adapta sola a cualquier edad',
                    isCorrect: false,
                    explanation: 'Incorrecto. La IA no "piensa" como humanos, solo reconoce patrones que vio antes.'
                }
            ],
            answered: false,
            selectedAnswer: null,
            score: 0
        },
        {
            id: 5,
            category: 'Predicción y Decisiones',
            question: 'Una tienda usa ML para predecir ventas. Los datos muestran: Lun=100, Mar=110, Mié=120, Jue=130. ¿Qué debería predecir para el viernes?',
            options: [
                {
                    label: 'A',
                    text: 'Exactamente 140, porque sigue el patrón +10 cada día',
                    isCorrect: false,
                    explanation: 'Incorrecto. ML no asume patrones perfectos. Podría ser ~140 pero con incertidumbre.'
                },
                {
                    label: 'B',
                    text: 'Alrededor de 140, pero podría variar porque los datos reales tienen ruido',
                    isCorrect: true,
                    explanation: '¡Correcto! ML predice tendencias pero reconoce que hay variabilidad en datos reales.'
                },
                {
                    label: 'C',
                    text: '100, porque los viernes la gente no compra',
                    isCorrect: false,
                    explanation: 'Incorrecto. No hay evidencia de eso en los datos. ML se basa en patrones observados.'
                }
            ],
            answered: false,
            selectedAnswer: null,
            score: 0
        },
        {
            id: 6,
            category: 'Calidad de Datos',
            question: 'Tienes datos de edades: 12, 15, 13, 200, 14, 11. ¿Qué deberías hacer con el valor "200"?',
            options: [
                {
                    label: 'A',
                    text: 'Dejarlo porque podría ser real, tal vez alguien muy viejo',
                    isCorrect: false,
                    explanation: 'Incorrecto. En un contexto escolar, 200 años es claramente un error.'
                },
                {
                    label: 'B',
                    text: 'Eliminarlo o corregirlo porque es un outlier imposible en este contexto',
                    isCorrect: true,
                    explanation: '¡Correcto! Los outliers imposibles deben limpiarse para no confundir al modelo.'
                },
                {
                    label: 'C',
                    text: 'Cambiarlo por el promedio de todos los datos (incluido el 200)',
                    isCorrect: false,
                    explanation: 'Incorrecto. Incluir el 200 en el promedio contaminaría el resultado.'
                }
            ],
            answered: false,
            selectedAnswer: null,
            score: 0
        },
        {
            id: 7,
            category: 'Futuro y Ética de la IA',
            question: 'Una escuela quiere usar IA para predecir qué estudiantes necesitan ayuda extra. ¿Cuál es la forma MÁS ética de hacerlo?',
            options: [
                {
                    label: 'A',
                    text: 'Usar solo las calificaciones pasadas para predecir quién fallará',
                    isCorrect: false,
                    explanation: 'Incorrecto. Esto podría crear profecías autocumplidas y no considera otros factores.'
                },
                {
                    label: 'B',
                    text: 'Usar múltiples datos (asistencia, participación, tareas) y ofrecer ayuda a todos los identificados',
                    isCorrect: true,
                    explanation: '¡Correcto! Usar datos diversos y ofrecer apoyo (no castigo) es ético y justo.'
                },
                {
                    label: 'C',
                    text: 'No decirle a nadie que se usa IA para mantenerlo secreto',
                    isCorrect: false,
                    explanation: 'Incorrecto. La transparencia es clave en IA ética. Los estudiantes deben saber.'
                }
            ],
            answered: false,
            selectedAnswer: null,
            score: 0
        },
        {
            id: 8,
            category: 'Entrenamiento y Aprendizaje',
            question: 'Un modelo de ML clasifica fotos de perros y gatos. Al principio acierta 50%, después de entrenar acierta 95%. ¿Qué pasó?',
            options: [
                {
                    label: 'A',
                    text: 'El modelo se volvió más inteligente y ahora "entiende" qué es un perro',
                    isCorrect: false,
                    explanation: 'Incorrecto. El modelo no "entiende", solo encuentra patrones matemáticos.'
                },
                {
                    label: 'B',
                    text: 'El modelo ajustó sus parámetros internos para reconocer mejor los patrones en las imágenes',
                    isCorrect: true,
                    explanation: '¡Correcto! El entrenamiento ajusta pesos matemáticos, no crea "entendimiento" real.'
                },
                {
                    label: 'C',
                    text: 'El modelo memorizó todas las fotos de entrenamiento',
                    isCorrect: false,
                    explanation: 'Incorrecto. Memorizar sería malo (overfitting). El modelo debe generalizar patrones.'
                }
            ],
            answered: false,
            selectedAnswer: null,
            score: 0
        },
        {
            id: 9,
            category: 'Aplicaciones Reales',
            question: 'YouTube te recomienda videos. A veces te muestra cosas que nunca has visto pero que te terminan gustando. ¿Cómo lo hace?',
            options: [
                {
                    label: 'A',
                    text: 'Adivina al azar y espera que te guste',
                    isCorrect: false,
                    explanation: 'Incorrecto. Las recomendaciones son calculadas, no aleatorias.'
                },
                {
                    label: 'B',
                    text: 'Encuentra personas con gustos similares a los tuyos y te recomienda lo que a ellos les gustó',
                    isCorrect: true,
                    explanation: '¡Correcto! Esto se llama "filtrado colaborativo". ML encuentra patrones entre usuarios similares.'
                },
                {
                    label: 'C',
                    text: 'Te muestra solo videos populares que todos ven',
                    isCorrect: false,
                    explanation: 'Incorrecto. Eso no sería personalizado. ML adapta recomendaciones a cada usuario.'
                }
            ],
            answered: false,
            selectedAnswer: null,
            score: 0
        },
        {
            id: 10,
            category: 'Limitaciones de ML',
            question: 'Un modelo de ML predice el clima con 80% de precisión. ¿Qué significa esto?',
            options: [
                {
                    label: 'A',
                    text: 'El modelo está roto porque no llega al 100%',
                    isCorrect: false,
                    explanation: 'Incorrecto. 100% es casi imposible en problemas complejos. 80% es muy bueno.'
                },
                {
                    label: 'B',
                    text: 'El modelo acierta 8 de cada 10 veces, pero no es perfecto porque el clima es complejo',
                    isCorrect: true,
                    explanation: '¡Correcto! ML tiene limitaciones. Algunos problemas son inherentemente difíciles de predecir.'
                },
                {
                    label: 'C',
                    text: 'El modelo necesita más datos para llegar al 100% siempre',
                    isCorrect: false,
                    explanation: 'Incorrecto. Más datos ayudan, pero algunos problemas tienen incertidumbre irreducible.'
                }
            ],
            answered: false,
            selectedAnswer: null,
            score: 0
        }
    ];

    constructor(private audioService: AudioService) { }

    ngOnInit() { }

    startGame() {
        this.gameStarted = true;
        this.currentQuestionIndex = 0;
        this.totalScore = 0;
        this.questions.forEach(q => {
            q.answered = false;
            q.selectedAnswer = null;
            q.score = 0;
        });
        this.showNextQuestion();
    }

    showNextQuestion() {
        if (this.currentQuestionIndex < this.questions.length) {
            this.currentQuestion = this.questions[this.currentQuestionIndex];
            this.showQuestion = true;
            this.showFeedback = false;
        } else {
            this.showFinalResults();
        }
    }

    selectAnswer(option: any) {
        if (!this.currentQuestion || this.currentQuestion.answered) return;

        this.currentQuestion.selectedAnswer = option.label;
        this.currentQuestion.answered = true;

        if (option.isCorrect) {
            this.currentQuestion.score = 10;
            this.totalScore += 10;
            this.feedbackCorrect = true;
            this.audioService.playSound('correct');
        } else {
            this.currentQuestion.score = 0;
            this.feedbackCorrect = false;
            this.audioService.playSound('wrong');
        }

        this.feedbackMessage = option.explanation;
        this.showFeedback = true;

        setTimeout(() => {
            this.showQuestion = false;
            this.currentQuestionIndex++;
            setTimeout(() => {
                this.showNextQuestion();
            }, 300);
        }, 3000);
    }

    showFinalResults() {
        this.showResults = true;

        if (this.totalScore >= this.targetScore) {
            this.audioService.playSound('levelcomplete');
            setTimeout(() => {
                this.levelCompleted = true;
            }, 3000);
        } else {
            this.audioService.playSound('wrong');
        }
    }

    getTitle(): string {
        if (this.totalScore >= 80) return 'Experto en Machine Learning Junior';
        if (this.totalScore >= 60) return 'Aprendiz Destacado';
        return 'Estudiante en Progreso';
    }

    getProgressPercentage(): number {
        return (this.currentQuestionIndex / this.questions.length) * 100;
    }

    finishLevel() {
        this.completed.emit();
    }

    restartExam() {
        this.startGame();
        this.showResults = false;
        this.levelCompleted = false;
    }
}
