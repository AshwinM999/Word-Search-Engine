import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {


  title = 'Word Match Engine';


  readonly words = [
    'Angular',
    'React',
    'Java',
    'Node',
    'Express',
    'MongoDB',
    'JavaScript',
    'TypeScript'
  ];


  readonly availableCharacters =
    this.words.join('').toLowerCase();


  userInput = '';

  score = 0;

  percentage = 0;

  progressWidth = 0;

  scoreAnimation = false;


  highlightedCharacters:
    {
      char: string;
      matched: boolean;
    }[] = [];

  calculateScore(): void {

    let matchedCount = 0;

    let totalCharacters = 0;

    this.highlightedCharacters = [];

    for (const character of this.userInput) {

      if (character.trim() === '') {

        this.highlightedCharacters.push({

          char: '␠',

          matched: false

        });

        continue;

      }

      totalCharacters++;

      const isMatched =
        this.availableCharacters.includes(
          character.toLowerCase()
        );

      if (isMatched) {

        matchedCount++;

      }

      this.highlightedCharacters.push({

        char: character,

        matched: isMatched

      });

    }

    this.score = matchedCount;

    if (totalCharacters === 0) {

      this.percentage = 0;

    } else {

      this.percentage = Math.round(

        (matchedCount / totalCharacters) * 100

      );

    }

    this.progressWidth = this.percentage;

    this.animateScore();

  }

  animateScore(): void {

    this.scoreAnimation = false;

    setTimeout(() => {

      this.scoreAnimation = true;

    }, 10);

  }

}