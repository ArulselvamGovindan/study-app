  // ...existing code...
import { Component } from '@angular/core';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false,
})
export class Tab2Page {
  minutes = 0;
  seconds = 0;
  running = false;
  elapsedSeconds = 0;

  private timerInterval: any;

  constructor() {
    this.resetTimer();
  }

  get isDarkMode(): boolean {
    return document.body.classList.contains('dark');
  }

  startTimer() {
    if (this.running) return;
    this.running = true;
    this.timerInterval = setInterval(() => {
      this.elapsedSeconds++;
      this.minutes = Math.floor(this.elapsedSeconds / 60);
      this.seconds = this.elapsedSeconds % 60;
    }, 1000);
  }

  pauseTimer() {
    this.running = false;
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }
  }

  resetTimer() {
    this.pauseTimer();
    this.elapsedSeconds = 0;
    this.minutes = 0;
    this.seconds = 0;
  }
}