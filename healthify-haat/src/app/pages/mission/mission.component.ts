import { Component } from '@angular/core';
import { FeatureCardComponent } from '../../shared/components/feature-card/feature-card.component';
import { ImagePlaceholderComponent } from '../../shared/components/image-placeholder/image-placeholder.component';

interface MissionPillar {
  icon: string;
  title: string;
  description: string;
  tone: 'green' | 'terracotta' | 'gold' | 'clay';
}

@Component({
  selector: 'app-mission',
  standalone: true,
  imports: [FeatureCardComponent, ImagePlaceholderComponent],
  templateUrl: './mission.component.html',
  styleUrl: './mission.component.scss',
})
export class MissionComponent {
  readonly pillars: MissionPillar[] = [
    {
      icon: '💚',
      title: 'Healthy Living',
      description: 'Promoting natural and chemical-free food for better health.',
      tone: 'green',
    },
    {
      icon: '🌾',
      title: 'Empowering Farmers',
      description: 'Supporting honest farmers and giving them the recognition they deserve.',
      tone: 'terracotta',
    },
    {
      icon: '🌍',
      title: 'Sustainable Future',
      description: 'Encouraging practices that protect our soil, environment and future.',
      tone: 'green',
    },
    {
      icon: '🤲',
      title: 'Stronger Together',
      description: 'Bringing consumers, farmers and organisations together for positive change.',
      tone: 'terracotta',
    },
  ];
}
