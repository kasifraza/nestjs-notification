import { DynamicModule, Module } from '@nestjs/common';
import { NotificationService, NOTIFICATION_OPTIONS } from './notification.service';
import { NotificationModuleOptions } from './interfaces';

@Module({})
export class NotificationModule {
  static register(options: NotificationModuleOptions): DynamicModule {
    return {
      module: NotificationModule,
      providers: [
        { provide: NOTIFICATION_OPTIONS, useValue: options },
        NotificationService,
      ],
      exports: [NotificationService],
    };
  }
}
