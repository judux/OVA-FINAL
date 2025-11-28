import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AudioService {
  private sounds: Map<string, HTMLAudioElement> = new Map();

  constructor() {
    this.initializeSounds();
  }

  private initializeSounds(): void {
    const soundIds = ['start', 'click', 'correct', 'incorrect', 'levelcomplete'];
    
    soundIds.forEach(soundId => {
      const audio = new Audio(`/assets/sounds/${soundId}.mp3`);
      audio.preload = 'auto';
      this.sounds.set(soundId, audio);
    });
  }

  playSound(soundId: string): void {
    const audio = this.sounds.get(soundId);
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(error => {
        console.error(`Error playing sound ${soundId}:`, error);
      });
    } else {
      console.warn(`Sound ${soundId} not found`);
    }
  }
}
