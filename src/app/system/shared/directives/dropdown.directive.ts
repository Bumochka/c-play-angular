import { Directive, signal } from '@angular/core';

@Directive({
  selector: '[cplayDropdown]',
  host: {
    '[class.open]': 'isOpen()',
    '(click)': 'toggle()',
  },
})
export class DropdownDirective {
  isOpen = signal(false);

  toggle(): void {
    this.isOpen.update((val) => !val);
  }
}
