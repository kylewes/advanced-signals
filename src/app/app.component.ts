import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SignalCounterComponent } from "./signal-counter/signal-counter.component";
import { ComputedDemoComponent } from "./computed-demo/computed-demo.component";
import { LinkedDemoComponent } from "./linked-demo/linked-demo.component";
import { ResourceDemoComponent } from "./resource-demo/resource-demo.component";
import { InputCardComponent } from "./input-card/input-card.component";
import { NameInputComponent } from "./name-input/name-input.component";
import { HighlightDemoComponent } from './highlight-demo/highlight-demo.component';
import { QueryDemoComponent } from "./query-demo/query-demo.component";
import { EffectDemoComponent } from "./effect-demo/effect-demo.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SignalCounterComponent, ComputedDemoComponent, LinkedDemoComponent, ResourceDemoComponent, InputCardComponent, NameInputComponent, HighlightDemoComponent, QueryDemoComponent, EffectDemoComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'advanced-signals';

  name = signal("");
}
