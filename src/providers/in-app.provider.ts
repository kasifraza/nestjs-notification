import { ChannelProvider, Notification } from '../interfaces';

export class InAppProvider implements ChannelProvider {
  private notifications: (Notification & { messageId: string })[] = [];

  async send(notification: Notification): Promise<{ success: boolean; messageId?: string }> {
    const messageId = `inapp_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    this.notifications.push({ ...notification, messageId });
    return { success: true, messageId };
  }

  getNotifications(recipient?: string) {
    return recipient ? this.notifications.filter(n => n.recipient === recipient) : this.notifications;
  }
}
