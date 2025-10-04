import { CustomScalar, Scalar } from '@nestjs/graphql';
import {
  GraphQLScalarValueParser,
  GraphQLScalarSerializer,
  GraphQLScalarLiteralParser,
  Kind,
  ValueNode,
} from 'graphql';

@Scalar('Date', () => Date)
export class DateScalar implements CustomScalar<number, Date> {
  description = 'Date custom scalar type';

  // value from the client as input variables
  //  e.g. { createCoffee(input: { name: "Espresso", createdAt: $createdAt }) { id } }
  parseValue(value: number): Date {
    return new Date(value);
  }

  // value sent to the client
  serialize(value: Date): number {
    console.log(`Serializing: ${value}`);
    return value.getTime();
  }

  // value from the client hardcoded in the query
  //  e.g. { createCoffee(input: { name: "Espresso", createdAt: 1696320000000 }) { id } }
  parseLiteral(ast: ValueNode): Date {
    if (ast.kind === Kind.INT) {
      return new Date(ast.value);
    }

    return new Date();
  }
}
