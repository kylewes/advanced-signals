import { Component, input } from '@angular/core';

@Component({
  selector: 'app-input-card',
  imports: [],
  templateUrl: './input-card.component.html',
  styleUrl: './input-card.component.css'
})
export class InputCardComponent {
  title = input('Untitled');

  subtitle = input("");
}
