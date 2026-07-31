import { Component } from '@angular/core';
import { ImagePlaceholderComponent } from '../../shared/components/image-placeholder/image-placeholder.component';

interface ContactCard {
  icon: string;
  title: string;
  lines: string[];
  tone: 'green' | 'terracotta';
}

interface CommunityLink {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ImagePlaceholderComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  readonly contactCards: ContactCard[] = [
    {
      icon: '📞',
      title: 'Phone',
      lines: ['+91 98765 43210', 'Mon – Sat, 9:00 AM to 6:00 PM'],
      tone: 'green',
    },
    {
      icon: '✉️',
      title: 'Email',
      lines: ['hello@healthifyhaat.com', 'support@healthifyhaat.com'],
      tone: 'terracotta',
    },
    {
      icon: '📍',
      title: 'Address',
      lines: ['Gandhinagar, Gujarat, India', '382421'],
      tone: 'green',
    },
    {
      icon: '💬',
      title: 'WhatsApp',
      lines: ['+91 98765 43210', 'Chat with us on WhatsApp'],
      tone: 'terracotta',
    },
  ];

  readonly communityLinks: CommunityLink[] = [
    {
      icon: '📷',
      title: 'Follow Us on Instagram',
      description: 'Daily health tips, farmer stories, and updates.',
    },
    {
      icon: '💬',
      title: 'Join Our WhatsApp Community',
      description: 'Ask questions, get expert answers and stay informed.',
    },
  ];

  readonly values = [
    { icon: '🤝', label: 'Trust' },
    { icon: '🔍', label: 'Transparency' },
    { icon: '❤️', label: 'Health' },
    { icon: '👥', label: 'Community' },
  ];
}
