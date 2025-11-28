import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { LevelService } from '../../services/level.service';
import { ProgressService } from '../../services/progress.service';
import { AudioService } from '../../services/audio.service';
import { GameService } from '../../services/game.service';
import { Level } from '../../models/level.model';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GameLevel1Component } from '../games/game-level-1/game-level-1.component';
import { GameLevel2Component } from '../games/game-level-2/game-level-2.component';
import { GameLevel3Component } from '../games/game-level-3/game-level-3.component';
import { GameLevel4Component } from '../games/game-level-4/game-level-4.component';
import { GameLevel6Component } from '../games/game-level-6/game-level-6.component';
import { GameLevel7Component } from '../games/game-level-7/game-level-7.component';
import { GameLevel8Component } from '../games/game-level-8/game-level-8.component';
import { GameLevel9Component } from '../games/game-level-9/game-level-9.component';
import { GameClassificationComponent } from '../games/game-classification/game-classification.component';
import { GameQuizComponent } from '../games/game-quiz/game-quiz.component';
import { GameTrueFalseComponent } from '../games/game-true-false/game-true-false.component';
import { GameMatchingComponent } from '../games/game-matching/game-matching.component';
import { GameFindDifferentComponent } from '../games/game-find-different/game-find-different.component';

@Component({
  selector: 'app-content',
  standalone: true,
  imports: [
    CommonModule,
    GameLevel1Component,
    GameLevel2Component,
    GameLevel3Component,
    GameLevel4Component,
    GameLevel6Component,
    GameLevel7Component,
    GameLevel8Component,
    GameLevel9Component,
    GameClassificationComponent,
    GameQuizComponent,
    GameTrueFalseComponent,
    GameMatchingComponent,
    GameFindDifferentComponent
  ],
  templateUrl: './content.component.html',
  styleUrls: ['./content.component.css']
})
export class ContentComponent implements OnInit, OnDestroy {
  level: Level | undefined;
  levelId: number | undefined;
  safeContent: SafeHtml = '';
  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private levelService: LevelService,
    private progressService: ProgressService,
    private audioService: AudioService,
    private gameService: GameService,
    private sanitizer: DomSanitizer
  ) { }

  ngOnInit(): void {
    this.route.params
      .pipe(takeUntil(this.destroy$))
      .subscribe(params => {
        this.levelId = parseInt(params['id'], 10);
        this.level = this.levelService.getLevelContent(this.levelId);
        if (this.level) {
          this.safeContent = this.sanitizer.bypassSecurityTrustHtml(this.level.content);
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  goBack(): void {
    this.audioService.playSound('click');
    this.router.navigate(['/levels']);
  }

  onGameComplete(): void {
    if (this.levelId !== undefined) {
      this.audioService.playSound('levelcomplete');
      // Skip level 5 (removed), so level 4 unlocks level 6
      let nextLevel = this.levelId + 1;
      if (this.levelId === 4) {
        nextLevel = 6; // Skip from 4 to 6
      }
      this.progressService.unlockLevel(nextLevel);

      setTimeout(() => {
        this.router.navigate(['/levels']);
      }, 800);
    }
  }

  getTrueFalseQuestions(levelId: number): any[] {
    const questionsMap: { [key: number]: any[] } = {
      1: [
        { question: 'Machine Learning es un tipo de Inteligencia Artificial', answer: true },
        { question: 'Las máquinas necesitan programación explícita para todas sus acciones', answer: false },
        { question: 'Machine Learning permite a las máquinas aprender de datos', answer: true },
        { question: 'El Machine Learning es una ciencia exacta sin errores', answer: false },
        { question: 'Los algoritmos de ML pueden mejorar con la experiencia', answer: true }
      ],
      2: [
        { question: 'Netflix usa Machine Learning para recomendaciones personalizadas', answer: true },
        { question: 'Solo los teléfonos inteligentes usan Machine Learning', answer: false },
        { question: 'Los asistentes de voz como Alexa usan Machine Learning', answer: true },
        { question: 'El Machine Learning no se usa en medicina', answer: false },
        { question: 'Los autos autónomos utilizan Machine Learning', answer: true }
      ],
      4: [
        { question: 'La GPU es mejor que la CPU para entrenar modelos de Machine Learning', answer: true },
        { question: 'La RAM es almacenamiento permanente', answer: false },
        { question: 'El hardware potente acelera el entrenamiento de modelos', answer: true },
        { question: 'Cualquier computadora puede entrenar modelos complejos eficientemente', answer: false },
        { question: 'Los procesadores especializados mejoran el rendimiento de ML', answer: true }
      ],
      5: [
        { question: 'Las imágenes están hechas de píxeles', answer: true },
        { question: 'El Machine Learning no puede reconocer caras', answer: false },
        { question: 'Las redes neuronales convolucionales son útiles para visión por computadora', answer: true },
        { question: 'Todas las imágenes tienen la misma cantidad de píxeles', answer: false },
        { question: 'El Machine Learning puede detectar objetos en imágenes', answer: true }
      ],
      6: [
        { question: 'Machine Learning puede predecir tendencias futuras', answer: true },
        { question: 'Los modelos necesitan datos perfectos sin errores', answer: false },
        { question: 'Las predicciones de ML siempre son 100% precisas', answer: false },
        { question: 'Machine Learning puede pronosticar el clima', answer: true },
        { question: 'Los datos limpios mejoran la calidad de las predicciones', answer: true }
      ],
      8: [
        { question: 'Deep Learning es un tipo de Machine Learning', answer: true },
        { question: 'Inteligencia Artificial y Machine Learning son exactamente lo mismo', answer: false },
        { question: 'Las redes neuronales profundas tienen muchas capas', answer: true },
        { question: 'Machine Learning es más antiguo que Deep Learning', answer: true },
        { question: 'El futuro no incluirá más avances en Machine Learning', answer: false }
      ],
      10: [
        { question: 'Machine Learning puede resolver cualquier problema', answer: false },
        { question: 'Los datos son el combustible del Machine Learning', answer: true },
        { question: 'Las máquinas pueden aprender patrones de datos automáticamente', answer: true },
        { question: 'Machine Learning está presente en la mayoría de aplicaciones modernas', answer: true },
        { question: 'El Machine Learning continuará siendo importante en el futuro', answer: true },
        { question: 'Cualquier cantidad de datos es suficiente para entrenar un modelo', answer: false },
        { question: 'La evaluación de modelos es opcional en Machine Learning', answer: false },
        { question: 'Los algoritmos de ML pueden tener sesgos si los datos están sesgados', answer: true }
      ]
    };

    return questionsMap[levelId] || [];
  }
}

