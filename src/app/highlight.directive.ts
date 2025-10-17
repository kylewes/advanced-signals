import { Directive, effect, ElementRef, input } from '@angular/core';

@Directive({
  selector: '[appHighlight]'
})
export class HighlightDirective {
color = input('yellow', { alias: 'appHighlight' });

// The constructor gives us access to the host element via ElementRef
constructor(private el: ElementRef) {
  // Set up a reactive effect that runs whenever color() changes
  effect(() => {
    // Apply the current color to the host element's background
    (this.el.nativeElement as HTMLElement).style.backgroundColor = this.color();
  });
}

}
