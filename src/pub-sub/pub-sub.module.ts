import { Module } from '@nestjs/common';
import { RedisPubSubService } from './services/pub-sub.service';

@Module({
  providers: [RedisPubSubService],
  exports: [RedisPubSubService],
})
export class PubSubModule {}
