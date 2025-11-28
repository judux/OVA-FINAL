import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AudioService } from '../../services/audio.service';
import gsap from 'gsap';

@Component({
  selector: 'app-intro',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './intro.component.html',
  styleUrls: ['./intro.component.css']
})
export class IntroComponent implements OnInit {
  public imageSrc = '';
  public imageError = false;
  private triedAlternate = false;
  constructor(
    private router: Router,
    private audioService: AudioService
  ) {}

  ngOnInit(): void {
    // set absolute image URL to avoid relative-path 404s
    try {
      // Build copies `src/assets/images` into `/images/` at output root.
      // Try the output path first, then fall back to `/assets/images/...` if needed.
      this.imageSrc = `${window.location.origin}/images/Escudo_Udenar.png`;
    } catch (e) {
      // fallback if window not available
      this.imageSrc = '/images/Escudo_Udenar.png';
    }

    // Don't autoplay sounds before user interaction to avoid browser errors
    // this.audioService.playSound('start');

    this.playIntroAnimation();
  }

  onImageError(): void {
    // If first path failed, try the alternate assets path once.
    if (!this.triedAlternate) {
      this.triedAlternate = true;
      // Try the other common output path
      this.imageSrc = `${window.location.origin}/assets/images/Escudo_Udenar.png`;
      return;
    }

    this.imageError = true;
    console.error('Image load failed for', this.imageSrc);
  }

  private playIntroAnimation(): void {
    const tl = gsap.timeline();

    // Animate the big OVA overlay in
    tl.from('#ova-text', {
      duration: 0.8,
      opacity: 0,
      scale: 0.6,
      ease: 'back.out(1.4)'
    })
    .to('#ova-text', {
      duration: 0.8,
      opacity: 1,
      scale: 1,
      ease: 'power2.out',
      delay: 0.8
    })

    // Hold for a moment then fade the overlay out and reveal content
    .to('#ova-overlay', {
      duration: 0.6,
      opacity: 0,
      pointerEvents: 'none',
      onComplete: () => {
        const overlay = document.getElementById('ova-overlay');
        if (overlay && overlay.parentNode) {
          overlay.parentNode.removeChild(overlay);
        }
      }
    }, '+=0.5')

    .to('.content-inner', {
      duration: 0.6,
      opacity: 1,
      visibility: 'visible',
      y: 0,
      ease: 'power2.out',
      onStart: () => {
        const el = document.querySelector('.content-inner');
        if (el) el.classList.add('visible');
      }
    }, '-=0.2');
  }

  startGame(): void {
    this.router.navigate(['/levels']);
  }
}
