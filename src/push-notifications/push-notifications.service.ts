import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import Expo, { ExpoPushMessage, ExpoPushTicket } from 'expo-server-sdk';

@Injectable()
export class PushNotificationsService {
  private readonly expo = new Expo();

  async sendNotificatiosn(tokens: string[]) {
    const areExpoTokens = tokens.every((token) => Expo.isExpoPushToken(token));
    if (!areExpoTokens)
      throw new BadRequestException(
        'There are strings that are no expo tokens',
      );

    const messages: ExpoPushMessage[] = tokens.map((token) => ({
      to: token,
      sound: 'default',
      title: 'notificaion de prueba',
      body: `Notificacion desde el servidos para el usuario ${token}`,
      priority: 'high',
      data: {
        chatId: 'XYZ-123',
      },
    }));

    const chunks = this.expo.chunkPushNotifications(messages);

    let tickets: ExpoPushTicket[] = [];

    for (const chunk of chunks) {
      try {
        const ticketChunk = await this.expo.sendPushNotificationsAsync(chunk);
        console.log('result of sending push messages to Expo:', ticketChunk);
        tickets.push(...ticketChunk);
      } catch (error) {
        console.error(error);
        throw new InternalServerErrorException('Error sending notifications');
      }
    }
    return {
      done: true,
    };
  }
}
