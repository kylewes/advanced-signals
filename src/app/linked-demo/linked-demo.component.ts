import { Component, computed, signal } from '@angular/core';
import { FormsModule } from "@angular/forms";

@Component({
  selector: 'app-linked-demo',
  imports: [FormsModule],
  templateUrl: './linked-demo.component.html',
  styleUrl: './linked-demo.component.css'
})
export class LinkedDemoComponent {
// Make a base signal named "priceCents" that stores the true value in cents
priceCents = signal(1499);

// Make a computed view named "price" that shows dollars as a string
price = computed(() => (this.priceCents() / 100).toFixed(2));

// When someone changes the dollars string, convert it back to cents
setPrice(dollars: string) {
  // Turn the input string into a number
  const n = Number(dollars);
  // If it’s not a real number, do nothing
  if (!Number.isFinite(n)) return;
  // Store the rounded cents in priceCents (e.g., 12.99 -> 1299)
  this.priceCents.set(Math.round(n * 100));
}

}
