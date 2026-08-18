import { Body, Controller, Post } from '@nestjs/common';
import { PushNotificationsService } from './push-notifications/push-notifications.service';

@Controller()
export class AppController {
  constructor(private readonly pushNotifications: PushNotificationsService) {}

  @Post('send-notification')
  pushNotificattion(@Body() body: { to: string[] }) {
    return this.pushNotifications.sendNotificatiosn(body.to);
  }
}
