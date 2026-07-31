import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FeatureCardComponent } from '../../shared/components/feature-card/feature-card.component';
import { ImagePlaceholderComponent } from '../../shared/components/image-placeholder/image-placeholder.component';

interface HomeFeature {
  icon: string;
  title: string;
  description: string;
  tone: 'green' | 'terracotta' | 'gold' | 'clay';
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, FeatureCardComponent, ImagePlaceholderComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  readonly features: HomeFeature[] = [
    {
      icon: '🌱',
      title: 'Nourishing Lives',
      description: 'Promoting natural and balanced living for long-term well-being.',
      tone: 'green',
    },
    {
      icon: '🤝',
      title: 'Strengthening Communities',
      description: 'Empowering communities through awareness, support and togetherness.',
      tone: 'terracotta',
    },
    {
      icon: '🧘',
      title: 'Inspiring Wellness',
      description: 'Encouraging healthy habits for a fitter, happier and healthier life.',
      tone: 'green',
    },
    {
      icon: '🎯',
      title: 'Creating Impact',
      description: 'Working towards a sustainable and healthier future for all.',
      tone: 'terracotta',
    },
  ];
}
