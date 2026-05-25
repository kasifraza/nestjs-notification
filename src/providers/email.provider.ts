import { ChannelProvider, Notification } from '../interfaces';

export class EmailProvider implements ChannelProvider {
  constructor(
    private readonly sendFn?: (notification: Notification) => Promise<{ success: boolean; messageId?: string }>,
    private readonly apiUrl?: string,
  ) {}

  async send(notification: Notification): Promise<{ success: boolean; messageId?: string }> {
    if (this.sendFn) return this.sendFn(notification);
    const res = await fetch(this.apiUrl!, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(notification),
    });
    return { success: res.ok, messageId: res.headers.get('x-message-id') || undefined };
  }
}
