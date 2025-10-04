import { createUnionType } from '@nestjs/graphql';
import { Coffee } from 'src/coffees/entities/coffee.entity';
import { Tea } from 'src/teas/entities/tea.entity';

export const DrinksResult = createUnionType({
  name: 'DrinksResult',
  types: () => [Coffee, Tea],
});
