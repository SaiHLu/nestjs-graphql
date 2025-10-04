import { Field, ID, ObjectType } from '@nestjs/graphql';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinTable,
  ManyToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Flavor } from './flavor.entity';
import { Drink } from 'src/common/interfaces/drink.interface';
import { CoffeeType } from 'src/common/enums/coffee-type.enum';
import { loggerMiddleware } from 'src/common/middlewares/logger.middleware';

@Entity()
@ObjectType({ description: 'Coffee entity', implements: () => Drink })
export class Coffee implements Drink {
  @PrimaryGeneratedColumn()
  @Field(() => ID, { description: 'The unique identifier of the coffee' })
  id: number;

  @Column()
  @Field({
    description: 'The name of the coffee',
    middleware: [loggerMiddleware],
  })
  name: string;
  @Column()
  @Field({ description: 'The brand of the coffee' })
  brand: string;

  //   @Field(() => [String])
  // need to specify the type if not opt-in "@nestjs/graphql" plugin in nest-cli.json
  @JoinTable()
  @ManyToMany(() => Flavor, (flavor) => flavor.coffees, { cascade: true })
  flavors?: Flavor[];

  @CreateDateColumn()
  createdAt?: Date;

  @Column({ nullable: true })
  type?: CoffeeType;
}
