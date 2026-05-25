import { ChannelProvider, Notification } from '../interfaces';

export class SlackProvider implements ChannelProvider {
  constructor(private readonly webhookUrl: string) {}

  async send(notification: Notification): Promise<{ success: boolean; messageId?: string }> {
    const res = await fetch(this.webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: `*${notification.subject || ''}*\n${notification.body}`, channel: notification.recipient }),
    });
    return { success: res.ok };
  }
}
