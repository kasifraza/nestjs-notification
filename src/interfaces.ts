export type NotificationChannel = 'email' | 'slack' | 'webhook' | 'in-app';

export interface Notification {
  channel: NotificationChannel;
  recipient: string;
  subject?: string;
  body: string;
  metadata?: Record<string, any>;
}

export interface ChannelProvider {
  send(notification: Notification): Promise<{ success: boolean; messageId?: string }>;
}

export interface NotificationModuleOptions {
  channels: Partial<Record<NotificationChannel, ChannelProvider>>;
  defaultChannel?: NotificationChannel;
}
