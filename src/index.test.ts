import 'reflect-metadata';
import { NotificationService, NOTIFICATION_OPTIONS } from './notification.service';
import { InAppProvider } from './providers/in-app.provider';
import { NotificationModuleOptions, Notification } from './interfaces';

describe('NotificationService', () => {
  let service: NotificationService;
  let inAppProvider: InAppProvider;

  beforeEach(() => {
    inAppProvider = new InAppProvider();
    const options: NotificationModuleOptions = {
      channels: { 'in-app': inAppProvider },
      defaultChannel: 'in-app',
    };
    service = new NotificationService(options);
  });

  it('should send a single notification', async () => {
    const result = await service.send({ channel: 'in-app', recipient: 'user1', body: 'Hello' });
    expect(result.success).toBe(true);
    expect(result.messageId).toBeDefined();
  });

  it('should send multiple notifications', async () => {
    const notifications: Notification[] = [
      { channel: 'in-app', recipient: 'user1', body: 'First' },
      { channel: 'in-app', recipient: 'user2', body: 'Second' },
    ];
    const results = await service.sendMultiple(notifications);
    expect(results).toHaveLength(2);
    expect(results.every(r => r.success)).toBe(true);
  });

  it('should send to all specified channels', async () => {
    const results = await service.sendToAll(['in-app'], { recipient: 'user1', body: 'Broadcast' });
    expect(results).toHaveLength(1);
    expect(results[0].success).toBe(true);
  });

  it('should throw error for unknown channel', async () => {
    await expect(service.send({ channel: 'email', recipient: 'x', body: 'y' })).rejects.toThrow(
      'No provider configured for channel: email',
    );
  });

  it('should store and retrieve in-app notifications', async () => {
    await service.send({ channel: 'in-app', recipient: 'user1', body: 'Test' });
    await service.send({ channel: 'in-app', recipient: 'user2', body: 'Test2' });
    const all = inAppProvider.getNotifications();
    expect(all).toHaveLength(2);
    const forUser1 = inAppProvider.getNotifications('user1');
    expect(forUser1).toHaveLength(1);
  });

  it('should pass metadata through to provider', async () => {
    await service.send({ channel: 'in-app', recipient: 'user1', body: 'Meta', metadata: { priority: 'high' } });
    const notifications = inAppProvider.getNotifications('user1');
    expect(notifications[0].metadata).toEqual({ priority: 'high' });
  });
});
