import { Component } from '@angular/core';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page {
  inputDisplay = '';
  answerDisplay = '';
  inputFontSize = '2.2rem';
  answerFontSize = '3.5rem';
  private current = '';
  private operator = '';
  private operand = '';

  updateFontSizes() {
    // Shrink font size as input grows
    const baseInput = 2.2;
    const baseAnswer = 3.5;
    const minInput = 1.1;
    const minAnswer = 1.5;
    const inputLen = this.inputDisplay.length;
    const answerLen = this.answerDisplay.length;
    this.inputFontSize = `${Math.max(minInput, baseInput - 0.07 * Math.max(0, inputLen - 10))}rem`;
    this.answerFontSize = `${Math.max(minAnswer, baseAnswer - 0.09 * Math.max(0, answerLen - 8))}rem`;
  }

  onButtonClick(value: string) {
    if (value === 'C') {
      this.inputDisplay = '';
      this.answerDisplay = '';
      this.current = '';
      this.operator = '';
      this.operand = '';
      this.updateFontSizes();
      return;
    }
    if (value === 'DEL') {
      if (this.inputDisplay.length > 0) {
        this.inputDisplay = this.inputDisplay.slice(0, -1);
        this.updateFontSizes();
        this.answerDisplay = this.calculateInstant(this.inputDisplay);
      }
      return;
    }
    if (value === '%') {
      // Not supported in instant calculation, just append
      this.inputDisplay += '%';
      this.updateFontSizes();
      this.answerDisplay = this.calculateInstant(this.inputDisplay);
      return;
    }
    if (["+", "-", "*", "/"].includes(value)) {
      this.inputDisplay += ' ' + value + ' ';
      this.updateFontSizes();
      this.answerDisplay = this.calculateInstant(this.inputDisplay);
      return;
    }
    if (value === '=') {
      // Do nothing, answer is always shown instantly
      return;
    }
    // Number or dot
    this.inputDisplay += value;
    this.updateFontSizes();
    this.answerDisplay = this.calculateInstant(this.inputDisplay);
  }

  // Evaluate the input string and return the result as string, or '' if invalid
  calculateInstant(input: string): string {
    try {
      // Only allow numbers, spaces, operators, dot
      const safe = input.replace(/[^0-9+\-*/. ]/g, '');
      // Replace multiple spaces
      const expr = safe.replace(/\s+/g, '');
      if (!expr || /[+\-*/.]$/.test(expr)) return '';
      // eslint-disable-next-line no-eval
      const result = eval(expr);
      if (typeof result === 'number' && isFinite(result)) {
        return result.toString();
      }
      return '';
    } catch {
      return '';
    }
  }
}
