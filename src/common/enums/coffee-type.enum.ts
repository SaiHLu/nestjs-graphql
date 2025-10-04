import { registerEnumType } from '@nestjs/graphql';

export enum CoffeeType {
  ESPRESSO = 'Espresso',
  LATTE = 'Latte',
  CAPPUCCINO = 'Cappuccino',
}

registerEnumType(CoffeeType, {
  name: 'CoffeeType',
  description: 'The type of coffee',
});
