import { Component, EventEmitter, Output, OnInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AudioService } from '../../../services/audio.service';

interface FallingItem {
  id: number;
  emoji: string;
  type: 'spam' | 'email';
  x: number; // percentage
  y: number; // percentage
  speed: number;
  rotation: number;
  isCut: boolean;
}

@Component({
  selector: 'app-game-level-3',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './game-level-3.component.html',
  styleUrls: ['./game-level-3.component.css']
})
export class GameLevel3Component implements OnInit, OnDestroy {
  @Output() completed = new EventEmitter<void>();
  @ViewChild('gameArea') gameArea!: ElementRef;

  score = 0;
  targetScore = 100; // Points needed to win
  timeLeft = 60;
  gameActive = false;
  levelCompleted = false;
  gameLoopId: any;
  spawnLoopId: any;

  items: FallingItem[] = [];
  nextId = 0;

  // Game configuration
  spamEmojis = ['💰', '🎰', '💊', '🦠', '🔞'];
  emailEmojis = ['📧', '📨', '📝', '📅', '📎'];

  constructor(private audioService: AudioService) { }

  ngOnInit() {
    // Game starts when user clicks "Start"
  }

  ngOnDestroy() {
    this.stopGame();
  }

  startGame() {
    this.gameActive = true;
    this.score = 0;
    this.timeLeft = 60;
    this.items = [];
    this.levelCompleted = false;

    this.startGameLoop();
    this.startSpawnLoop();
    this.startTimer();
  }

  stopGame() {
    this.gameActive = false;
    clearInterval(this.gameLoopId);
    clearInterval(this.spawnLoopId);
  }

  startTimer() {
    const timer = setInterval(() => {
      if (!this.gameActive) {
        clearInterval(timer);
        return;
      }

      this.timeLeft--;

      if (this.timeLeft <= 0) {
        this.stopGame();
        // Handle game over (time out) - for now just reset or show message
        if (this.score < this.targetScore) {
          // Ideally show "Try Again" message
          this.gameActive = false;
        }
      }
    }, 1000);
  }

  startGameLoop() {
    this.gameLoopId = setInterval(() => {
      this.updateItems();
    }, 50); // 20fps update
  }

  startSpawnLoop() {
    this.spawnLoopId = setInterval(() => {
      this.spawnItem();
    }, 600); // Spawn every 0.6 seconds (faster!)
  }

  spawnItem() {
    const isSpam = Math.random() > 0.35; // 65% chance of spam (more distractors)
    const type = isSpam ? 'spam' : 'email';
    const emoji = isSpam
      ? this.spamEmojis[Math.floor(Math.random() * this.spamEmojis.length)]
      : this.emailEmojis[Math.floor(Math.random() * this.emailEmojis.length)];

    const newItem: FallingItem = {
      id: this.nextId++,
      emoji,
      type,
      x: Math.random() * 80 + 10, // Random X between 10% and 90%
      y: -10, // Start above screen
      speed: Math.random() * 0.8 + 0.8, // Random speed (faster: 0.8-1.6)
      rotation: Math.random() * 360,
      isCut: false
    };

    this.items.push(newItem);
  }

  updateItems() {
    // Move items down
    this.items.forEach(item => {
      item.y += item.speed;
      item.rotation += 2;
    });

    // Remove items that fell off screen
    this.items = this.items.filter(item => item.y < 110);
  }

  onItemClick(item: FallingItem) {
    if (item.isCut || !this.gameActive) return;

    item.isCut = true;

    if (item.type === 'spam') {
      // Correct!
      this.score += 10;
      this.audioService.playSound('correct');
      this.checkWinCondition();
    } else {
      // Wrong!
      this.score = Math.max(0, this.score - 5);
      this.audioService.playSound('wrong');
    }

    // Remove item after animation
    setTimeout(() => {
      this.items = this.items.filter(i => i.id !== item.id);
    }, 300);
  }

  checkWinCondition() {
    if (this.score >= this.targetScore) {
      this.levelCompleted = true;
      this.stopGame();
      this.audioService.playSound('levelcomplete');
    }
  }

  finishLevel() {
    this.completed.emit();
  }
}
