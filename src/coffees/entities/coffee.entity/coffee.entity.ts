import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
@ObjectType({ description: 'Coffee entity' })
export class Coffee {
  @PrimaryGeneratedColumn()
  @Field(() => ID, { description: 'The unique identifier of the coffee' })
  id: number;
  @Column()
  @Field({ description: 'The name of the coffee' })
  name: string;
  @Column()
  @Field({ description: 'The brand of the coffee' })
  brand: string;
  //   @Field(() => [String])
  // need to specify the type if not opt-in "@nestjs/graphql" plugin in nest-cli.json
  @Column({ type: 'json' })
  flavors: string[];
}
