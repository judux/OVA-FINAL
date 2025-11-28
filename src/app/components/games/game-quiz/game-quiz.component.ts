import { Component, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AudioService } from '../../../services/audio.service';

interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: string;
  selectedAnswer?: string;
}

@Component({
  selector: 'app-game-quiz',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './game-quiz.component.html',
  styleUrls: ['./game-quiz.component.css']
})
export class GameQuizComponent implements OnInit {
  @Output() completed = new EventEmitter<void>();

  questions: Question[] = [
    {
      id: 1,
      text: '¿Qué es Machine Learning?',
      options: ['Un tipo de software', 'La capacidad de aprender de datos', 'Una programación manual', 'Un videojuego'],
      correctAnswer: 'La capacidad de aprender de datos'
    },
    {
      id: 2,
      text: '¿Cuál es el componente más importante para ML?',
      options: ['CPU rápida', 'Mucho almacenamiento', 'Datos de calidad', 'Pantalla grande'],
      correctAnswer: 'Datos de calidad'
    },
    {
      id: 3,
      text: '¿Qué hace una Red Neuronal?',
      options: ['Navegar internet', 'Imitaría neuronas del cerebro para aprender', 'Proteger datos', 'Reproducir música'],
      correctAnswer: 'Imitaría neuronas del cerebro para aprender'
    },
    {
      id: 4,
      text: '¿En cuál de estas aplicaciones se usa ML?',
      options: ['Calculadora básica', 'Editor de texto simple', 'Netflix recomendando películas', 'Linterna del teléfono'],
      correctAnswer: 'Netflix recomendando películas'
    },
    {
      id: 5,
      text: '¿Cuál es el futuro de ML?',
      options: ['Desaparecer', 'Ser menos importante', 'Revolucionar más industrias', 'Permanecer igual'],
      correctAnswer: 'Revolucionar más industrias'
    }
  ];

  currentQuestionIndex = 0;
  score = 0;
  showResults = false;
  quizCompleted = false;

  constructor(private audioService: AudioService) {}

  ngOnInit(): void {}

  selectAnswer(answer: string): void {
    const question = this.questions[this.currentQuestionIndex];
    question.selectedAnswer = answer;

    if (answer === question.correctAnswer) {
      this.score++;
      this.audioService.playSound('correct');
    } else {
      this.audioService.playSound('incorrect');
    }

    setTimeout(() => {
      this.nextQuestion();
    }, 1000);
  }

  nextQuestion(): void {
    if (this.currentQuestionIndex < this.questions.length - 1) {
      this.currentQuestionIndex++;
    } else {
      this.showResults = true;
      this.quizCompleted = true;
      
      if (this.score >= 4) {
        setTimeout(() => {
          this.audioService.playSound('levelcomplete');
          this.completed.emit();
        }, 1500);
      }
    }
  }

  resetQuiz(): void {
    this.currentQuestionIndex = 0;
    this.score = 0;
    this.showResults = false;
    this.quizCompleted = false;
    
    this.questions.forEach(question => {
      question.selectedAnswer = undefined;
    });
  }

  getScorePercentage(): number {
    return Math.round((this.score / this.questions.length) * 100);
  }

  isAnswerCorrect(answer: string): boolean {
    return answer === this.questions[this.currentQuestionIndex].correctAnswer;
  }
}
