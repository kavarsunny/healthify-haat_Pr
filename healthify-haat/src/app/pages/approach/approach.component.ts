import { Component } from '@angular/core';
import { ImagePlaceholderComponent } from '../../shared/components/image-placeholder/image-placeholder.component';

interface ApproachStep {
  icon: string;
  title: string;
  description: string;
}

interface FloatingPoint {
  icon: string;
  title: string;
  tone: 'green' | 'terracotta';
}

@Component({
  selector: 'app-approach',
  standalone: true,
  imports: [ImagePlaceholderComponent],
  templateUrl: './approach.component.html',
  styleUrl: './approach.component.scss',
})
export class ApproachComponent {
  readonly floatingPoints: FloatingPoint[] = [
    { icon: '🌱', title: 'Supporting Farmers', tone: 'green' },
    { icon: '🤝', title: 'Building Trust', tone: 'terracotta' },
    { icon: '🌿', title: 'Empowering Consumers', tone: 'green' },
  ];

  readonly steps: ApproachStep[] = [
    {
      icon: '👨‍🌾',
      title: 'Understanding Farmers',
      description: 'We listen, learn and understand the real needs and challenges of farmers.',
    },
    {
      icon: '📘',
      title: 'Training & Guidance',
      description: 'We provide knowledge and resources for natural and sustainable farming.',
    },
    {
      icon: '🧺',
      title: 'Bringing Goodness to You',
      description: 'We connect healthy, chemical-free produce from farms to your homes.',
    },
    {
      icon: '🍽️',
      title: 'Healthier Families',
      description: 'We help families make better food choices for a healthier tomorrow.',
    },
  ];

  readonly stats = [
    { icon: '🧑\u200d🌾', value: '100+', label: 'Farmers Connected', sub: 'Partnering with dedicated farmers across India' },
    { icon: '👨\u200d👩\u200d👧', value: '10K+', label: 'Happy Families', sub: 'Serving thousands of families with pure & healthy food' },
    { icon: '🌱', value: 'Growing Together', label: '', sub: 'Creating a sustainable and healthy future for all' },
  ];
}
