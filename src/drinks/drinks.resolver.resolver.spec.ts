import { Test, TestingModule } from '@nestjs/testing';
import { DrinksResolverResolver } from './drinks.resolver';

describe('DrinksResolverResolver', () => {
  let resolver: DrinksResolverResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DrinksResolverResolver],
    }).compile();

    resolver = module.get<DrinksResolverResolver>(DrinksResolverResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
