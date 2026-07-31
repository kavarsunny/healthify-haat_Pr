import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-coming-soon',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './coming-soon.component.html',
  styleUrl: './coming-soon.component.scss',
})
export class ComingSoonComponent {
  @Input() eyebrow = 'Coming Soon';
  @Input() title = 'This page is on its way';
  @Input() description =
    'We are putting together this section with the same care we put into everything else. Check back soon.';
}
