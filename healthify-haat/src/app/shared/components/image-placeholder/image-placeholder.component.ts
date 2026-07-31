import { Component, Input } from '@angular/core';

export type ImageTone = 'green' | 'terracotta' | 'gold' | 'neutral';

@Component({
  selector: 'app-image-placeholder',
  standalone: true,
  imports: [],
  templateUrl: './image-placeholder.component.html',
  styleUrl: './image-placeholder.component.scss',
})
export class ImagePlaceholderComponent {
  /** Path to the real image once available, e.g. assets/images/hero.jpg */
  @Input() src = '';
  @Input() alt = '';
  @Input() icon = '🌾';
  @Input() tone: ImageTone = 'green';
}
