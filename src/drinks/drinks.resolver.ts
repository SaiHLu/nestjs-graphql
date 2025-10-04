import { Query, Resolver } from '@nestjs/graphql';
import { Coffee } from 'src/coffees/entities/coffee.entity';
import { DrinksResult } from 'src/common/unions/drinks-result.union';
import { Tea } from 'src/teas/entities/tea.entity';

@Resolver()
export class DrinksResolverResolver {
  @Query(() => [DrinksResult], { name: 'drinks' })
  async findAll(): Promise<(typeof DrinksResult)[]> {
    const coffee = new Coffee();
    coffee.name = 'Test Coffee';
    coffee.id = 1;
    coffee.brand = 'Test Brand';

    const tea = new Tea();
    tea.name = 'Test Tea';

    return [coffee, tea];
  }
}
