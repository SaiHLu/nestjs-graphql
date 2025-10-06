import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { RedisPubSub } from 'graphql-redis-subscriptions';
import Redis, { RedisOptions } from 'ioredis';

@Injectable()
export class RedisPubSubService implements OnModuleInit, OnModuleDestroy {
  private pubSub: RedisPubSub;

  async onModuleInit() {
    // Connection options
    const options: RedisOptions = {
      host: process.env.REDIS_HOST || 'localhost',
      port: parseInt(process.env.REDIS_PORT || '6379'),
      retryStrategy: (times: number) => {
        // Reconnect after
        return Math.min(times * 50, 2000);
      },
    };

    // Create RedisPubSub with separate publisher and subscriber connections
    this.pubSub = new RedisPubSub({
      publisher: new Redis(options),
      subscriber: new Redis(options),
    });

    console.log('Redis PubSub initialized');
  }

  async onModuleDestroy() {
    await this.pubSub.close();
  }

  // Expose pubSub instance
  getPubSub(): RedisPubSub {
    return this.pubSub;
  }

  // Helper methods
  async publish(trigger: string, payload: any): Promise<void> {
    await this.pubSub.publish(trigger, payload);
  }

  asyncIterator<T>(triggers: string | string[]): AsyncIterator<T> {
    return this.pubSub.asyncIterator<T>(triggers);
  }
}
