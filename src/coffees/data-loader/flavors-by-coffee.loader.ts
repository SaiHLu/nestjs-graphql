import { Injectable, Scope } from '@nestjs/common';
import DataLoader from 'dataloader';
import { Flavor } from '../entities/flavor.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Coffee } from '../entities/coffee.entity';
import { In, Repository } from 'typeorm';

@Injectable({ scope: Scope.REQUEST })
// DataLoader<key (coffeeId), value (Flavor[])>
export class FlavorsByCoffeeLoader extends DataLoader<number, Flavor[]> {
  constructor(
    @InjectRepository(Coffee)
    private readonly coffeeRepository: Repository<Coffee>,
  ) {
    // keys => coffeeIds
    super((keys: number[]) => this.batchLoadFn(keys));
  }

  private async batchLoadFn(coffeeIds: readonly number[]): Promise<Flavor[][]> {
    const coffeesWithFlavors = await this.coffeeRepository.find({
      select: ['id'],
      relationLoadStrategy: 'query',
      relations: {
        flavors: true,
      },
      where: {
        id: In(coffeeIds),
      },
    });

    return coffeesWithFlavors.map((coffee) => coffee?.flavors || []);
  }
}
