import { ChannelProvider, Notification } from '../interfaces';

export class WebhookProvider implements ChannelProvider {
  constructor(private readonly url: string) {}

  async send(notification: Notification): Promise<{ success: boolean; messageId?: string }> {
    const res = await fetch(this.url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(notification),
    });
    return { success: res.ok };
  }
}
