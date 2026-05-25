import { Injectable, Inject } from '@nestjs/common';
import { Notification, NotificationChannel, NotificationModuleOptions } from './interfaces';

export const NOTIFICATION_OPTIONS = 'NOTIFICATION_OPTIONS';

@Injectable()
export class NotificationService {
  constructor(@Inject(NOTIFICATION_OPTIONS) private readonly options: NotificationModuleOptions) {}

  async send(notification: Notification): Promise<{ success: boolean; messageId?: string }> {
    const provider = this.options.channels[notification.channel];
    if (!provider) throw new Error(`No provider configured for channel: ${notification.channel}`);
    return provider.send(notification);
  }

  async sendMultiple(notifications: Notification[]): Promise<{ success: boolean; messageId?: string }[]> {
    return Promise.all(notifications.map(n => this.send(n)));
  }

  async sendToAll(channels: NotificationChannel[], notification: Omit<Notification, 'channel'>): Promise<{ success: boolean; messageId?: string }[]> {
    return Promise.all(channels.map(channel => this.send({ ...notification, channel })));
  }
}
