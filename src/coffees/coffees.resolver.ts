import {
  Args,
  ID,
  Mutation,
  Query,
  Resolver,
  Subscription,
} from '@nestjs/graphql';
import { Coffee } from './entities/coffee.entity';
import { ParseIntPipe } from '@nestjs/common';
import { CreateCoffeeInput } from './dto/create-coffee.input';
import { CoffeesService } from './coffees.service';
import { RedisPubSubService } from 'src/pub-sub/services/pub-sub.service';

@Resolver()
export class CoffeesResolver {
  constructor(
    private readonly coffeesService: CoffeesService,
    private readonly pubSub: RedisPubSubService,
  ) {}

  @Query(() => [Coffee], {
    name: 'coffees',
  })
  async findAll() {
    return this.coffeesService.findAll();
  }

  @Query(() => Coffee, { name: 'coffee' })
  async findOne(@Args('id', { type: () => ID }, ParseIntPipe) id: number) {
    return this.coffeesService.findOne(id);
  }

  @Mutation(() => Coffee, { name: 'createCoffee' })
  async create(
    @Args('createCoffeeInput') createCoffeeInput: CreateCoffeeInput,
  ) {
    return this.coffeesService.create(createCoffeeInput);
  }

  @Mutation(() => Coffee, { name: 'updateCoffee' })
  async update(
    @Args('id', { type: () => ID }, ParseIntPipe) id: number,
    @Args('updateCoffeeInput') updateCoffeeInput: CreateCoffeeInput,
  ) {
    return this.coffeesService.update(id, updateCoffeeInput);
  }

  @Mutation(() => Coffee, { name: 'removeCoffee' })
  async remove(@Args('id', { type: () => ID }, ParseIntPipe) id: number) {
    return this.coffeesService.remove(id);
  }

  @Subscription(() => Coffee)
  async coffeeAdded() {
    return this.pubSub.asyncIterator('coffeeAdded');
  }

  @Mutation(() => String)
  async triggerMessage(
    @Args('message') message: string,
    @Args('roomId') roomId: string,
  ) {
    this.pubSub.publish('sendMessage', { sendMessage: message, roomId });
    return message;
  }

  @Subscription(() => String, {
    filter: (payload, variables) => {
      return payload?.roomId === variables.roomId;
    },
  })
  async sendMessage(@Args('roomId') roomId: string) {
    return this.pubSub.asyncIterator('sendMessage');
  }
}
