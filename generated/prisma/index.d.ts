
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Satellite
 * 
 */
export type Satellite = $Result.DefaultSelection<Prisma.$SatellitePayload>
/**
 * Model CDM
 * 
 */
export type CDM = $Result.DefaultSelection<Prisma.$CDMPayload>
/**
 * Model CollisionGroup
 * 
 */
export type CollisionGroup = $Result.DefaultSelection<Prisma.$CollisionGroupPayload>
/**
 * Model EvasionPlan
 * 
 */
export type EvasionPlan = $Result.DefaultSelection<Prisma.$EvasionPlanPayload>
/**
 * Model SysInfo
 * 
 */
export type SysInfo = $Result.DefaultSelection<Prisma.$SysInfoPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.satellite`: Exposes CRUD operations for the **Satellite** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Satellites
    * const satellites = await prisma.satellite.findMany()
    * ```
    */
  get satellite(): Prisma.SatelliteDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.cDM`: Exposes CRUD operations for the **CDM** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CDMS
    * const cDMS = await prisma.cDM.findMany()
    * ```
    */
  get cDM(): Prisma.CDMDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.collisionGroup`: Exposes CRUD operations for the **CollisionGroup** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CollisionGroups
    * const collisionGroups = await prisma.collisionGroup.findMany()
    * ```
    */
  get collisionGroup(): Prisma.CollisionGroupDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.evasionPlan`: Exposes CRUD operations for the **EvasionPlan** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more EvasionPlans
    * const evasionPlans = await prisma.evasionPlan.findMany()
    * ```
    */
  get evasionPlan(): Prisma.EvasionPlanDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.sysInfo`: Exposes CRUD operations for the **SysInfo** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SysInfos
    * const sysInfos = await prisma.sysInfo.findMany()
    * ```
    */
  get sysInfo(): Prisma.SysInfoDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.2
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    Satellite: 'Satellite',
    CDM: 'CDM',
    CollisionGroup: 'CollisionGroup',
    EvasionPlan: 'EvasionPlan',
    SysInfo: 'SysInfo'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "satellite" | "cDM" | "collisionGroup" | "evasionPlan" | "sysInfo"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      Satellite: {
        payload: Prisma.$SatellitePayload<ExtArgs>
        fields: Prisma.SatelliteFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SatelliteFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatellitePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SatelliteFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatellitePayload>
          }
          findFirst: {
            args: Prisma.SatelliteFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatellitePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SatelliteFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatellitePayload>
          }
          findMany: {
            args: Prisma.SatelliteFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatellitePayload>[]
          }
          create: {
            args: Prisma.SatelliteCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatellitePayload>
          }
          createMany: {
            args: Prisma.SatelliteCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SatelliteCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatellitePayload>[]
          }
          delete: {
            args: Prisma.SatelliteDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatellitePayload>
          }
          update: {
            args: Prisma.SatelliteUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatellitePayload>
          }
          deleteMany: {
            args: Prisma.SatelliteDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SatelliteUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SatelliteUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatellitePayload>[]
          }
          upsert: {
            args: Prisma.SatelliteUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatellitePayload>
          }
          aggregate: {
            args: Prisma.SatelliteAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSatellite>
          }
          groupBy: {
            args: Prisma.SatelliteGroupByArgs<ExtArgs>
            result: $Utils.Optional<SatelliteGroupByOutputType>[]
          }
          count: {
            args: Prisma.SatelliteCountArgs<ExtArgs>
            result: $Utils.Optional<SatelliteCountAggregateOutputType> | number
          }
        }
      }
      CDM: {
        payload: Prisma.$CDMPayload<ExtArgs>
        fields: Prisma.CDMFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CDMFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CDMPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CDMFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CDMPayload>
          }
          findFirst: {
            args: Prisma.CDMFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CDMPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CDMFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CDMPayload>
          }
          findMany: {
            args: Prisma.CDMFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CDMPayload>[]
          }
          create: {
            args: Prisma.CDMCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CDMPayload>
          }
          createMany: {
            args: Prisma.CDMCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CDMCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CDMPayload>[]
          }
          delete: {
            args: Prisma.CDMDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CDMPayload>
          }
          update: {
            args: Prisma.CDMUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CDMPayload>
          }
          deleteMany: {
            args: Prisma.CDMDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CDMUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CDMUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CDMPayload>[]
          }
          upsert: {
            args: Prisma.CDMUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CDMPayload>
          }
          aggregate: {
            args: Prisma.CDMAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCDM>
          }
          groupBy: {
            args: Prisma.CDMGroupByArgs<ExtArgs>
            result: $Utils.Optional<CDMGroupByOutputType>[]
          }
          count: {
            args: Prisma.CDMCountArgs<ExtArgs>
            result: $Utils.Optional<CDMCountAggregateOutputType> | number
          }
        }
      }
      CollisionGroup: {
        payload: Prisma.$CollisionGroupPayload<ExtArgs>
        fields: Prisma.CollisionGroupFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CollisionGroupFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollisionGroupPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CollisionGroupFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollisionGroupPayload>
          }
          findFirst: {
            args: Prisma.CollisionGroupFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollisionGroupPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CollisionGroupFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollisionGroupPayload>
          }
          findMany: {
            args: Prisma.CollisionGroupFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollisionGroupPayload>[]
          }
          create: {
            args: Prisma.CollisionGroupCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollisionGroupPayload>
          }
          createMany: {
            args: Prisma.CollisionGroupCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CollisionGroupCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollisionGroupPayload>[]
          }
          delete: {
            args: Prisma.CollisionGroupDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollisionGroupPayload>
          }
          update: {
            args: Prisma.CollisionGroupUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollisionGroupPayload>
          }
          deleteMany: {
            args: Prisma.CollisionGroupDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CollisionGroupUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CollisionGroupUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollisionGroupPayload>[]
          }
          upsert: {
            args: Prisma.CollisionGroupUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollisionGroupPayload>
          }
          aggregate: {
            args: Prisma.CollisionGroupAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCollisionGroup>
          }
          groupBy: {
            args: Prisma.CollisionGroupGroupByArgs<ExtArgs>
            result: $Utils.Optional<CollisionGroupGroupByOutputType>[]
          }
          count: {
            args: Prisma.CollisionGroupCountArgs<ExtArgs>
            result: $Utils.Optional<CollisionGroupCountAggregateOutputType> | number
          }
        }
      }
      EvasionPlan: {
        payload: Prisma.$EvasionPlanPayload<ExtArgs>
        fields: Prisma.EvasionPlanFieldRefs
        operations: {
          findUnique: {
            args: Prisma.EvasionPlanFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EvasionPlanPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.EvasionPlanFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EvasionPlanPayload>
          }
          findFirst: {
            args: Prisma.EvasionPlanFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EvasionPlanPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.EvasionPlanFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EvasionPlanPayload>
          }
          findMany: {
            args: Prisma.EvasionPlanFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EvasionPlanPayload>[]
          }
          create: {
            args: Prisma.EvasionPlanCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EvasionPlanPayload>
          }
          createMany: {
            args: Prisma.EvasionPlanCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.EvasionPlanCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EvasionPlanPayload>[]
          }
          delete: {
            args: Prisma.EvasionPlanDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EvasionPlanPayload>
          }
          update: {
            args: Prisma.EvasionPlanUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EvasionPlanPayload>
          }
          deleteMany: {
            args: Prisma.EvasionPlanDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.EvasionPlanUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.EvasionPlanUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EvasionPlanPayload>[]
          }
          upsert: {
            args: Prisma.EvasionPlanUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EvasionPlanPayload>
          }
          aggregate: {
            args: Prisma.EvasionPlanAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEvasionPlan>
          }
          groupBy: {
            args: Prisma.EvasionPlanGroupByArgs<ExtArgs>
            result: $Utils.Optional<EvasionPlanGroupByOutputType>[]
          }
          count: {
            args: Prisma.EvasionPlanCountArgs<ExtArgs>
            result: $Utils.Optional<EvasionPlanCountAggregateOutputType> | number
          }
        }
      }
      SysInfo: {
        payload: Prisma.$SysInfoPayload<ExtArgs>
        fields: Prisma.SysInfoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SysInfoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SysInfoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SysInfoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SysInfoPayload>
          }
          findFirst: {
            args: Prisma.SysInfoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SysInfoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SysInfoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SysInfoPayload>
          }
          findMany: {
            args: Prisma.SysInfoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SysInfoPayload>[]
          }
          create: {
            args: Prisma.SysInfoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SysInfoPayload>
          }
          createMany: {
            args: Prisma.SysInfoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SysInfoCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SysInfoPayload>[]
          }
          delete: {
            args: Prisma.SysInfoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SysInfoPayload>
          }
          update: {
            args: Prisma.SysInfoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SysInfoPayload>
          }
          deleteMany: {
            args: Prisma.SysInfoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SysInfoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SysInfoUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SysInfoPayload>[]
          }
          upsert: {
            args: Prisma.SysInfoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SysInfoPayload>
          }
          aggregate: {
            args: Prisma.SysInfoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSysInfo>
          }
          groupBy: {
            args: Prisma.SysInfoGroupByArgs<ExtArgs>
            result: $Utils.Optional<SysInfoGroupByOutputType>[]
          }
          count: {
            args: Prisma.SysInfoCountArgs<ExtArgs>
            result: $Utils.Optional<SysInfoCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    satellite?: SatelliteOmit
    cDM?: CDMOmit
    collisionGroup?: CollisionGroupOmit
    evasionPlan?: EvasionPlanOmit
    sysInfo?: SysInfoOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    satellites: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    satellites?: boolean | UserCountOutputTypeCountSatellitesArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountSatellitesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SatelliteWhereInput
  }


  /**
   * Count Type SatelliteCountOutputType
   */

  export type SatelliteCountOutputType = {
    user: number
    CollisionGroups: number
  }

  export type SatelliteCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | SatelliteCountOutputTypeCountUserArgs
    CollisionGroups?: boolean | SatelliteCountOutputTypeCountCollisionGroupsArgs
  }

  // Custom InputTypes
  /**
   * SatelliteCountOutputType without action
   */
  export type SatelliteCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SatelliteCountOutputType
     */
    select?: SatelliteCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * SatelliteCountOutputType without action
   */
  export type SatelliteCountOutputTypeCountUserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
  }

  /**
   * SatelliteCountOutputType without action
   */
  export type SatelliteCountOutputTypeCountCollisionGroupsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CollisionGroupWhereInput
  }


  /**
   * Count Type CollisionGroupCountOutputType
   */

  export type CollisionGroupCountOutputType = {
    cdms: number
    satellites: number
  }

  export type CollisionGroupCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cdms?: boolean | CollisionGroupCountOutputTypeCountCdmsArgs
    satellites?: boolean | CollisionGroupCountOutputTypeCountSatellitesArgs
  }

  // Custom InputTypes
  /**
   * CollisionGroupCountOutputType without action
   */
  export type CollisionGroupCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollisionGroupCountOutputType
     */
    select?: CollisionGroupCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CollisionGroupCountOutputType without action
   */
  export type CollisionGroupCountOutputTypeCountCdmsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CDMWhereInput
  }

  /**
   * CollisionGroupCountOutputType without action
   */
  export type CollisionGroupCountOutputTypeCountSatellitesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SatelliteWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    name: string | null
    email: string | null
    password: string | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    name: string | null
    email: string | null
    password: string | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    name: number
    email: number
    password: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    name: string
    email: string
    password: string
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    satellites?: boolean | User$satellitesArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "email" | "password", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    satellites?: boolean | User$satellitesArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      satellites: Prisma.$SatellitePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      email: string
      password: string
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    satellites<T extends User$satellitesArgs<ExtArgs> = {}>(args?: Subset<T, User$satellitesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SatellitePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly name: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly password: FieldRef<"User", 'String'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.satellites
   */
  export type User$satellitesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Satellite
     */
    select?: SatelliteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Satellite
     */
    omit?: SatelliteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteInclude<ExtArgs> | null
    where?: SatelliteWhereInput
    orderBy?: SatelliteOrderByWithRelationInput | SatelliteOrderByWithRelationInput[]
    cursor?: SatelliteWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SatelliteScalarFieldEnum | SatelliteScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model Satellite
   */

  export type AggregateSatellite = {
    _count: SatelliteCountAggregateOutputType | null
    _avg: SatelliteAvgAggregateOutputType | null
    _sum: SatelliteSumAggregateOutputType | null
    _min: SatelliteMinAggregateOutputType | null
    _max: SatelliteMaxAggregateOutputType | null
  }

  export type SatelliteAvgAggregateOutputType = {
    noradId: number | null
  }

  export type SatelliteSumAggregateOutputType = {
    noradId: number | null
  }

  export type SatelliteMinAggregateOutputType = {
    noradId: number | null
    name: string | null
    type: string | null
    tle0: string | null
    tle1: string | null
    tle2: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SatelliteMaxAggregateOutputType = {
    noradId: number | null
    name: string | null
    type: string | null
    tle0: string | null
    tle1: string | null
    tle2: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SatelliteCountAggregateOutputType = {
    noradId: number
    name: number
    type: number
    tle0: number
    tle1: number
    tle2: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type SatelliteAvgAggregateInputType = {
    noradId?: true
  }

  export type SatelliteSumAggregateInputType = {
    noradId?: true
  }

  export type SatelliteMinAggregateInputType = {
    noradId?: true
    name?: true
    type?: true
    tle0?: true
    tle1?: true
    tle2?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SatelliteMaxAggregateInputType = {
    noradId?: true
    name?: true
    type?: true
    tle0?: true
    tle1?: true
    tle2?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SatelliteCountAggregateInputType = {
    noradId?: true
    name?: true
    type?: true
    tle0?: true
    tle1?: true
    tle2?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type SatelliteAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Satellite to aggregate.
     */
    where?: SatelliteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Satellites to fetch.
     */
    orderBy?: SatelliteOrderByWithRelationInput | SatelliteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SatelliteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Satellites from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Satellites.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Satellites
    **/
    _count?: true | SatelliteCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SatelliteAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SatelliteSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SatelliteMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SatelliteMaxAggregateInputType
  }

  export type GetSatelliteAggregateType<T extends SatelliteAggregateArgs> = {
        [P in keyof T & keyof AggregateSatellite]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSatellite[P]>
      : GetScalarType<T[P], AggregateSatellite[P]>
  }




  export type SatelliteGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SatelliteWhereInput
    orderBy?: SatelliteOrderByWithAggregationInput | SatelliteOrderByWithAggregationInput[]
    by: SatelliteScalarFieldEnum[] | SatelliteScalarFieldEnum
    having?: SatelliteScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SatelliteCountAggregateInputType | true
    _avg?: SatelliteAvgAggregateInputType
    _sum?: SatelliteSumAggregateInputType
    _min?: SatelliteMinAggregateInputType
    _max?: SatelliteMaxAggregateInputType
  }

  export type SatelliteGroupByOutputType = {
    noradId: number
    name: string
    type: string
    tle0: string
    tle1: string
    tle2: string
    createdAt: Date
    updatedAt: Date
    _count: SatelliteCountAggregateOutputType | null
    _avg: SatelliteAvgAggregateOutputType | null
    _sum: SatelliteSumAggregateOutputType | null
    _min: SatelliteMinAggregateOutputType | null
    _max: SatelliteMaxAggregateOutputType | null
  }

  type GetSatelliteGroupByPayload<T extends SatelliteGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SatelliteGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SatelliteGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SatelliteGroupByOutputType[P]>
            : GetScalarType<T[P], SatelliteGroupByOutputType[P]>
        }
      >
    >


  export type SatelliteSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    noradId?: boolean
    name?: boolean
    type?: boolean
    tle0?: boolean
    tle1?: boolean
    tle2?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | Satellite$userArgs<ExtArgs>
    CollisionGroups?: boolean | Satellite$CollisionGroupsArgs<ExtArgs>
    _count?: boolean | SatelliteCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["satellite"]>

  export type SatelliteSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    noradId?: boolean
    name?: boolean
    type?: boolean
    tle0?: boolean
    tle1?: boolean
    tle2?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["satellite"]>

  export type SatelliteSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    noradId?: boolean
    name?: boolean
    type?: boolean
    tle0?: boolean
    tle1?: boolean
    tle2?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["satellite"]>

  export type SatelliteSelectScalar = {
    noradId?: boolean
    name?: boolean
    type?: boolean
    tle0?: boolean
    tle1?: boolean
    tle2?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type SatelliteOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"noradId" | "name" | "type" | "tle0" | "tle1" | "tle2" | "createdAt" | "updatedAt", ExtArgs["result"]["satellite"]>
  export type SatelliteInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | Satellite$userArgs<ExtArgs>
    CollisionGroups?: boolean | Satellite$CollisionGroupsArgs<ExtArgs>
    _count?: boolean | SatelliteCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type SatelliteIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type SatelliteIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $SatellitePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Satellite"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>[]
      CollisionGroups: Prisma.$CollisionGroupPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      noradId: number
      name: string
      type: string
      tle0: string
      tle1: string
      tle2: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["satellite"]>
    composites: {}
  }

  type SatelliteGetPayload<S extends boolean | null | undefined | SatelliteDefaultArgs> = $Result.GetResult<Prisma.$SatellitePayload, S>

  type SatelliteCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SatelliteFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SatelliteCountAggregateInputType | true
    }

  export interface SatelliteDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Satellite'], meta: { name: 'Satellite' } }
    /**
     * Find zero or one Satellite that matches the filter.
     * @param {SatelliteFindUniqueArgs} args - Arguments to find a Satellite
     * @example
     * // Get one Satellite
     * const satellite = await prisma.satellite.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SatelliteFindUniqueArgs>(args: SelectSubset<T, SatelliteFindUniqueArgs<ExtArgs>>): Prisma__SatelliteClient<$Result.GetResult<Prisma.$SatellitePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Satellite that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SatelliteFindUniqueOrThrowArgs} args - Arguments to find a Satellite
     * @example
     * // Get one Satellite
     * const satellite = await prisma.satellite.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SatelliteFindUniqueOrThrowArgs>(args: SelectSubset<T, SatelliteFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SatelliteClient<$Result.GetResult<Prisma.$SatellitePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Satellite that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SatelliteFindFirstArgs} args - Arguments to find a Satellite
     * @example
     * // Get one Satellite
     * const satellite = await prisma.satellite.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SatelliteFindFirstArgs>(args?: SelectSubset<T, SatelliteFindFirstArgs<ExtArgs>>): Prisma__SatelliteClient<$Result.GetResult<Prisma.$SatellitePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Satellite that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SatelliteFindFirstOrThrowArgs} args - Arguments to find a Satellite
     * @example
     * // Get one Satellite
     * const satellite = await prisma.satellite.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SatelliteFindFirstOrThrowArgs>(args?: SelectSubset<T, SatelliteFindFirstOrThrowArgs<ExtArgs>>): Prisma__SatelliteClient<$Result.GetResult<Prisma.$SatellitePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Satellites that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SatelliteFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Satellites
     * const satellites = await prisma.satellite.findMany()
     * 
     * // Get first 10 Satellites
     * const satellites = await prisma.satellite.findMany({ take: 10 })
     * 
     * // Only select the `noradId`
     * const satelliteWithNoradIdOnly = await prisma.satellite.findMany({ select: { noradId: true } })
     * 
     */
    findMany<T extends SatelliteFindManyArgs>(args?: SelectSubset<T, SatelliteFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SatellitePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Satellite.
     * @param {SatelliteCreateArgs} args - Arguments to create a Satellite.
     * @example
     * // Create one Satellite
     * const Satellite = await prisma.satellite.create({
     *   data: {
     *     // ... data to create a Satellite
     *   }
     * })
     * 
     */
    create<T extends SatelliteCreateArgs>(args: SelectSubset<T, SatelliteCreateArgs<ExtArgs>>): Prisma__SatelliteClient<$Result.GetResult<Prisma.$SatellitePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Satellites.
     * @param {SatelliteCreateManyArgs} args - Arguments to create many Satellites.
     * @example
     * // Create many Satellites
     * const satellite = await prisma.satellite.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SatelliteCreateManyArgs>(args?: SelectSubset<T, SatelliteCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Satellites and returns the data saved in the database.
     * @param {SatelliteCreateManyAndReturnArgs} args - Arguments to create many Satellites.
     * @example
     * // Create many Satellites
     * const satellite = await prisma.satellite.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Satellites and only return the `noradId`
     * const satelliteWithNoradIdOnly = await prisma.satellite.createManyAndReturn({
     *   select: { noradId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SatelliteCreateManyAndReturnArgs>(args?: SelectSubset<T, SatelliteCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SatellitePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Satellite.
     * @param {SatelliteDeleteArgs} args - Arguments to delete one Satellite.
     * @example
     * // Delete one Satellite
     * const Satellite = await prisma.satellite.delete({
     *   where: {
     *     // ... filter to delete one Satellite
     *   }
     * })
     * 
     */
    delete<T extends SatelliteDeleteArgs>(args: SelectSubset<T, SatelliteDeleteArgs<ExtArgs>>): Prisma__SatelliteClient<$Result.GetResult<Prisma.$SatellitePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Satellite.
     * @param {SatelliteUpdateArgs} args - Arguments to update one Satellite.
     * @example
     * // Update one Satellite
     * const satellite = await prisma.satellite.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SatelliteUpdateArgs>(args: SelectSubset<T, SatelliteUpdateArgs<ExtArgs>>): Prisma__SatelliteClient<$Result.GetResult<Prisma.$SatellitePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Satellites.
     * @param {SatelliteDeleteManyArgs} args - Arguments to filter Satellites to delete.
     * @example
     * // Delete a few Satellites
     * const { count } = await prisma.satellite.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SatelliteDeleteManyArgs>(args?: SelectSubset<T, SatelliteDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Satellites.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SatelliteUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Satellites
     * const satellite = await prisma.satellite.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SatelliteUpdateManyArgs>(args: SelectSubset<T, SatelliteUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Satellites and returns the data updated in the database.
     * @param {SatelliteUpdateManyAndReturnArgs} args - Arguments to update many Satellites.
     * @example
     * // Update many Satellites
     * const satellite = await prisma.satellite.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Satellites and only return the `noradId`
     * const satelliteWithNoradIdOnly = await prisma.satellite.updateManyAndReturn({
     *   select: { noradId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SatelliteUpdateManyAndReturnArgs>(args: SelectSubset<T, SatelliteUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SatellitePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Satellite.
     * @param {SatelliteUpsertArgs} args - Arguments to update or create a Satellite.
     * @example
     * // Update or create a Satellite
     * const satellite = await prisma.satellite.upsert({
     *   create: {
     *     // ... data to create a Satellite
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Satellite we want to update
     *   }
     * })
     */
    upsert<T extends SatelliteUpsertArgs>(args: SelectSubset<T, SatelliteUpsertArgs<ExtArgs>>): Prisma__SatelliteClient<$Result.GetResult<Prisma.$SatellitePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Satellites.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SatelliteCountArgs} args - Arguments to filter Satellites to count.
     * @example
     * // Count the number of Satellites
     * const count = await prisma.satellite.count({
     *   where: {
     *     // ... the filter for the Satellites we want to count
     *   }
     * })
    **/
    count<T extends SatelliteCountArgs>(
      args?: Subset<T, SatelliteCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SatelliteCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Satellite.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SatelliteAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SatelliteAggregateArgs>(args: Subset<T, SatelliteAggregateArgs>): Prisma.PrismaPromise<GetSatelliteAggregateType<T>>

    /**
     * Group by Satellite.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SatelliteGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SatelliteGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SatelliteGroupByArgs['orderBy'] }
        : { orderBy?: SatelliteGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SatelliteGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSatelliteGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Satellite model
   */
  readonly fields: SatelliteFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Satellite.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SatelliteClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends Satellite$userArgs<ExtArgs> = {}>(args?: Subset<T, Satellite$userArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    CollisionGroups<T extends Satellite$CollisionGroupsArgs<ExtArgs> = {}>(args?: Subset<T, Satellite$CollisionGroupsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CollisionGroupPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Satellite model
   */
  interface SatelliteFieldRefs {
    readonly noradId: FieldRef<"Satellite", 'Int'>
    readonly name: FieldRef<"Satellite", 'String'>
    readonly type: FieldRef<"Satellite", 'String'>
    readonly tle0: FieldRef<"Satellite", 'String'>
    readonly tle1: FieldRef<"Satellite", 'String'>
    readonly tle2: FieldRef<"Satellite", 'String'>
    readonly createdAt: FieldRef<"Satellite", 'DateTime'>
    readonly updatedAt: FieldRef<"Satellite", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Satellite findUnique
   */
  export type SatelliteFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Satellite
     */
    select?: SatelliteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Satellite
     */
    omit?: SatelliteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteInclude<ExtArgs> | null
    /**
     * Filter, which Satellite to fetch.
     */
    where: SatelliteWhereUniqueInput
  }

  /**
   * Satellite findUniqueOrThrow
   */
  export type SatelliteFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Satellite
     */
    select?: SatelliteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Satellite
     */
    omit?: SatelliteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteInclude<ExtArgs> | null
    /**
     * Filter, which Satellite to fetch.
     */
    where: SatelliteWhereUniqueInput
  }

  /**
   * Satellite findFirst
   */
  export type SatelliteFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Satellite
     */
    select?: SatelliteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Satellite
     */
    omit?: SatelliteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteInclude<ExtArgs> | null
    /**
     * Filter, which Satellite to fetch.
     */
    where?: SatelliteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Satellites to fetch.
     */
    orderBy?: SatelliteOrderByWithRelationInput | SatelliteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Satellites.
     */
    cursor?: SatelliteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Satellites from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Satellites.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Satellites.
     */
    distinct?: SatelliteScalarFieldEnum | SatelliteScalarFieldEnum[]
  }

  /**
   * Satellite findFirstOrThrow
   */
  export type SatelliteFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Satellite
     */
    select?: SatelliteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Satellite
     */
    omit?: SatelliteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteInclude<ExtArgs> | null
    /**
     * Filter, which Satellite to fetch.
     */
    where?: SatelliteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Satellites to fetch.
     */
    orderBy?: SatelliteOrderByWithRelationInput | SatelliteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Satellites.
     */
    cursor?: SatelliteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Satellites from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Satellites.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Satellites.
     */
    distinct?: SatelliteScalarFieldEnum | SatelliteScalarFieldEnum[]
  }

  /**
   * Satellite findMany
   */
  export type SatelliteFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Satellite
     */
    select?: SatelliteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Satellite
     */
    omit?: SatelliteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteInclude<ExtArgs> | null
    /**
     * Filter, which Satellites to fetch.
     */
    where?: SatelliteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Satellites to fetch.
     */
    orderBy?: SatelliteOrderByWithRelationInput | SatelliteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Satellites.
     */
    cursor?: SatelliteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Satellites from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Satellites.
     */
    skip?: number
    distinct?: SatelliteScalarFieldEnum | SatelliteScalarFieldEnum[]
  }

  /**
   * Satellite create
   */
  export type SatelliteCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Satellite
     */
    select?: SatelliteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Satellite
     */
    omit?: SatelliteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteInclude<ExtArgs> | null
    /**
     * The data needed to create a Satellite.
     */
    data: XOR<SatelliteCreateInput, SatelliteUncheckedCreateInput>
  }

  /**
   * Satellite createMany
   */
  export type SatelliteCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Satellites.
     */
    data: SatelliteCreateManyInput | SatelliteCreateManyInput[]
  }

  /**
   * Satellite createManyAndReturn
   */
  export type SatelliteCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Satellite
     */
    select?: SatelliteSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Satellite
     */
    omit?: SatelliteOmit<ExtArgs> | null
    /**
     * The data used to create many Satellites.
     */
    data: SatelliteCreateManyInput | SatelliteCreateManyInput[]
  }

  /**
   * Satellite update
   */
  export type SatelliteUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Satellite
     */
    select?: SatelliteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Satellite
     */
    omit?: SatelliteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteInclude<ExtArgs> | null
    /**
     * The data needed to update a Satellite.
     */
    data: XOR<SatelliteUpdateInput, SatelliteUncheckedUpdateInput>
    /**
     * Choose, which Satellite to update.
     */
    where: SatelliteWhereUniqueInput
  }

  /**
   * Satellite updateMany
   */
  export type SatelliteUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Satellites.
     */
    data: XOR<SatelliteUpdateManyMutationInput, SatelliteUncheckedUpdateManyInput>
    /**
     * Filter which Satellites to update
     */
    where?: SatelliteWhereInput
    /**
     * Limit how many Satellites to update.
     */
    limit?: number
  }

  /**
   * Satellite updateManyAndReturn
   */
  export type SatelliteUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Satellite
     */
    select?: SatelliteSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Satellite
     */
    omit?: SatelliteOmit<ExtArgs> | null
    /**
     * The data used to update Satellites.
     */
    data: XOR<SatelliteUpdateManyMutationInput, SatelliteUncheckedUpdateManyInput>
    /**
     * Filter which Satellites to update
     */
    where?: SatelliteWhereInput
    /**
     * Limit how many Satellites to update.
     */
    limit?: number
  }

  /**
   * Satellite upsert
   */
  export type SatelliteUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Satellite
     */
    select?: SatelliteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Satellite
     */
    omit?: SatelliteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteInclude<ExtArgs> | null
    /**
     * The filter to search for the Satellite to update in case it exists.
     */
    where: SatelliteWhereUniqueInput
    /**
     * In case the Satellite found by the `where` argument doesn't exist, create a new Satellite with this data.
     */
    create: XOR<SatelliteCreateInput, SatelliteUncheckedCreateInput>
    /**
     * In case the Satellite was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SatelliteUpdateInput, SatelliteUncheckedUpdateInput>
  }

  /**
   * Satellite delete
   */
  export type SatelliteDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Satellite
     */
    select?: SatelliteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Satellite
     */
    omit?: SatelliteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteInclude<ExtArgs> | null
    /**
     * Filter which Satellite to delete.
     */
    where: SatelliteWhereUniqueInput
  }

  /**
   * Satellite deleteMany
   */
  export type SatelliteDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Satellites to delete
     */
    where?: SatelliteWhereInput
    /**
     * Limit how many Satellites to delete.
     */
    limit?: number
  }

  /**
   * Satellite.user
   */
  export type Satellite$userArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    cursor?: UserWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * Satellite.CollisionGroups
   */
  export type Satellite$CollisionGroupsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollisionGroup
     */
    select?: CollisionGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollisionGroup
     */
    omit?: CollisionGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollisionGroupInclude<ExtArgs> | null
    where?: CollisionGroupWhereInput
    orderBy?: CollisionGroupOrderByWithRelationInput | CollisionGroupOrderByWithRelationInput[]
    cursor?: CollisionGroupWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CollisionGroupScalarFieldEnum | CollisionGroupScalarFieldEnum[]
  }

  /**
   * Satellite without action
   */
  export type SatelliteDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Satellite
     */
    select?: SatelliteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Satellite
     */
    omit?: SatelliteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteInclude<ExtArgs> | null
  }


  /**
   * Model CDM
   */

  export type AggregateCDM = {
    _count: CDMCountAggregateOutputType | null
    _avg: CDMAvgAggregateOutputType | null
    _sum: CDMSumAggregateOutputType | null
    _min: CDMMinAggregateOutputType | null
    _max: CDMMaxAggregateOutputType | null
  }

  export type CDMAvgAggregateOutputType = {
    minRange: number | null
    risk: number | null
  }

  export type CDMSumAggregateOutputType = {
    minRange: number | null
    risk: number | null
  }

  export type CDMMinAggregateOutputType = {
    id: string | null
    minRange: number | null
    tca: Date | null
    risk: number | null
    sourceCreatedAt: Date | null
    collisionGroupId: string | null
  }

  export type CDMMaxAggregateOutputType = {
    id: string | null
    minRange: number | null
    tca: Date | null
    risk: number | null
    sourceCreatedAt: Date | null
    collisionGroupId: string | null
  }

  export type CDMCountAggregateOutputType = {
    id: number
    minRange: number
    tca: number
    risk: number
    sourceCreatedAt: number
    collisionGroupId: number
    _all: number
  }


  export type CDMAvgAggregateInputType = {
    minRange?: true
    risk?: true
  }

  export type CDMSumAggregateInputType = {
    minRange?: true
    risk?: true
  }

  export type CDMMinAggregateInputType = {
    id?: true
    minRange?: true
    tca?: true
    risk?: true
    sourceCreatedAt?: true
    collisionGroupId?: true
  }

  export type CDMMaxAggregateInputType = {
    id?: true
    minRange?: true
    tca?: true
    risk?: true
    sourceCreatedAt?: true
    collisionGroupId?: true
  }

  export type CDMCountAggregateInputType = {
    id?: true
    minRange?: true
    tca?: true
    risk?: true
    sourceCreatedAt?: true
    collisionGroupId?: true
    _all?: true
  }

  export type CDMAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CDM to aggregate.
     */
    where?: CDMWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CDMS to fetch.
     */
    orderBy?: CDMOrderByWithRelationInput | CDMOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CDMWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CDMS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CDMS.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CDMS
    **/
    _count?: true | CDMCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CDMAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CDMSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CDMMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CDMMaxAggregateInputType
  }

  export type GetCDMAggregateType<T extends CDMAggregateArgs> = {
        [P in keyof T & keyof AggregateCDM]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCDM[P]>
      : GetScalarType<T[P], AggregateCDM[P]>
  }




  export type CDMGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CDMWhereInput
    orderBy?: CDMOrderByWithAggregationInput | CDMOrderByWithAggregationInput[]
    by: CDMScalarFieldEnum[] | CDMScalarFieldEnum
    having?: CDMScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CDMCountAggregateInputType | true
    _avg?: CDMAvgAggregateInputType
    _sum?: CDMSumAggregateInputType
    _min?: CDMMinAggregateInputType
    _max?: CDMMaxAggregateInputType
  }

  export type CDMGroupByOutputType = {
    id: string
    minRange: number
    tca: Date
    risk: number
    sourceCreatedAt: Date
    collisionGroupId: string
    _count: CDMCountAggregateOutputType | null
    _avg: CDMAvgAggregateOutputType | null
    _sum: CDMSumAggregateOutputType | null
    _min: CDMMinAggregateOutputType | null
    _max: CDMMaxAggregateOutputType | null
  }

  type GetCDMGroupByPayload<T extends CDMGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CDMGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CDMGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CDMGroupByOutputType[P]>
            : GetScalarType<T[P], CDMGroupByOutputType[P]>
        }
      >
    >


  export type CDMSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    minRange?: boolean
    tca?: boolean
    risk?: boolean
    sourceCreatedAt?: boolean
    collisionGroupId?: boolean
    collisionGroup?: boolean | CollisionGroupDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["cDM"]>

  export type CDMSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    minRange?: boolean
    tca?: boolean
    risk?: boolean
    sourceCreatedAt?: boolean
    collisionGroupId?: boolean
    collisionGroup?: boolean | CollisionGroupDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["cDM"]>

  export type CDMSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    minRange?: boolean
    tca?: boolean
    risk?: boolean
    sourceCreatedAt?: boolean
    collisionGroupId?: boolean
    collisionGroup?: boolean | CollisionGroupDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["cDM"]>

  export type CDMSelectScalar = {
    id?: boolean
    minRange?: boolean
    tca?: boolean
    risk?: boolean
    sourceCreatedAt?: boolean
    collisionGroupId?: boolean
  }

  export type CDMOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "minRange" | "tca" | "risk" | "sourceCreatedAt" | "collisionGroupId", ExtArgs["result"]["cDM"]>
  export type CDMInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    collisionGroup?: boolean | CollisionGroupDefaultArgs<ExtArgs>
  }
  export type CDMIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    collisionGroup?: boolean | CollisionGroupDefaultArgs<ExtArgs>
  }
  export type CDMIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    collisionGroup?: boolean | CollisionGroupDefaultArgs<ExtArgs>
  }

  export type $CDMPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CDM"
    objects: {
      collisionGroup: Prisma.$CollisionGroupPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      minRange: number
      tca: Date
      risk: number
      sourceCreatedAt: Date
      collisionGroupId: string
    }, ExtArgs["result"]["cDM"]>
    composites: {}
  }

  type CDMGetPayload<S extends boolean | null | undefined | CDMDefaultArgs> = $Result.GetResult<Prisma.$CDMPayload, S>

  type CDMCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CDMFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CDMCountAggregateInputType | true
    }

  export interface CDMDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CDM'], meta: { name: 'CDM' } }
    /**
     * Find zero or one CDM that matches the filter.
     * @param {CDMFindUniqueArgs} args - Arguments to find a CDM
     * @example
     * // Get one CDM
     * const cDM = await prisma.cDM.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CDMFindUniqueArgs>(args: SelectSubset<T, CDMFindUniqueArgs<ExtArgs>>): Prisma__CDMClient<$Result.GetResult<Prisma.$CDMPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CDM that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CDMFindUniqueOrThrowArgs} args - Arguments to find a CDM
     * @example
     * // Get one CDM
     * const cDM = await prisma.cDM.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CDMFindUniqueOrThrowArgs>(args: SelectSubset<T, CDMFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CDMClient<$Result.GetResult<Prisma.$CDMPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CDM that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CDMFindFirstArgs} args - Arguments to find a CDM
     * @example
     * // Get one CDM
     * const cDM = await prisma.cDM.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CDMFindFirstArgs>(args?: SelectSubset<T, CDMFindFirstArgs<ExtArgs>>): Prisma__CDMClient<$Result.GetResult<Prisma.$CDMPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CDM that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CDMFindFirstOrThrowArgs} args - Arguments to find a CDM
     * @example
     * // Get one CDM
     * const cDM = await prisma.cDM.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CDMFindFirstOrThrowArgs>(args?: SelectSubset<T, CDMFindFirstOrThrowArgs<ExtArgs>>): Prisma__CDMClient<$Result.GetResult<Prisma.$CDMPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CDMS that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CDMFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CDMS
     * const cDMS = await prisma.cDM.findMany()
     * 
     * // Get first 10 CDMS
     * const cDMS = await prisma.cDM.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const cDMWithIdOnly = await prisma.cDM.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CDMFindManyArgs>(args?: SelectSubset<T, CDMFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CDMPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CDM.
     * @param {CDMCreateArgs} args - Arguments to create a CDM.
     * @example
     * // Create one CDM
     * const CDM = await prisma.cDM.create({
     *   data: {
     *     // ... data to create a CDM
     *   }
     * })
     * 
     */
    create<T extends CDMCreateArgs>(args: SelectSubset<T, CDMCreateArgs<ExtArgs>>): Prisma__CDMClient<$Result.GetResult<Prisma.$CDMPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CDMS.
     * @param {CDMCreateManyArgs} args - Arguments to create many CDMS.
     * @example
     * // Create many CDMS
     * const cDM = await prisma.cDM.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CDMCreateManyArgs>(args?: SelectSubset<T, CDMCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CDMS and returns the data saved in the database.
     * @param {CDMCreateManyAndReturnArgs} args - Arguments to create many CDMS.
     * @example
     * // Create many CDMS
     * const cDM = await prisma.cDM.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CDMS and only return the `id`
     * const cDMWithIdOnly = await prisma.cDM.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CDMCreateManyAndReturnArgs>(args?: SelectSubset<T, CDMCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CDMPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CDM.
     * @param {CDMDeleteArgs} args - Arguments to delete one CDM.
     * @example
     * // Delete one CDM
     * const CDM = await prisma.cDM.delete({
     *   where: {
     *     // ... filter to delete one CDM
     *   }
     * })
     * 
     */
    delete<T extends CDMDeleteArgs>(args: SelectSubset<T, CDMDeleteArgs<ExtArgs>>): Prisma__CDMClient<$Result.GetResult<Prisma.$CDMPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CDM.
     * @param {CDMUpdateArgs} args - Arguments to update one CDM.
     * @example
     * // Update one CDM
     * const cDM = await prisma.cDM.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CDMUpdateArgs>(args: SelectSubset<T, CDMUpdateArgs<ExtArgs>>): Prisma__CDMClient<$Result.GetResult<Prisma.$CDMPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CDMS.
     * @param {CDMDeleteManyArgs} args - Arguments to filter CDMS to delete.
     * @example
     * // Delete a few CDMS
     * const { count } = await prisma.cDM.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CDMDeleteManyArgs>(args?: SelectSubset<T, CDMDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CDMS.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CDMUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CDMS
     * const cDM = await prisma.cDM.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CDMUpdateManyArgs>(args: SelectSubset<T, CDMUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CDMS and returns the data updated in the database.
     * @param {CDMUpdateManyAndReturnArgs} args - Arguments to update many CDMS.
     * @example
     * // Update many CDMS
     * const cDM = await prisma.cDM.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CDMS and only return the `id`
     * const cDMWithIdOnly = await prisma.cDM.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CDMUpdateManyAndReturnArgs>(args: SelectSubset<T, CDMUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CDMPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CDM.
     * @param {CDMUpsertArgs} args - Arguments to update or create a CDM.
     * @example
     * // Update or create a CDM
     * const cDM = await prisma.cDM.upsert({
     *   create: {
     *     // ... data to create a CDM
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CDM we want to update
     *   }
     * })
     */
    upsert<T extends CDMUpsertArgs>(args: SelectSubset<T, CDMUpsertArgs<ExtArgs>>): Prisma__CDMClient<$Result.GetResult<Prisma.$CDMPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CDMS.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CDMCountArgs} args - Arguments to filter CDMS to count.
     * @example
     * // Count the number of CDMS
     * const count = await prisma.cDM.count({
     *   where: {
     *     // ... the filter for the CDMS we want to count
     *   }
     * })
    **/
    count<T extends CDMCountArgs>(
      args?: Subset<T, CDMCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CDMCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CDM.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CDMAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CDMAggregateArgs>(args: Subset<T, CDMAggregateArgs>): Prisma.PrismaPromise<GetCDMAggregateType<T>>

    /**
     * Group by CDM.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CDMGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CDMGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CDMGroupByArgs['orderBy'] }
        : { orderBy?: CDMGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CDMGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCDMGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CDM model
   */
  readonly fields: CDMFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CDM.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CDMClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    collisionGroup<T extends CollisionGroupDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CollisionGroupDefaultArgs<ExtArgs>>): Prisma__CollisionGroupClient<$Result.GetResult<Prisma.$CollisionGroupPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the CDM model
   */
  interface CDMFieldRefs {
    readonly id: FieldRef<"CDM", 'String'>
    readonly minRange: FieldRef<"CDM", 'Int'>
    readonly tca: FieldRef<"CDM", 'DateTime'>
    readonly risk: FieldRef<"CDM", 'Float'>
    readonly sourceCreatedAt: FieldRef<"CDM", 'DateTime'>
    readonly collisionGroupId: FieldRef<"CDM", 'String'>
  }
    

  // Custom InputTypes
  /**
   * CDM findUnique
   */
  export type CDMFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CDM
     */
    select?: CDMSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CDM
     */
    omit?: CDMOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CDMInclude<ExtArgs> | null
    /**
     * Filter, which CDM to fetch.
     */
    where: CDMWhereUniqueInput
  }

  /**
   * CDM findUniqueOrThrow
   */
  export type CDMFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CDM
     */
    select?: CDMSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CDM
     */
    omit?: CDMOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CDMInclude<ExtArgs> | null
    /**
     * Filter, which CDM to fetch.
     */
    where: CDMWhereUniqueInput
  }

  /**
   * CDM findFirst
   */
  export type CDMFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CDM
     */
    select?: CDMSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CDM
     */
    omit?: CDMOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CDMInclude<ExtArgs> | null
    /**
     * Filter, which CDM to fetch.
     */
    where?: CDMWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CDMS to fetch.
     */
    orderBy?: CDMOrderByWithRelationInput | CDMOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CDMS.
     */
    cursor?: CDMWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CDMS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CDMS.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CDMS.
     */
    distinct?: CDMScalarFieldEnum | CDMScalarFieldEnum[]
  }

  /**
   * CDM findFirstOrThrow
   */
  export type CDMFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CDM
     */
    select?: CDMSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CDM
     */
    omit?: CDMOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CDMInclude<ExtArgs> | null
    /**
     * Filter, which CDM to fetch.
     */
    where?: CDMWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CDMS to fetch.
     */
    orderBy?: CDMOrderByWithRelationInput | CDMOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CDMS.
     */
    cursor?: CDMWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CDMS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CDMS.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CDMS.
     */
    distinct?: CDMScalarFieldEnum | CDMScalarFieldEnum[]
  }

  /**
   * CDM findMany
   */
  export type CDMFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CDM
     */
    select?: CDMSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CDM
     */
    omit?: CDMOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CDMInclude<ExtArgs> | null
    /**
     * Filter, which CDMS to fetch.
     */
    where?: CDMWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CDMS to fetch.
     */
    orderBy?: CDMOrderByWithRelationInput | CDMOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CDMS.
     */
    cursor?: CDMWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CDMS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CDMS.
     */
    skip?: number
    distinct?: CDMScalarFieldEnum | CDMScalarFieldEnum[]
  }

  /**
   * CDM create
   */
  export type CDMCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CDM
     */
    select?: CDMSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CDM
     */
    omit?: CDMOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CDMInclude<ExtArgs> | null
    /**
     * The data needed to create a CDM.
     */
    data: XOR<CDMCreateInput, CDMUncheckedCreateInput>
  }

  /**
   * CDM createMany
   */
  export type CDMCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CDMS.
     */
    data: CDMCreateManyInput | CDMCreateManyInput[]
  }

  /**
   * CDM createManyAndReturn
   */
  export type CDMCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CDM
     */
    select?: CDMSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CDM
     */
    omit?: CDMOmit<ExtArgs> | null
    /**
     * The data used to create many CDMS.
     */
    data: CDMCreateManyInput | CDMCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CDMIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CDM update
   */
  export type CDMUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CDM
     */
    select?: CDMSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CDM
     */
    omit?: CDMOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CDMInclude<ExtArgs> | null
    /**
     * The data needed to update a CDM.
     */
    data: XOR<CDMUpdateInput, CDMUncheckedUpdateInput>
    /**
     * Choose, which CDM to update.
     */
    where: CDMWhereUniqueInput
  }

  /**
   * CDM updateMany
   */
  export type CDMUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CDMS.
     */
    data: XOR<CDMUpdateManyMutationInput, CDMUncheckedUpdateManyInput>
    /**
     * Filter which CDMS to update
     */
    where?: CDMWhereInput
    /**
     * Limit how many CDMS to update.
     */
    limit?: number
  }

  /**
   * CDM updateManyAndReturn
   */
  export type CDMUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CDM
     */
    select?: CDMSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CDM
     */
    omit?: CDMOmit<ExtArgs> | null
    /**
     * The data used to update CDMS.
     */
    data: XOR<CDMUpdateManyMutationInput, CDMUncheckedUpdateManyInput>
    /**
     * Filter which CDMS to update
     */
    where?: CDMWhereInput
    /**
     * Limit how many CDMS to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CDMIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * CDM upsert
   */
  export type CDMUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CDM
     */
    select?: CDMSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CDM
     */
    omit?: CDMOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CDMInclude<ExtArgs> | null
    /**
     * The filter to search for the CDM to update in case it exists.
     */
    where: CDMWhereUniqueInput
    /**
     * In case the CDM found by the `where` argument doesn't exist, create a new CDM with this data.
     */
    create: XOR<CDMCreateInput, CDMUncheckedCreateInput>
    /**
     * In case the CDM was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CDMUpdateInput, CDMUncheckedUpdateInput>
  }

  /**
   * CDM delete
   */
  export type CDMDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CDM
     */
    select?: CDMSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CDM
     */
    omit?: CDMOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CDMInclude<ExtArgs> | null
    /**
     * Filter which CDM to delete.
     */
    where: CDMWhereUniqueInput
  }

  /**
   * CDM deleteMany
   */
  export type CDMDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CDMS to delete
     */
    where?: CDMWhereInput
    /**
     * Limit how many CDMS to delete.
     */
    limit?: number
  }

  /**
   * CDM without action
   */
  export type CDMDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CDM
     */
    select?: CDMSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CDM
     */
    omit?: CDMOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CDMInclude<ExtArgs> | null
  }


  /**
   * Model CollisionGroup
   */

  export type AggregateCollisionGroup = {
    _count: CollisionGroupCountAggregateOutputType | null
    _avg: CollisionGroupAvgAggregateOutputType | null
    _sum: CollisionGroupSumAggregateOutputType | null
    _min: CollisionGroupMinAggregateOutputType | null
    _max: CollisionGroupMaxAggregateOutputType | null
  }

  export type CollisionGroupAvgAggregateOutputType = {
    riskProbability: number | null
  }

  export type CollisionGroupSumAggregateOutputType = {
    riskProbability: number | null
  }

  export type CollisionGroupMinAggregateOutputType = {
    id: string | null
    riskProbability: number | null
    isCollision: boolean | null
    createdAt: Date | null
    tca: Date | null
  }

  export type CollisionGroupMaxAggregateOutputType = {
    id: string | null
    riskProbability: number | null
    isCollision: boolean | null
    createdAt: Date | null
    tca: Date | null
  }

  export type CollisionGroupCountAggregateOutputType = {
    id: number
    riskProbability: number
    isCollision: number
    createdAt: number
    tca: number
    _all: number
  }


  export type CollisionGroupAvgAggregateInputType = {
    riskProbability?: true
  }

  export type CollisionGroupSumAggregateInputType = {
    riskProbability?: true
  }

  export type CollisionGroupMinAggregateInputType = {
    id?: true
    riskProbability?: true
    isCollision?: true
    createdAt?: true
    tca?: true
  }

  export type CollisionGroupMaxAggregateInputType = {
    id?: true
    riskProbability?: true
    isCollision?: true
    createdAt?: true
    tca?: true
  }

  export type CollisionGroupCountAggregateInputType = {
    id?: true
    riskProbability?: true
    isCollision?: true
    createdAt?: true
    tca?: true
    _all?: true
  }

  export type CollisionGroupAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CollisionGroup to aggregate.
     */
    where?: CollisionGroupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CollisionGroups to fetch.
     */
    orderBy?: CollisionGroupOrderByWithRelationInput | CollisionGroupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CollisionGroupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CollisionGroups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CollisionGroups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CollisionGroups
    **/
    _count?: true | CollisionGroupCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CollisionGroupAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CollisionGroupSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CollisionGroupMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CollisionGroupMaxAggregateInputType
  }

  export type GetCollisionGroupAggregateType<T extends CollisionGroupAggregateArgs> = {
        [P in keyof T & keyof AggregateCollisionGroup]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCollisionGroup[P]>
      : GetScalarType<T[P], AggregateCollisionGroup[P]>
  }




  export type CollisionGroupGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CollisionGroupWhereInput
    orderBy?: CollisionGroupOrderByWithAggregationInput | CollisionGroupOrderByWithAggregationInput[]
    by: CollisionGroupScalarFieldEnum[] | CollisionGroupScalarFieldEnum
    having?: CollisionGroupScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CollisionGroupCountAggregateInputType | true
    _avg?: CollisionGroupAvgAggregateInputType
    _sum?: CollisionGroupSumAggregateInputType
    _min?: CollisionGroupMinAggregateInputType
    _max?: CollisionGroupMaxAggregateInputType
  }

  export type CollisionGroupGroupByOutputType = {
    id: string
    riskProbability: number
    isCollision: boolean
    createdAt: Date
    tca: Date
    _count: CollisionGroupCountAggregateOutputType | null
    _avg: CollisionGroupAvgAggregateOutputType | null
    _sum: CollisionGroupSumAggregateOutputType | null
    _min: CollisionGroupMinAggregateOutputType | null
    _max: CollisionGroupMaxAggregateOutputType | null
  }

  type GetCollisionGroupGroupByPayload<T extends CollisionGroupGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CollisionGroupGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CollisionGroupGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CollisionGroupGroupByOutputType[P]>
            : GetScalarType<T[P], CollisionGroupGroupByOutputType[P]>
        }
      >
    >


  export type CollisionGroupSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    riskProbability?: boolean
    isCollision?: boolean
    createdAt?: boolean
    tca?: boolean
    cdms?: boolean | CollisionGroup$cdmsArgs<ExtArgs>
    satellites?: boolean | CollisionGroup$satellitesArgs<ExtArgs>
    EvasionPlan?: boolean | CollisionGroup$EvasionPlanArgs<ExtArgs>
    _count?: boolean | CollisionGroupCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["collisionGroup"]>

  export type CollisionGroupSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    riskProbability?: boolean
    isCollision?: boolean
    createdAt?: boolean
    tca?: boolean
  }, ExtArgs["result"]["collisionGroup"]>

  export type CollisionGroupSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    riskProbability?: boolean
    isCollision?: boolean
    createdAt?: boolean
    tca?: boolean
  }, ExtArgs["result"]["collisionGroup"]>

  export type CollisionGroupSelectScalar = {
    id?: boolean
    riskProbability?: boolean
    isCollision?: boolean
    createdAt?: boolean
    tca?: boolean
  }

  export type CollisionGroupOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "riskProbability" | "isCollision" | "createdAt" | "tca", ExtArgs["result"]["collisionGroup"]>
  export type CollisionGroupInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cdms?: boolean | CollisionGroup$cdmsArgs<ExtArgs>
    satellites?: boolean | CollisionGroup$satellitesArgs<ExtArgs>
    EvasionPlan?: boolean | CollisionGroup$EvasionPlanArgs<ExtArgs>
    _count?: boolean | CollisionGroupCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CollisionGroupIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type CollisionGroupIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $CollisionGroupPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CollisionGroup"
    objects: {
      cdms: Prisma.$CDMPayload<ExtArgs>[]
      satellites: Prisma.$SatellitePayload<ExtArgs>[]
      EvasionPlan: Prisma.$EvasionPlanPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      riskProbability: number
      isCollision: boolean
      createdAt: Date
      tca: Date
    }, ExtArgs["result"]["collisionGroup"]>
    composites: {}
  }

  type CollisionGroupGetPayload<S extends boolean | null | undefined | CollisionGroupDefaultArgs> = $Result.GetResult<Prisma.$CollisionGroupPayload, S>

  type CollisionGroupCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CollisionGroupFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CollisionGroupCountAggregateInputType | true
    }

  export interface CollisionGroupDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CollisionGroup'], meta: { name: 'CollisionGroup' } }
    /**
     * Find zero or one CollisionGroup that matches the filter.
     * @param {CollisionGroupFindUniqueArgs} args - Arguments to find a CollisionGroup
     * @example
     * // Get one CollisionGroup
     * const collisionGroup = await prisma.collisionGroup.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CollisionGroupFindUniqueArgs>(args: SelectSubset<T, CollisionGroupFindUniqueArgs<ExtArgs>>): Prisma__CollisionGroupClient<$Result.GetResult<Prisma.$CollisionGroupPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CollisionGroup that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CollisionGroupFindUniqueOrThrowArgs} args - Arguments to find a CollisionGroup
     * @example
     * // Get one CollisionGroup
     * const collisionGroup = await prisma.collisionGroup.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CollisionGroupFindUniqueOrThrowArgs>(args: SelectSubset<T, CollisionGroupFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CollisionGroupClient<$Result.GetResult<Prisma.$CollisionGroupPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CollisionGroup that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollisionGroupFindFirstArgs} args - Arguments to find a CollisionGroup
     * @example
     * // Get one CollisionGroup
     * const collisionGroup = await prisma.collisionGroup.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CollisionGroupFindFirstArgs>(args?: SelectSubset<T, CollisionGroupFindFirstArgs<ExtArgs>>): Prisma__CollisionGroupClient<$Result.GetResult<Prisma.$CollisionGroupPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CollisionGroup that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollisionGroupFindFirstOrThrowArgs} args - Arguments to find a CollisionGroup
     * @example
     * // Get one CollisionGroup
     * const collisionGroup = await prisma.collisionGroup.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CollisionGroupFindFirstOrThrowArgs>(args?: SelectSubset<T, CollisionGroupFindFirstOrThrowArgs<ExtArgs>>): Prisma__CollisionGroupClient<$Result.GetResult<Prisma.$CollisionGroupPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CollisionGroups that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollisionGroupFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CollisionGroups
     * const collisionGroups = await prisma.collisionGroup.findMany()
     * 
     * // Get first 10 CollisionGroups
     * const collisionGroups = await prisma.collisionGroup.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const collisionGroupWithIdOnly = await prisma.collisionGroup.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CollisionGroupFindManyArgs>(args?: SelectSubset<T, CollisionGroupFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CollisionGroupPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CollisionGroup.
     * @param {CollisionGroupCreateArgs} args - Arguments to create a CollisionGroup.
     * @example
     * // Create one CollisionGroup
     * const CollisionGroup = await prisma.collisionGroup.create({
     *   data: {
     *     // ... data to create a CollisionGroup
     *   }
     * })
     * 
     */
    create<T extends CollisionGroupCreateArgs>(args: SelectSubset<T, CollisionGroupCreateArgs<ExtArgs>>): Prisma__CollisionGroupClient<$Result.GetResult<Prisma.$CollisionGroupPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CollisionGroups.
     * @param {CollisionGroupCreateManyArgs} args - Arguments to create many CollisionGroups.
     * @example
     * // Create many CollisionGroups
     * const collisionGroup = await prisma.collisionGroup.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CollisionGroupCreateManyArgs>(args?: SelectSubset<T, CollisionGroupCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CollisionGroups and returns the data saved in the database.
     * @param {CollisionGroupCreateManyAndReturnArgs} args - Arguments to create many CollisionGroups.
     * @example
     * // Create many CollisionGroups
     * const collisionGroup = await prisma.collisionGroup.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CollisionGroups and only return the `id`
     * const collisionGroupWithIdOnly = await prisma.collisionGroup.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CollisionGroupCreateManyAndReturnArgs>(args?: SelectSubset<T, CollisionGroupCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CollisionGroupPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CollisionGroup.
     * @param {CollisionGroupDeleteArgs} args - Arguments to delete one CollisionGroup.
     * @example
     * // Delete one CollisionGroup
     * const CollisionGroup = await prisma.collisionGroup.delete({
     *   where: {
     *     // ... filter to delete one CollisionGroup
     *   }
     * })
     * 
     */
    delete<T extends CollisionGroupDeleteArgs>(args: SelectSubset<T, CollisionGroupDeleteArgs<ExtArgs>>): Prisma__CollisionGroupClient<$Result.GetResult<Prisma.$CollisionGroupPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CollisionGroup.
     * @param {CollisionGroupUpdateArgs} args - Arguments to update one CollisionGroup.
     * @example
     * // Update one CollisionGroup
     * const collisionGroup = await prisma.collisionGroup.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CollisionGroupUpdateArgs>(args: SelectSubset<T, CollisionGroupUpdateArgs<ExtArgs>>): Prisma__CollisionGroupClient<$Result.GetResult<Prisma.$CollisionGroupPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CollisionGroups.
     * @param {CollisionGroupDeleteManyArgs} args - Arguments to filter CollisionGroups to delete.
     * @example
     * // Delete a few CollisionGroups
     * const { count } = await prisma.collisionGroup.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CollisionGroupDeleteManyArgs>(args?: SelectSubset<T, CollisionGroupDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CollisionGroups.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollisionGroupUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CollisionGroups
     * const collisionGroup = await prisma.collisionGroup.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CollisionGroupUpdateManyArgs>(args: SelectSubset<T, CollisionGroupUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CollisionGroups and returns the data updated in the database.
     * @param {CollisionGroupUpdateManyAndReturnArgs} args - Arguments to update many CollisionGroups.
     * @example
     * // Update many CollisionGroups
     * const collisionGroup = await prisma.collisionGroup.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CollisionGroups and only return the `id`
     * const collisionGroupWithIdOnly = await prisma.collisionGroup.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CollisionGroupUpdateManyAndReturnArgs>(args: SelectSubset<T, CollisionGroupUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CollisionGroupPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CollisionGroup.
     * @param {CollisionGroupUpsertArgs} args - Arguments to update or create a CollisionGroup.
     * @example
     * // Update or create a CollisionGroup
     * const collisionGroup = await prisma.collisionGroup.upsert({
     *   create: {
     *     // ... data to create a CollisionGroup
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CollisionGroup we want to update
     *   }
     * })
     */
    upsert<T extends CollisionGroupUpsertArgs>(args: SelectSubset<T, CollisionGroupUpsertArgs<ExtArgs>>): Prisma__CollisionGroupClient<$Result.GetResult<Prisma.$CollisionGroupPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CollisionGroups.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollisionGroupCountArgs} args - Arguments to filter CollisionGroups to count.
     * @example
     * // Count the number of CollisionGroups
     * const count = await prisma.collisionGroup.count({
     *   where: {
     *     // ... the filter for the CollisionGroups we want to count
     *   }
     * })
    **/
    count<T extends CollisionGroupCountArgs>(
      args?: Subset<T, CollisionGroupCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CollisionGroupCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CollisionGroup.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollisionGroupAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CollisionGroupAggregateArgs>(args: Subset<T, CollisionGroupAggregateArgs>): Prisma.PrismaPromise<GetCollisionGroupAggregateType<T>>

    /**
     * Group by CollisionGroup.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollisionGroupGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CollisionGroupGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CollisionGroupGroupByArgs['orderBy'] }
        : { orderBy?: CollisionGroupGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CollisionGroupGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCollisionGroupGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CollisionGroup model
   */
  readonly fields: CollisionGroupFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CollisionGroup.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CollisionGroupClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    cdms<T extends CollisionGroup$cdmsArgs<ExtArgs> = {}>(args?: Subset<T, CollisionGroup$cdmsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CDMPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    satellites<T extends CollisionGroup$satellitesArgs<ExtArgs> = {}>(args?: Subset<T, CollisionGroup$satellitesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SatellitePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    EvasionPlan<T extends CollisionGroup$EvasionPlanArgs<ExtArgs> = {}>(args?: Subset<T, CollisionGroup$EvasionPlanArgs<ExtArgs>>): Prisma__EvasionPlanClient<$Result.GetResult<Prisma.$EvasionPlanPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the CollisionGroup model
   */
  interface CollisionGroupFieldRefs {
    readonly id: FieldRef<"CollisionGroup", 'String'>
    readonly riskProbability: FieldRef<"CollisionGroup", 'Float'>
    readonly isCollision: FieldRef<"CollisionGroup", 'Boolean'>
    readonly createdAt: FieldRef<"CollisionGroup", 'DateTime'>
    readonly tca: FieldRef<"CollisionGroup", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CollisionGroup findUnique
   */
  export type CollisionGroupFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollisionGroup
     */
    select?: CollisionGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollisionGroup
     */
    omit?: CollisionGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollisionGroupInclude<ExtArgs> | null
    /**
     * Filter, which CollisionGroup to fetch.
     */
    where: CollisionGroupWhereUniqueInput
  }

  /**
   * CollisionGroup findUniqueOrThrow
   */
  export type CollisionGroupFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollisionGroup
     */
    select?: CollisionGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollisionGroup
     */
    omit?: CollisionGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollisionGroupInclude<ExtArgs> | null
    /**
     * Filter, which CollisionGroup to fetch.
     */
    where: CollisionGroupWhereUniqueInput
  }

  /**
   * CollisionGroup findFirst
   */
  export type CollisionGroupFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollisionGroup
     */
    select?: CollisionGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollisionGroup
     */
    omit?: CollisionGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollisionGroupInclude<ExtArgs> | null
    /**
     * Filter, which CollisionGroup to fetch.
     */
    where?: CollisionGroupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CollisionGroups to fetch.
     */
    orderBy?: CollisionGroupOrderByWithRelationInput | CollisionGroupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CollisionGroups.
     */
    cursor?: CollisionGroupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CollisionGroups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CollisionGroups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CollisionGroups.
     */
    distinct?: CollisionGroupScalarFieldEnum | CollisionGroupScalarFieldEnum[]
  }

  /**
   * CollisionGroup findFirstOrThrow
   */
  export type CollisionGroupFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollisionGroup
     */
    select?: CollisionGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollisionGroup
     */
    omit?: CollisionGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollisionGroupInclude<ExtArgs> | null
    /**
     * Filter, which CollisionGroup to fetch.
     */
    where?: CollisionGroupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CollisionGroups to fetch.
     */
    orderBy?: CollisionGroupOrderByWithRelationInput | CollisionGroupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CollisionGroups.
     */
    cursor?: CollisionGroupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CollisionGroups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CollisionGroups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CollisionGroups.
     */
    distinct?: CollisionGroupScalarFieldEnum | CollisionGroupScalarFieldEnum[]
  }

  /**
   * CollisionGroup findMany
   */
  export type CollisionGroupFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollisionGroup
     */
    select?: CollisionGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollisionGroup
     */
    omit?: CollisionGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollisionGroupInclude<ExtArgs> | null
    /**
     * Filter, which CollisionGroups to fetch.
     */
    where?: CollisionGroupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CollisionGroups to fetch.
     */
    orderBy?: CollisionGroupOrderByWithRelationInput | CollisionGroupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CollisionGroups.
     */
    cursor?: CollisionGroupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CollisionGroups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CollisionGroups.
     */
    skip?: number
    distinct?: CollisionGroupScalarFieldEnum | CollisionGroupScalarFieldEnum[]
  }

  /**
   * CollisionGroup create
   */
  export type CollisionGroupCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollisionGroup
     */
    select?: CollisionGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollisionGroup
     */
    omit?: CollisionGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollisionGroupInclude<ExtArgs> | null
    /**
     * The data needed to create a CollisionGroup.
     */
    data: XOR<CollisionGroupCreateInput, CollisionGroupUncheckedCreateInput>
  }

  /**
   * CollisionGroup createMany
   */
  export type CollisionGroupCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CollisionGroups.
     */
    data: CollisionGroupCreateManyInput | CollisionGroupCreateManyInput[]
  }

  /**
   * CollisionGroup createManyAndReturn
   */
  export type CollisionGroupCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollisionGroup
     */
    select?: CollisionGroupSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CollisionGroup
     */
    omit?: CollisionGroupOmit<ExtArgs> | null
    /**
     * The data used to create many CollisionGroups.
     */
    data: CollisionGroupCreateManyInput | CollisionGroupCreateManyInput[]
  }

  /**
   * CollisionGroup update
   */
  export type CollisionGroupUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollisionGroup
     */
    select?: CollisionGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollisionGroup
     */
    omit?: CollisionGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollisionGroupInclude<ExtArgs> | null
    /**
     * The data needed to update a CollisionGroup.
     */
    data: XOR<CollisionGroupUpdateInput, CollisionGroupUncheckedUpdateInput>
    /**
     * Choose, which CollisionGroup to update.
     */
    where: CollisionGroupWhereUniqueInput
  }

  /**
   * CollisionGroup updateMany
   */
  export type CollisionGroupUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CollisionGroups.
     */
    data: XOR<CollisionGroupUpdateManyMutationInput, CollisionGroupUncheckedUpdateManyInput>
    /**
     * Filter which CollisionGroups to update
     */
    where?: CollisionGroupWhereInput
    /**
     * Limit how many CollisionGroups to update.
     */
    limit?: number
  }

  /**
   * CollisionGroup updateManyAndReturn
   */
  export type CollisionGroupUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollisionGroup
     */
    select?: CollisionGroupSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CollisionGroup
     */
    omit?: CollisionGroupOmit<ExtArgs> | null
    /**
     * The data used to update CollisionGroups.
     */
    data: XOR<CollisionGroupUpdateManyMutationInput, CollisionGroupUncheckedUpdateManyInput>
    /**
     * Filter which CollisionGroups to update
     */
    where?: CollisionGroupWhereInput
    /**
     * Limit how many CollisionGroups to update.
     */
    limit?: number
  }

  /**
   * CollisionGroup upsert
   */
  export type CollisionGroupUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollisionGroup
     */
    select?: CollisionGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollisionGroup
     */
    omit?: CollisionGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollisionGroupInclude<ExtArgs> | null
    /**
     * The filter to search for the CollisionGroup to update in case it exists.
     */
    where: CollisionGroupWhereUniqueInput
    /**
     * In case the CollisionGroup found by the `where` argument doesn't exist, create a new CollisionGroup with this data.
     */
    create: XOR<CollisionGroupCreateInput, CollisionGroupUncheckedCreateInput>
    /**
     * In case the CollisionGroup was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CollisionGroupUpdateInput, CollisionGroupUncheckedUpdateInput>
  }

  /**
   * CollisionGroup delete
   */
  export type CollisionGroupDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollisionGroup
     */
    select?: CollisionGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollisionGroup
     */
    omit?: CollisionGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollisionGroupInclude<ExtArgs> | null
    /**
     * Filter which CollisionGroup to delete.
     */
    where: CollisionGroupWhereUniqueInput
  }

  /**
   * CollisionGroup deleteMany
   */
  export type CollisionGroupDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CollisionGroups to delete
     */
    where?: CollisionGroupWhereInput
    /**
     * Limit how many CollisionGroups to delete.
     */
    limit?: number
  }

  /**
   * CollisionGroup.cdms
   */
  export type CollisionGroup$cdmsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CDM
     */
    select?: CDMSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CDM
     */
    omit?: CDMOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CDMInclude<ExtArgs> | null
    where?: CDMWhereInput
    orderBy?: CDMOrderByWithRelationInput | CDMOrderByWithRelationInput[]
    cursor?: CDMWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CDMScalarFieldEnum | CDMScalarFieldEnum[]
  }

  /**
   * CollisionGroup.satellites
   */
  export type CollisionGroup$satellitesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Satellite
     */
    select?: SatelliteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Satellite
     */
    omit?: SatelliteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteInclude<ExtArgs> | null
    where?: SatelliteWhereInput
    orderBy?: SatelliteOrderByWithRelationInput | SatelliteOrderByWithRelationInput[]
    cursor?: SatelliteWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SatelliteScalarFieldEnum | SatelliteScalarFieldEnum[]
  }

  /**
   * CollisionGroup.EvasionPlan
   */
  export type CollisionGroup$EvasionPlanArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EvasionPlan
     */
    select?: EvasionPlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EvasionPlan
     */
    omit?: EvasionPlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EvasionPlanInclude<ExtArgs> | null
    where?: EvasionPlanWhereInput
  }

  /**
   * CollisionGroup without action
   */
  export type CollisionGroupDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollisionGroup
     */
    select?: CollisionGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollisionGroup
     */
    omit?: CollisionGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollisionGroupInclude<ExtArgs> | null
  }


  /**
   * Model EvasionPlan
   */

  export type AggregateEvasionPlan = {
    _count: EvasionPlanCountAggregateOutputType | null
    _avg: EvasionPlanAvgAggregateOutputType | null
    _sum: EvasionPlanSumAggregateOutputType | null
    _min: EvasionPlanMinAggregateOutputType | null
    _max: EvasionPlanMaxAggregateOutputType | null
  }

  export type EvasionPlanAvgAggregateOutputType = {
    requiredDeltaV_m_s: number | null
    newExpectedMissDistance_km: number | null
  }

  export type EvasionPlanSumAggregateOutputType = {
    requiredDeltaV_m_s: number | null
    newExpectedMissDistance_km: number | null
  }

  export type EvasionPlanMinAggregateOutputType = {
    id: string | null
    maneuverEpoch: Date | null
    thrustDirection: string | null
    requiredDeltaV_m_s: number | null
    newExpectedMissDistance_km: number | null
    collisionGroupId: string | null
  }

  export type EvasionPlanMaxAggregateOutputType = {
    id: string | null
    maneuverEpoch: Date | null
    thrustDirection: string | null
    requiredDeltaV_m_s: number | null
    newExpectedMissDistance_km: number | null
    collisionGroupId: string | null
  }

  export type EvasionPlanCountAggregateOutputType = {
    id: number
    maneuverEpoch: number
    thrustDirection: number
    requiredDeltaV_m_s: number
    newExpectedMissDistance_km: number
    collisionGroupId: number
    _all: number
  }


  export type EvasionPlanAvgAggregateInputType = {
    requiredDeltaV_m_s?: true
    newExpectedMissDistance_km?: true
  }

  export type EvasionPlanSumAggregateInputType = {
    requiredDeltaV_m_s?: true
    newExpectedMissDistance_km?: true
  }

  export type EvasionPlanMinAggregateInputType = {
    id?: true
    maneuverEpoch?: true
    thrustDirection?: true
    requiredDeltaV_m_s?: true
    newExpectedMissDistance_km?: true
    collisionGroupId?: true
  }

  export type EvasionPlanMaxAggregateInputType = {
    id?: true
    maneuverEpoch?: true
    thrustDirection?: true
    requiredDeltaV_m_s?: true
    newExpectedMissDistance_km?: true
    collisionGroupId?: true
  }

  export type EvasionPlanCountAggregateInputType = {
    id?: true
    maneuverEpoch?: true
    thrustDirection?: true
    requiredDeltaV_m_s?: true
    newExpectedMissDistance_km?: true
    collisionGroupId?: true
    _all?: true
  }

  export type EvasionPlanAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which EvasionPlan to aggregate.
     */
    where?: EvasionPlanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EvasionPlans to fetch.
     */
    orderBy?: EvasionPlanOrderByWithRelationInput | EvasionPlanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: EvasionPlanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EvasionPlans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EvasionPlans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned EvasionPlans
    **/
    _count?: true | EvasionPlanCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: EvasionPlanAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: EvasionPlanSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: EvasionPlanMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: EvasionPlanMaxAggregateInputType
  }

  export type GetEvasionPlanAggregateType<T extends EvasionPlanAggregateArgs> = {
        [P in keyof T & keyof AggregateEvasionPlan]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEvasionPlan[P]>
      : GetScalarType<T[P], AggregateEvasionPlan[P]>
  }




  export type EvasionPlanGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EvasionPlanWhereInput
    orderBy?: EvasionPlanOrderByWithAggregationInput | EvasionPlanOrderByWithAggregationInput[]
    by: EvasionPlanScalarFieldEnum[] | EvasionPlanScalarFieldEnum
    having?: EvasionPlanScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EvasionPlanCountAggregateInputType | true
    _avg?: EvasionPlanAvgAggregateInputType
    _sum?: EvasionPlanSumAggregateInputType
    _min?: EvasionPlanMinAggregateInputType
    _max?: EvasionPlanMaxAggregateInputType
  }

  export type EvasionPlanGroupByOutputType = {
    id: string
    maneuverEpoch: Date
    thrustDirection: string
    requiredDeltaV_m_s: number
    newExpectedMissDistance_km: number
    collisionGroupId: string
    _count: EvasionPlanCountAggregateOutputType | null
    _avg: EvasionPlanAvgAggregateOutputType | null
    _sum: EvasionPlanSumAggregateOutputType | null
    _min: EvasionPlanMinAggregateOutputType | null
    _max: EvasionPlanMaxAggregateOutputType | null
  }

  type GetEvasionPlanGroupByPayload<T extends EvasionPlanGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EvasionPlanGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EvasionPlanGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EvasionPlanGroupByOutputType[P]>
            : GetScalarType<T[P], EvasionPlanGroupByOutputType[P]>
        }
      >
    >


  export type EvasionPlanSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    maneuverEpoch?: boolean
    thrustDirection?: boolean
    requiredDeltaV_m_s?: boolean
    newExpectedMissDistance_km?: boolean
    collisionGroupId?: boolean
    collisionGroup?: boolean | CollisionGroupDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["evasionPlan"]>

  export type EvasionPlanSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    maneuverEpoch?: boolean
    thrustDirection?: boolean
    requiredDeltaV_m_s?: boolean
    newExpectedMissDistance_km?: boolean
    collisionGroupId?: boolean
    collisionGroup?: boolean | CollisionGroupDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["evasionPlan"]>

  export type EvasionPlanSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    maneuverEpoch?: boolean
    thrustDirection?: boolean
    requiredDeltaV_m_s?: boolean
    newExpectedMissDistance_km?: boolean
    collisionGroupId?: boolean
    collisionGroup?: boolean | CollisionGroupDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["evasionPlan"]>

  export type EvasionPlanSelectScalar = {
    id?: boolean
    maneuverEpoch?: boolean
    thrustDirection?: boolean
    requiredDeltaV_m_s?: boolean
    newExpectedMissDistance_km?: boolean
    collisionGroupId?: boolean
  }

  export type EvasionPlanOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "maneuverEpoch" | "thrustDirection" | "requiredDeltaV_m_s" | "newExpectedMissDistance_km" | "collisionGroupId", ExtArgs["result"]["evasionPlan"]>
  export type EvasionPlanInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    collisionGroup?: boolean | CollisionGroupDefaultArgs<ExtArgs>
  }
  export type EvasionPlanIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    collisionGroup?: boolean | CollisionGroupDefaultArgs<ExtArgs>
  }
  export type EvasionPlanIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    collisionGroup?: boolean | CollisionGroupDefaultArgs<ExtArgs>
  }

  export type $EvasionPlanPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "EvasionPlan"
    objects: {
      collisionGroup: Prisma.$CollisionGroupPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      maneuverEpoch: Date
      thrustDirection: string
      requiredDeltaV_m_s: number
      newExpectedMissDistance_km: number
      collisionGroupId: string
    }, ExtArgs["result"]["evasionPlan"]>
    composites: {}
  }

  type EvasionPlanGetPayload<S extends boolean | null | undefined | EvasionPlanDefaultArgs> = $Result.GetResult<Prisma.$EvasionPlanPayload, S>

  type EvasionPlanCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<EvasionPlanFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: EvasionPlanCountAggregateInputType | true
    }

  export interface EvasionPlanDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['EvasionPlan'], meta: { name: 'EvasionPlan' } }
    /**
     * Find zero or one EvasionPlan that matches the filter.
     * @param {EvasionPlanFindUniqueArgs} args - Arguments to find a EvasionPlan
     * @example
     * // Get one EvasionPlan
     * const evasionPlan = await prisma.evasionPlan.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends EvasionPlanFindUniqueArgs>(args: SelectSubset<T, EvasionPlanFindUniqueArgs<ExtArgs>>): Prisma__EvasionPlanClient<$Result.GetResult<Prisma.$EvasionPlanPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one EvasionPlan that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {EvasionPlanFindUniqueOrThrowArgs} args - Arguments to find a EvasionPlan
     * @example
     * // Get one EvasionPlan
     * const evasionPlan = await prisma.evasionPlan.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends EvasionPlanFindUniqueOrThrowArgs>(args: SelectSubset<T, EvasionPlanFindUniqueOrThrowArgs<ExtArgs>>): Prisma__EvasionPlanClient<$Result.GetResult<Prisma.$EvasionPlanPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first EvasionPlan that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EvasionPlanFindFirstArgs} args - Arguments to find a EvasionPlan
     * @example
     * // Get one EvasionPlan
     * const evasionPlan = await prisma.evasionPlan.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends EvasionPlanFindFirstArgs>(args?: SelectSubset<T, EvasionPlanFindFirstArgs<ExtArgs>>): Prisma__EvasionPlanClient<$Result.GetResult<Prisma.$EvasionPlanPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first EvasionPlan that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EvasionPlanFindFirstOrThrowArgs} args - Arguments to find a EvasionPlan
     * @example
     * // Get one EvasionPlan
     * const evasionPlan = await prisma.evasionPlan.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends EvasionPlanFindFirstOrThrowArgs>(args?: SelectSubset<T, EvasionPlanFindFirstOrThrowArgs<ExtArgs>>): Prisma__EvasionPlanClient<$Result.GetResult<Prisma.$EvasionPlanPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more EvasionPlans that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EvasionPlanFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all EvasionPlans
     * const evasionPlans = await prisma.evasionPlan.findMany()
     * 
     * // Get first 10 EvasionPlans
     * const evasionPlans = await prisma.evasionPlan.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const evasionPlanWithIdOnly = await prisma.evasionPlan.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends EvasionPlanFindManyArgs>(args?: SelectSubset<T, EvasionPlanFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EvasionPlanPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a EvasionPlan.
     * @param {EvasionPlanCreateArgs} args - Arguments to create a EvasionPlan.
     * @example
     * // Create one EvasionPlan
     * const EvasionPlan = await prisma.evasionPlan.create({
     *   data: {
     *     // ... data to create a EvasionPlan
     *   }
     * })
     * 
     */
    create<T extends EvasionPlanCreateArgs>(args: SelectSubset<T, EvasionPlanCreateArgs<ExtArgs>>): Prisma__EvasionPlanClient<$Result.GetResult<Prisma.$EvasionPlanPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many EvasionPlans.
     * @param {EvasionPlanCreateManyArgs} args - Arguments to create many EvasionPlans.
     * @example
     * // Create many EvasionPlans
     * const evasionPlan = await prisma.evasionPlan.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends EvasionPlanCreateManyArgs>(args?: SelectSubset<T, EvasionPlanCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many EvasionPlans and returns the data saved in the database.
     * @param {EvasionPlanCreateManyAndReturnArgs} args - Arguments to create many EvasionPlans.
     * @example
     * // Create many EvasionPlans
     * const evasionPlan = await prisma.evasionPlan.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many EvasionPlans and only return the `id`
     * const evasionPlanWithIdOnly = await prisma.evasionPlan.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends EvasionPlanCreateManyAndReturnArgs>(args?: SelectSubset<T, EvasionPlanCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EvasionPlanPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a EvasionPlan.
     * @param {EvasionPlanDeleteArgs} args - Arguments to delete one EvasionPlan.
     * @example
     * // Delete one EvasionPlan
     * const EvasionPlan = await prisma.evasionPlan.delete({
     *   where: {
     *     // ... filter to delete one EvasionPlan
     *   }
     * })
     * 
     */
    delete<T extends EvasionPlanDeleteArgs>(args: SelectSubset<T, EvasionPlanDeleteArgs<ExtArgs>>): Prisma__EvasionPlanClient<$Result.GetResult<Prisma.$EvasionPlanPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one EvasionPlan.
     * @param {EvasionPlanUpdateArgs} args - Arguments to update one EvasionPlan.
     * @example
     * // Update one EvasionPlan
     * const evasionPlan = await prisma.evasionPlan.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends EvasionPlanUpdateArgs>(args: SelectSubset<T, EvasionPlanUpdateArgs<ExtArgs>>): Prisma__EvasionPlanClient<$Result.GetResult<Prisma.$EvasionPlanPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more EvasionPlans.
     * @param {EvasionPlanDeleteManyArgs} args - Arguments to filter EvasionPlans to delete.
     * @example
     * // Delete a few EvasionPlans
     * const { count } = await prisma.evasionPlan.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends EvasionPlanDeleteManyArgs>(args?: SelectSubset<T, EvasionPlanDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more EvasionPlans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EvasionPlanUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many EvasionPlans
     * const evasionPlan = await prisma.evasionPlan.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends EvasionPlanUpdateManyArgs>(args: SelectSubset<T, EvasionPlanUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more EvasionPlans and returns the data updated in the database.
     * @param {EvasionPlanUpdateManyAndReturnArgs} args - Arguments to update many EvasionPlans.
     * @example
     * // Update many EvasionPlans
     * const evasionPlan = await prisma.evasionPlan.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more EvasionPlans and only return the `id`
     * const evasionPlanWithIdOnly = await prisma.evasionPlan.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends EvasionPlanUpdateManyAndReturnArgs>(args: SelectSubset<T, EvasionPlanUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EvasionPlanPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one EvasionPlan.
     * @param {EvasionPlanUpsertArgs} args - Arguments to update or create a EvasionPlan.
     * @example
     * // Update or create a EvasionPlan
     * const evasionPlan = await prisma.evasionPlan.upsert({
     *   create: {
     *     // ... data to create a EvasionPlan
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the EvasionPlan we want to update
     *   }
     * })
     */
    upsert<T extends EvasionPlanUpsertArgs>(args: SelectSubset<T, EvasionPlanUpsertArgs<ExtArgs>>): Prisma__EvasionPlanClient<$Result.GetResult<Prisma.$EvasionPlanPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of EvasionPlans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EvasionPlanCountArgs} args - Arguments to filter EvasionPlans to count.
     * @example
     * // Count the number of EvasionPlans
     * const count = await prisma.evasionPlan.count({
     *   where: {
     *     // ... the filter for the EvasionPlans we want to count
     *   }
     * })
    **/
    count<T extends EvasionPlanCountArgs>(
      args?: Subset<T, EvasionPlanCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EvasionPlanCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a EvasionPlan.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EvasionPlanAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends EvasionPlanAggregateArgs>(args: Subset<T, EvasionPlanAggregateArgs>): Prisma.PrismaPromise<GetEvasionPlanAggregateType<T>>

    /**
     * Group by EvasionPlan.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EvasionPlanGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends EvasionPlanGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: EvasionPlanGroupByArgs['orderBy'] }
        : { orderBy?: EvasionPlanGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, EvasionPlanGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEvasionPlanGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the EvasionPlan model
   */
  readonly fields: EvasionPlanFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for EvasionPlan.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__EvasionPlanClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    collisionGroup<T extends CollisionGroupDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CollisionGroupDefaultArgs<ExtArgs>>): Prisma__CollisionGroupClient<$Result.GetResult<Prisma.$CollisionGroupPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the EvasionPlan model
   */
  interface EvasionPlanFieldRefs {
    readonly id: FieldRef<"EvasionPlan", 'String'>
    readonly maneuverEpoch: FieldRef<"EvasionPlan", 'DateTime'>
    readonly thrustDirection: FieldRef<"EvasionPlan", 'String'>
    readonly requiredDeltaV_m_s: FieldRef<"EvasionPlan", 'Float'>
    readonly newExpectedMissDistance_km: FieldRef<"EvasionPlan", 'Float'>
    readonly collisionGroupId: FieldRef<"EvasionPlan", 'String'>
  }
    

  // Custom InputTypes
  /**
   * EvasionPlan findUnique
   */
  export type EvasionPlanFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EvasionPlan
     */
    select?: EvasionPlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EvasionPlan
     */
    omit?: EvasionPlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EvasionPlanInclude<ExtArgs> | null
    /**
     * Filter, which EvasionPlan to fetch.
     */
    where: EvasionPlanWhereUniqueInput
  }

  /**
   * EvasionPlan findUniqueOrThrow
   */
  export type EvasionPlanFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EvasionPlan
     */
    select?: EvasionPlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EvasionPlan
     */
    omit?: EvasionPlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EvasionPlanInclude<ExtArgs> | null
    /**
     * Filter, which EvasionPlan to fetch.
     */
    where: EvasionPlanWhereUniqueInput
  }

  /**
   * EvasionPlan findFirst
   */
  export type EvasionPlanFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EvasionPlan
     */
    select?: EvasionPlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EvasionPlan
     */
    omit?: EvasionPlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EvasionPlanInclude<ExtArgs> | null
    /**
     * Filter, which EvasionPlan to fetch.
     */
    where?: EvasionPlanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EvasionPlans to fetch.
     */
    orderBy?: EvasionPlanOrderByWithRelationInput | EvasionPlanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for EvasionPlans.
     */
    cursor?: EvasionPlanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EvasionPlans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EvasionPlans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of EvasionPlans.
     */
    distinct?: EvasionPlanScalarFieldEnum | EvasionPlanScalarFieldEnum[]
  }

  /**
   * EvasionPlan findFirstOrThrow
   */
  export type EvasionPlanFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EvasionPlan
     */
    select?: EvasionPlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EvasionPlan
     */
    omit?: EvasionPlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EvasionPlanInclude<ExtArgs> | null
    /**
     * Filter, which EvasionPlan to fetch.
     */
    where?: EvasionPlanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EvasionPlans to fetch.
     */
    orderBy?: EvasionPlanOrderByWithRelationInput | EvasionPlanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for EvasionPlans.
     */
    cursor?: EvasionPlanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EvasionPlans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EvasionPlans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of EvasionPlans.
     */
    distinct?: EvasionPlanScalarFieldEnum | EvasionPlanScalarFieldEnum[]
  }

  /**
   * EvasionPlan findMany
   */
  export type EvasionPlanFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EvasionPlan
     */
    select?: EvasionPlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EvasionPlan
     */
    omit?: EvasionPlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EvasionPlanInclude<ExtArgs> | null
    /**
     * Filter, which EvasionPlans to fetch.
     */
    where?: EvasionPlanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EvasionPlans to fetch.
     */
    orderBy?: EvasionPlanOrderByWithRelationInput | EvasionPlanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing EvasionPlans.
     */
    cursor?: EvasionPlanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EvasionPlans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EvasionPlans.
     */
    skip?: number
    distinct?: EvasionPlanScalarFieldEnum | EvasionPlanScalarFieldEnum[]
  }

  /**
   * EvasionPlan create
   */
  export type EvasionPlanCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EvasionPlan
     */
    select?: EvasionPlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EvasionPlan
     */
    omit?: EvasionPlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EvasionPlanInclude<ExtArgs> | null
    /**
     * The data needed to create a EvasionPlan.
     */
    data: XOR<EvasionPlanCreateInput, EvasionPlanUncheckedCreateInput>
  }

  /**
   * EvasionPlan createMany
   */
  export type EvasionPlanCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many EvasionPlans.
     */
    data: EvasionPlanCreateManyInput | EvasionPlanCreateManyInput[]
  }

  /**
   * EvasionPlan createManyAndReturn
   */
  export type EvasionPlanCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EvasionPlan
     */
    select?: EvasionPlanSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the EvasionPlan
     */
    omit?: EvasionPlanOmit<ExtArgs> | null
    /**
     * The data used to create many EvasionPlans.
     */
    data: EvasionPlanCreateManyInput | EvasionPlanCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EvasionPlanIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * EvasionPlan update
   */
  export type EvasionPlanUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EvasionPlan
     */
    select?: EvasionPlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EvasionPlan
     */
    omit?: EvasionPlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EvasionPlanInclude<ExtArgs> | null
    /**
     * The data needed to update a EvasionPlan.
     */
    data: XOR<EvasionPlanUpdateInput, EvasionPlanUncheckedUpdateInput>
    /**
     * Choose, which EvasionPlan to update.
     */
    where: EvasionPlanWhereUniqueInput
  }

  /**
   * EvasionPlan updateMany
   */
  export type EvasionPlanUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update EvasionPlans.
     */
    data: XOR<EvasionPlanUpdateManyMutationInput, EvasionPlanUncheckedUpdateManyInput>
    /**
     * Filter which EvasionPlans to update
     */
    where?: EvasionPlanWhereInput
    /**
     * Limit how many EvasionPlans to update.
     */
    limit?: number
  }

  /**
   * EvasionPlan updateManyAndReturn
   */
  export type EvasionPlanUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EvasionPlan
     */
    select?: EvasionPlanSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the EvasionPlan
     */
    omit?: EvasionPlanOmit<ExtArgs> | null
    /**
     * The data used to update EvasionPlans.
     */
    data: XOR<EvasionPlanUpdateManyMutationInput, EvasionPlanUncheckedUpdateManyInput>
    /**
     * Filter which EvasionPlans to update
     */
    where?: EvasionPlanWhereInput
    /**
     * Limit how many EvasionPlans to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EvasionPlanIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * EvasionPlan upsert
   */
  export type EvasionPlanUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EvasionPlan
     */
    select?: EvasionPlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EvasionPlan
     */
    omit?: EvasionPlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EvasionPlanInclude<ExtArgs> | null
    /**
     * The filter to search for the EvasionPlan to update in case it exists.
     */
    where: EvasionPlanWhereUniqueInput
    /**
     * In case the EvasionPlan found by the `where` argument doesn't exist, create a new EvasionPlan with this data.
     */
    create: XOR<EvasionPlanCreateInput, EvasionPlanUncheckedCreateInput>
    /**
     * In case the EvasionPlan was found with the provided `where` argument, update it with this data.
     */
    update: XOR<EvasionPlanUpdateInput, EvasionPlanUncheckedUpdateInput>
  }

  /**
   * EvasionPlan delete
   */
  export type EvasionPlanDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EvasionPlan
     */
    select?: EvasionPlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EvasionPlan
     */
    omit?: EvasionPlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EvasionPlanInclude<ExtArgs> | null
    /**
     * Filter which EvasionPlan to delete.
     */
    where: EvasionPlanWhereUniqueInput
  }

  /**
   * EvasionPlan deleteMany
   */
  export type EvasionPlanDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which EvasionPlans to delete
     */
    where?: EvasionPlanWhereInput
    /**
     * Limit how many EvasionPlans to delete.
     */
    limit?: number
  }

  /**
   * EvasionPlan without action
   */
  export type EvasionPlanDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EvasionPlan
     */
    select?: EvasionPlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EvasionPlan
     */
    omit?: EvasionPlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EvasionPlanInclude<ExtArgs> | null
  }


  /**
   * Model SysInfo
   */

  export type AggregateSysInfo = {
    _count: SysInfoCountAggregateOutputType | null
    _min: SysInfoMinAggregateOutputType | null
    _max: SysInfoMaxAggregateOutputType | null
  }

  export type SysInfoMinAggregateOutputType = {
    key: string | null
    lastSuccessfulUpdate: Date | null
  }

  export type SysInfoMaxAggregateOutputType = {
    key: string | null
    lastSuccessfulUpdate: Date | null
  }

  export type SysInfoCountAggregateOutputType = {
    key: number
    lastSuccessfulUpdate: number
    _all: number
  }


  export type SysInfoMinAggregateInputType = {
    key?: true
    lastSuccessfulUpdate?: true
  }

  export type SysInfoMaxAggregateInputType = {
    key?: true
    lastSuccessfulUpdate?: true
  }

  export type SysInfoCountAggregateInputType = {
    key?: true
    lastSuccessfulUpdate?: true
    _all?: true
  }

  export type SysInfoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SysInfo to aggregate.
     */
    where?: SysInfoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SysInfos to fetch.
     */
    orderBy?: SysInfoOrderByWithRelationInput | SysInfoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SysInfoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SysInfos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SysInfos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SysInfos
    **/
    _count?: true | SysInfoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SysInfoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SysInfoMaxAggregateInputType
  }

  export type GetSysInfoAggregateType<T extends SysInfoAggregateArgs> = {
        [P in keyof T & keyof AggregateSysInfo]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSysInfo[P]>
      : GetScalarType<T[P], AggregateSysInfo[P]>
  }




  export type SysInfoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SysInfoWhereInput
    orderBy?: SysInfoOrderByWithAggregationInput | SysInfoOrderByWithAggregationInput[]
    by: SysInfoScalarFieldEnum[] | SysInfoScalarFieldEnum
    having?: SysInfoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SysInfoCountAggregateInputType | true
    _min?: SysInfoMinAggregateInputType
    _max?: SysInfoMaxAggregateInputType
  }

  export type SysInfoGroupByOutputType = {
    key: string
    lastSuccessfulUpdate: Date
    _count: SysInfoCountAggregateOutputType | null
    _min: SysInfoMinAggregateOutputType | null
    _max: SysInfoMaxAggregateOutputType | null
  }

  type GetSysInfoGroupByPayload<T extends SysInfoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SysInfoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SysInfoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SysInfoGroupByOutputType[P]>
            : GetScalarType<T[P], SysInfoGroupByOutputType[P]>
        }
      >
    >


  export type SysInfoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    key?: boolean
    lastSuccessfulUpdate?: boolean
  }, ExtArgs["result"]["sysInfo"]>

  export type SysInfoSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    key?: boolean
    lastSuccessfulUpdate?: boolean
  }, ExtArgs["result"]["sysInfo"]>

  export type SysInfoSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    key?: boolean
    lastSuccessfulUpdate?: boolean
  }, ExtArgs["result"]["sysInfo"]>

  export type SysInfoSelectScalar = {
    key?: boolean
    lastSuccessfulUpdate?: boolean
  }

  export type SysInfoOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"key" | "lastSuccessfulUpdate", ExtArgs["result"]["sysInfo"]>

  export type $SysInfoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SysInfo"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      key: string
      lastSuccessfulUpdate: Date
    }, ExtArgs["result"]["sysInfo"]>
    composites: {}
  }

  type SysInfoGetPayload<S extends boolean | null | undefined | SysInfoDefaultArgs> = $Result.GetResult<Prisma.$SysInfoPayload, S>

  type SysInfoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SysInfoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SysInfoCountAggregateInputType | true
    }

  export interface SysInfoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SysInfo'], meta: { name: 'SysInfo' } }
    /**
     * Find zero or one SysInfo that matches the filter.
     * @param {SysInfoFindUniqueArgs} args - Arguments to find a SysInfo
     * @example
     * // Get one SysInfo
     * const sysInfo = await prisma.sysInfo.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SysInfoFindUniqueArgs>(args: SelectSubset<T, SysInfoFindUniqueArgs<ExtArgs>>): Prisma__SysInfoClient<$Result.GetResult<Prisma.$SysInfoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SysInfo that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SysInfoFindUniqueOrThrowArgs} args - Arguments to find a SysInfo
     * @example
     * // Get one SysInfo
     * const sysInfo = await prisma.sysInfo.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SysInfoFindUniqueOrThrowArgs>(args: SelectSubset<T, SysInfoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SysInfoClient<$Result.GetResult<Prisma.$SysInfoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SysInfo that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SysInfoFindFirstArgs} args - Arguments to find a SysInfo
     * @example
     * // Get one SysInfo
     * const sysInfo = await prisma.sysInfo.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SysInfoFindFirstArgs>(args?: SelectSubset<T, SysInfoFindFirstArgs<ExtArgs>>): Prisma__SysInfoClient<$Result.GetResult<Prisma.$SysInfoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SysInfo that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SysInfoFindFirstOrThrowArgs} args - Arguments to find a SysInfo
     * @example
     * // Get one SysInfo
     * const sysInfo = await prisma.sysInfo.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SysInfoFindFirstOrThrowArgs>(args?: SelectSubset<T, SysInfoFindFirstOrThrowArgs<ExtArgs>>): Prisma__SysInfoClient<$Result.GetResult<Prisma.$SysInfoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SysInfos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SysInfoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SysInfos
     * const sysInfos = await prisma.sysInfo.findMany()
     * 
     * // Get first 10 SysInfos
     * const sysInfos = await prisma.sysInfo.findMany({ take: 10 })
     * 
     * // Only select the `key`
     * const sysInfoWithKeyOnly = await prisma.sysInfo.findMany({ select: { key: true } })
     * 
     */
    findMany<T extends SysInfoFindManyArgs>(args?: SelectSubset<T, SysInfoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SysInfoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SysInfo.
     * @param {SysInfoCreateArgs} args - Arguments to create a SysInfo.
     * @example
     * // Create one SysInfo
     * const SysInfo = await prisma.sysInfo.create({
     *   data: {
     *     // ... data to create a SysInfo
     *   }
     * })
     * 
     */
    create<T extends SysInfoCreateArgs>(args: SelectSubset<T, SysInfoCreateArgs<ExtArgs>>): Prisma__SysInfoClient<$Result.GetResult<Prisma.$SysInfoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SysInfos.
     * @param {SysInfoCreateManyArgs} args - Arguments to create many SysInfos.
     * @example
     * // Create many SysInfos
     * const sysInfo = await prisma.sysInfo.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SysInfoCreateManyArgs>(args?: SelectSubset<T, SysInfoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SysInfos and returns the data saved in the database.
     * @param {SysInfoCreateManyAndReturnArgs} args - Arguments to create many SysInfos.
     * @example
     * // Create many SysInfos
     * const sysInfo = await prisma.sysInfo.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SysInfos and only return the `key`
     * const sysInfoWithKeyOnly = await prisma.sysInfo.createManyAndReturn({
     *   select: { key: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SysInfoCreateManyAndReturnArgs>(args?: SelectSubset<T, SysInfoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SysInfoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SysInfo.
     * @param {SysInfoDeleteArgs} args - Arguments to delete one SysInfo.
     * @example
     * // Delete one SysInfo
     * const SysInfo = await prisma.sysInfo.delete({
     *   where: {
     *     // ... filter to delete one SysInfo
     *   }
     * })
     * 
     */
    delete<T extends SysInfoDeleteArgs>(args: SelectSubset<T, SysInfoDeleteArgs<ExtArgs>>): Prisma__SysInfoClient<$Result.GetResult<Prisma.$SysInfoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SysInfo.
     * @param {SysInfoUpdateArgs} args - Arguments to update one SysInfo.
     * @example
     * // Update one SysInfo
     * const sysInfo = await prisma.sysInfo.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SysInfoUpdateArgs>(args: SelectSubset<T, SysInfoUpdateArgs<ExtArgs>>): Prisma__SysInfoClient<$Result.GetResult<Prisma.$SysInfoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SysInfos.
     * @param {SysInfoDeleteManyArgs} args - Arguments to filter SysInfos to delete.
     * @example
     * // Delete a few SysInfos
     * const { count } = await prisma.sysInfo.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SysInfoDeleteManyArgs>(args?: SelectSubset<T, SysInfoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SysInfos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SysInfoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SysInfos
     * const sysInfo = await prisma.sysInfo.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SysInfoUpdateManyArgs>(args: SelectSubset<T, SysInfoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SysInfos and returns the data updated in the database.
     * @param {SysInfoUpdateManyAndReturnArgs} args - Arguments to update many SysInfos.
     * @example
     * // Update many SysInfos
     * const sysInfo = await prisma.sysInfo.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SysInfos and only return the `key`
     * const sysInfoWithKeyOnly = await prisma.sysInfo.updateManyAndReturn({
     *   select: { key: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SysInfoUpdateManyAndReturnArgs>(args: SelectSubset<T, SysInfoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SysInfoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SysInfo.
     * @param {SysInfoUpsertArgs} args - Arguments to update or create a SysInfo.
     * @example
     * // Update or create a SysInfo
     * const sysInfo = await prisma.sysInfo.upsert({
     *   create: {
     *     // ... data to create a SysInfo
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SysInfo we want to update
     *   }
     * })
     */
    upsert<T extends SysInfoUpsertArgs>(args: SelectSubset<T, SysInfoUpsertArgs<ExtArgs>>): Prisma__SysInfoClient<$Result.GetResult<Prisma.$SysInfoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SysInfos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SysInfoCountArgs} args - Arguments to filter SysInfos to count.
     * @example
     * // Count the number of SysInfos
     * const count = await prisma.sysInfo.count({
     *   where: {
     *     // ... the filter for the SysInfos we want to count
     *   }
     * })
    **/
    count<T extends SysInfoCountArgs>(
      args?: Subset<T, SysInfoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SysInfoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SysInfo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SysInfoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SysInfoAggregateArgs>(args: Subset<T, SysInfoAggregateArgs>): Prisma.PrismaPromise<GetSysInfoAggregateType<T>>

    /**
     * Group by SysInfo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SysInfoGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SysInfoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SysInfoGroupByArgs['orderBy'] }
        : { orderBy?: SysInfoGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SysInfoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSysInfoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SysInfo model
   */
  readonly fields: SysInfoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SysInfo.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SysInfoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SysInfo model
   */
  interface SysInfoFieldRefs {
    readonly key: FieldRef<"SysInfo", 'String'>
    readonly lastSuccessfulUpdate: FieldRef<"SysInfo", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SysInfo findUnique
   */
  export type SysInfoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SysInfo
     */
    select?: SysInfoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SysInfo
     */
    omit?: SysInfoOmit<ExtArgs> | null
    /**
     * Filter, which SysInfo to fetch.
     */
    where: SysInfoWhereUniqueInput
  }

  /**
   * SysInfo findUniqueOrThrow
   */
  export type SysInfoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SysInfo
     */
    select?: SysInfoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SysInfo
     */
    omit?: SysInfoOmit<ExtArgs> | null
    /**
     * Filter, which SysInfo to fetch.
     */
    where: SysInfoWhereUniqueInput
  }

  /**
   * SysInfo findFirst
   */
  export type SysInfoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SysInfo
     */
    select?: SysInfoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SysInfo
     */
    omit?: SysInfoOmit<ExtArgs> | null
    /**
     * Filter, which SysInfo to fetch.
     */
    where?: SysInfoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SysInfos to fetch.
     */
    orderBy?: SysInfoOrderByWithRelationInput | SysInfoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SysInfos.
     */
    cursor?: SysInfoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SysInfos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SysInfos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SysInfos.
     */
    distinct?: SysInfoScalarFieldEnum | SysInfoScalarFieldEnum[]
  }

  /**
   * SysInfo findFirstOrThrow
   */
  export type SysInfoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SysInfo
     */
    select?: SysInfoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SysInfo
     */
    omit?: SysInfoOmit<ExtArgs> | null
    /**
     * Filter, which SysInfo to fetch.
     */
    where?: SysInfoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SysInfos to fetch.
     */
    orderBy?: SysInfoOrderByWithRelationInput | SysInfoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SysInfos.
     */
    cursor?: SysInfoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SysInfos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SysInfos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SysInfos.
     */
    distinct?: SysInfoScalarFieldEnum | SysInfoScalarFieldEnum[]
  }

  /**
   * SysInfo findMany
   */
  export type SysInfoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SysInfo
     */
    select?: SysInfoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SysInfo
     */
    omit?: SysInfoOmit<ExtArgs> | null
    /**
     * Filter, which SysInfos to fetch.
     */
    where?: SysInfoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SysInfos to fetch.
     */
    orderBy?: SysInfoOrderByWithRelationInput | SysInfoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SysInfos.
     */
    cursor?: SysInfoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SysInfos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SysInfos.
     */
    skip?: number
    distinct?: SysInfoScalarFieldEnum | SysInfoScalarFieldEnum[]
  }

  /**
   * SysInfo create
   */
  export type SysInfoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SysInfo
     */
    select?: SysInfoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SysInfo
     */
    omit?: SysInfoOmit<ExtArgs> | null
    /**
     * The data needed to create a SysInfo.
     */
    data: XOR<SysInfoCreateInput, SysInfoUncheckedCreateInput>
  }

  /**
   * SysInfo createMany
   */
  export type SysInfoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SysInfos.
     */
    data: SysInfoCreateManyInput | SysInfoCreateManyInput[]
  }

  /**
   * SysInfo createManyAndReturn
   */
  export type SysInfoCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SysInfo
     */
    select?: SysInfoSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SysInfo
     */
    omit?: SysInfoOmit<ExtArgs> | null
    /**
     * The data used to create many SysInfos.
     */
    data: SysInfoCreateManyInput | SysInfoCreateManyInput[]
  }

  /**
   * SysInfo update
   */
  export type SysInfoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SysInfo
     */
    select?: SysInfoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SysInfo
     */
    omit?: SysInfoOmit<ExtArgs> | null
    /**
     * The data needed to update a SysInfo.
     */
    data: XOR<SysInfoUpdateInput, SysInfoUncheckedUpdateInput>
    /**
     * Choose, which SysInfo to update.
     */
    where: SysInfoWhereUniqueInput
  }

  /**
   * SysInfo updateMany
   */
  export type SysInfoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SysInfos.
     */
    data: XOR<SysInfoUpdateManyMutationInput, SysInfoUncheckedUpdateManyInput>
    /**
     * Filter which SysInfos to update
     */
    where?: SysInfoWhereInput
    /**
     * Limit how many SysInfos to update.
     */
    limit?: number
  }

  /**
   * SysInfo updateManyAndReturn
   */
  export type SysInfoUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SysInfo
     */
    select?: SysInfoSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SysInfo
     */
    omit?: SysInfoOmit<ExtArgs> | null
    /**
     * The data used to update SysInfos.
     */
    data: XOR<SysInfoUpdateManyMutationInput, SysInfoUncheckedUpdateManyInput>
    /**
     * Filter which SysInfos to update
     */
    where?: SysInfoWhereInput
    /**
     * Limit how many SysInfos to update.
     */
    limit?: number
  }

  /**
   * SysInfo upsert
   */
  export type SysInfoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SysInfo
     */
    select?: SysInfoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SysInfo
     */
    omit?: SysInfoOmit<ExtArgs> | null
    /**
     * The filter to search for the SysInfo to update in case it exists.
     */
    where: SysInfoWhereUniqueInput
    /**
     * In case the SysInfo found by the `where` argument doesn't exist, create a new SysInfo with this data.
     */
    create: XOR<SysInfoCreateInput, SysInfoUncheckedCreateInput>
    /**
     * In case the SysInfo was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SysInfoUpdateInput, SysInfoUncheckedUpdateInput>
  }

  /**
   * SysInfo delete
   */
  export type SysInfoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SysInfo
     */
    select?: SysInfoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SysInfo
     */
    omit?: SysInfoOmit<ExtArgs> | null
    /**
     * Filter which SysInfo to delete.
     */
    where: SysInfoWhereUniqueInput
  }

  /**
   * SysInfo deleteMany
   */
  export type SysInfoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SysInfos to delete
     */
    where?: SysInfoWhereInput
    /**
     * Limit how many SysInfos to delete.
     */
    limit?: number
  }

  /**
   * SysInfo without action
   */
  export type SysInfoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SysInfo
     */
    select?: SysInfoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SysInfo
     */
    omit?: SysInfoOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    name: 'name',
    email: 'email',
    password: 'password'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const SatelliteScalarFieldEnum: {
    noradId: 'noradId',
    name: 'name',
    type: 'type',
    tle0: 'tle0',
    tle1: 'tle1',
    tle2: 'tle2',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type SatelliteScalarFieldEnum = (typeof SatelliteScalarFieldEnum)[keyof typeof SatelliteScalarFieldEnum]


  export const CDMScalarFieldEnum: {
    id: 'id',
    minRange: 'minRange',
    tca: 'tca',
    risk: 'risk',
    sourceCreatedAt: 'sourceCreatedAt',
    collisionGroupId: 'collisionGroupId'
  };

  export type CDMScalarFieldEnum = (typeof CDMScalarFieldEnum)[keyof typeof CDMScalarFieldEnum]


  export const CollisionGroupScalarFieldEnum: {
    id: 'id',
    riskProbability: 'riskProbability',
    isCollision: 'isCollision',
    createdAt: 'createdAt',
    tca: 'tca'
  };

  export type CollisionGroupScalarFieldEnum = (typeof CollisionGroupScalarFieldEnum)[keyof typeof CollisionGroupScalarFieldEnum]


  export const EvasionPlanScalarFieldEnum: {
    id: 'id',
    maneuverEpoch: 'maneuverEpoch',
    thrustDirection: 'thrustDirection',
    requiredDeltaV_m_s: 'requiredDeltaV_m_s',
    newExpectedMissDistance_km: 'newExpectedMissDistance_km',
    collisionGroupId: 'collisionGroupId'
  };

  export type EvasionPlanScalarFieldEnum = (typeof EvasionPlanScalarFieldEnum)[keyof typeof EvasionPlanScalarFieldEnum]


  export const SysInfoScalarFieldEnum: {
    key: 'key',
    lastSuccessfulUpdate: 'lastSuccessfulUpdate'
  };

  export type SysInfoScalarFieldEnum = (typeof SysInfoScalarFieldEnum)[keyof typeof SysInfoScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    satellites?: SatelliteListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    satellites?: SatelliteOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    name?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    satellites?: SatelliteListRelationFilter
  }, "id" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    name?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    password?: StringWithAggregatesFilter<"User"> | string
  }

  export type SatelliteWhereInput = {
    AND?: SatelliteWhereInput | SatelliteWhereInput[]
    OR?: SatelliteWhereInput[]
    NOT?: SatelliteWhereInput | SatelliteWhereInput[]
    noradId?: IntFilter<"Satellite"> | number
    name?: StringFilter<"Satellite"> | string
    type?: StringFilter<"Satellite"> | string
    tle0?: StringFilter<"Satellite"> | string
    tle1?: StringFilter<"Satellite"> | string
    tle2?: StringFilter<"Satellite"> | string
    createdAt?: DateTimeFilter<"Satellite"> | Date | string
    updatedAt?: DateTimeFilter<"Satellite"> | Date | string
    user?: UserListRelationFilter
    CollisionGroups?: CollisionGroupListRelationFilter
  }

  export type SatelliteOrderByWithRelationInput = {
    noradId?: SortOrder
    name?: SortOrder
    type?: SortOrder
    tle0?: SortOrder
    tle1?: SortOrder
    tle2?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    user?: UserOrderByRelationAggregateInput
    CollisionGroups?: CollisionGroupOrderByRelationAggregateInput
  }

  export type SatelliteWhereUniqueInput = Prisma.AtLeast<{
    noradId?: number
    AND?: SatelliteWhereInput | SatelliteWhereInput[]
    OR?: SatelliteWhereInput[]
    NOT?: SatelliteWhereInput | SatelliteWhereInput[]
    name?: StringFilter<"Satellite"> | string
    type?: StringFilter<"Satellite"> | string
    tle0?: StringFilter<"Satellite"> | string
    tle1?: StringFilter<"Satellite"> | string
    tle2?: StringFilter<"Satellite"> | string
    createdAt?: DateTimeFilter<"Satellite"> | Date | string
    updatedAt?: DateTimeFilter<"Satellite"> | Date | string
    user?: UserListRelationFilter
    CollisionGroups?: CollisionGroupListRelationFilter
  }, "noradId">

  export type SatelliteOrderByWithAggregationInput = {
    noradId?: SortOrder
    name?: SortOrder
    type?: SortOrder
    tle0?: SortOrder
    tle1?: SortOrder
    tle2?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: SatelliteCountOrderByAggregateInput
    _avg?: SatelliteAvgOrderByAggregateInput
    _max?: SatelliteMaxOrderByAggregateInput
    _min?: SatelliteMinOrderByAggregateInput
    _sum?: SatelliteSumOrderByAggregateInput
  }

  export type SatelliteScalarWhereWithAggregatesInput = {
    AND?: SatelliteScalarWhereWithAggregatesInput | SatelliteScalarWhereWithAggregatesInput[]
    OR?: SatelliteScalarWhereWithAggregatesInput[]
    NOT?: SatelliteScalarWhereWithAggregatesInput | SatelliteScalarWhereWithAggregatesInput[]
    noradId?: IntWithAggregatesFilter<"Satellite"> | number
    name?: StringWithAggregatesFilter<"Satellite"> | string
    type?: StringWithAggregatesFilter<"Satellite"> | string
    tle0?: StringWithAggregatesFilter<"Satellite"> | string
    tle1?: StringWithAggregatesFilter<"Satellite"> | string
    tle2?: StringWithAggregatesFilter<"Satellite"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Satellite"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Satellite"> | Date | string
  }

  export type CDMWhereInput = {
    AND?: CDMWhereInput | CDMWhereInput[]
    OR?: CDMWhereInput[]
    NOT?: CDMWhereInput | CDMWhereInput[]
    id?: StringFilter<"CDM"> | string
    minRange?: IntFilter<"CDM"> | number
    tca?: DateTimeFilter<"CDM"> | Date | string
    risk?: FloatFilter<"CDM"> | number
    sourceCreatedAt?: DateTimeFilter<"CDM"> | Date | string
    collisionGroupId?: StringFilter<"CDM"> | string
    collisionGroup?: XOR<CollisionGroupScalarRelationFilter, CollisionGroupWhereInput>
  }

  export type CDMOrderByWithRelationInput = {
    id?: SortOrder
    minRange?: SortOrder
    tca?: SortOrder
    risk?: SortOrder
    sourceCreatedAt?: SortOrder
    collisionGroupId?: SortOrder
    collisionGroup?: CollisionGroupOrderByWithRelationInput
  }

  export type CDMWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CDMWhereInput | CDMWhereInput[]
    OR?: CDMWhereInput[]
    NOT?: CDMWhereInput | CDMWhereInput[]
    minRange?: IntFilter<"CDM"> | number
    tca?: DateTimeFilter<"CDM"> | Date | string
    risk?: FloatFilter<"CDM"> | number
    sourceCreatedAt?: DateTimeFilter<"CDM"> | Date | string
    collisionGroupId?: StringFilter<"CDM"> | string
    collisionGroup?: XOR<CollisionGroupScalarRelationFilter, CollisionGroupWhereInput>
  }, "id">

  export type CDMOrderByWithAggregationInput = {
    id?: SortOrder
    minRange?: SortOrder
    tca?: SortOrder
    risk?: SortOrder
    sourceCreatedAt?: SortOrder
    collisionGroupId?: SortOrder
    _count?: CDMCountOrderByAggregateInput
    _avg?: CDMAvgOrderByAggregateInput
    _max?: CDMMaxOrderByAggregateInput
    _min?: CDMMinOrderByAggregateInput
    _sum?: CDMSumOrderByAggregateInput
  }

  export type CDMScalarWhereWithAggregatesInput = {
    AND?: CDMScalarWhereWithAggregatesInput | CDMScalarWhereWithAggregatesInput[]
    OR?: CDMScalarWhereWithAggregatesInput[]
    NOT?: CDMScalarWhereWithAggregatesInput | CDMScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"CDM"> | string
    minRange?: IntWithAggregatesFilter<"CDM"> | number
    tca?: DateTimeWithAggregatesFilter<"CDM"> | Date | string
    risk?: FloatWithAggregatesFilter<"CDM"> | number
    sourceCreatedAt?: DateTimeWithAggregatesFilter<"CDM"> | Date | string
    collisionGroupId?: StringWithAggregatesFilter<"CDM"> | string
  }

  export type CollisionGroupWhereInput = {
    AND?: CollisionGroupWhereInput | CollisionGroupWhereInput[]
    OR?: CollisionGroupWhereInput[]
    NOT?: CollisionGroupWhereInput | CollisionGroupWhereInput[]
    id?: StringFilter<"CollisionGroup"> | string
    riskProbability?: FloatFilter<"CollisionGroup"> | number
    isCollision?: BoolFilter<"CollisionGroup"> | boolean
    createdAt?: DateTimeFilter<"CollisionGroup"> | Date | string
    tca?: DateTimeFilter<"CollisionGroup"> | Date | string
    cdms?: CDMListRelationFilter
    satellites?: SatelliteListRelationFilter
    EvasionPlan?: XOR<EvasionPlanNullableScalarRelationFilter, EvasionPlanWhereInput> | null
  }

  export type CollisionGroupOrderByWithRelationInput = {
    id?: SortOrder
    riskProbability?: SortOrder
    isCollision?: SortOrder
    createdAt?: SortOrder
    tca?: SortOrder
    cdms?: CDMOrderByRelationAggregateInput
    satellites?: SatelliteOrderByRelationAggregateInput
    EvasionPlan?: EvasionPlanOrderByWithRelationInput
  }

  export type CollisionGroupWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CollisionGroupWhereInput | CollisionGroupWhereInput[]
    OR?: CollisionGroupWhereInput[]
    NOT?: CollisionGroupWhereInput | CollisionGroupWhereInput[]
    riskProbability?: FloatFilter<"CollisionGroup"> | number
    isCollision?: BoolFilter<"CollisionGroup"> | boolean
    createdAt?: DateTimeFilter<"CollisionGroup"> | Date | string
    tca?: DateTimeFilter<"CollisionGroup"> | Date | string
    cdms?: CDMListRelationFilter
    satellites?: SatelliteListRelationFilter
    EvasionPlan?: XOR<EvasionPlanNullableScalarRelationFilter, EvasionPlanWhereInput> | null
  }, "id">

  export type CollisionGroupOrderByWithAggregationInput = {
    id?: SortOrder
    riskProbability?: SortOrder
    isCollision?: SortOrder
    createdAt?: SortOrder
    tca?: SortOrder
    _count?: CollisionGroupCountOrderByAggregateInput
    _avg?: CollisionGroupAvgOrderByAggregateInput
    _max?: CollisionGroupMaxOrderByAggregateInput
    _min?: CollisionGroupMinOrderByAggregateInput
    _sum?: CollisionGroupSumOrderByAggregateInput
  }

  export type CollisionGroupScalarWhereWithAggregatesInput = {
    AND?: CollisionGroupScalarWhereWithAggregatesInput | CollisionGroupScalarWhereWithAggregatesInput[]
    OR?: CollisionGroupScalarWhereWithAggregatesInput[]
    NOT?: CollisionGroupScalarWhereWithAggregatesInput | CollisionGroupScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"CollisionGroup"> | string
    riskProbability?: FloatWithAggregatesFilter<"CollisionGroup"> | number
    isCollision?: BoolWithAggregatesFilter<"CollisionGroup"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"CollisionGroup"> | Date | string
    tca?: DateTimeWithAggregatesFilter<"CollisionGroup"> | Date | string
  }

  export type EvasionPlanWhereInput = {
    AND?: EvasionPlanWhereInput | EvasionPlanWhereInput[]
    OR?: EvasionPlanWhereInput[]
    NOT?: EvasionPlanWhereInput | EvasionPlanWhereInput[]
    id?: StringFilter<"EvasionPlan"> | string
    maneuverEpoch?: DateTimeFilter<"EvasionPlan"> | Date | string
    thrustDirection?: StringFilter<"EvasionPlan"> | string
    requiredDeltaV_m_s?: FloatFilter<"EvasionPlan"> | number
    newExpectedMissDistance_km?: FloatFilter<"EvasionPlan"> | number
    collisionGroupId?: StringFilter<"EvasionPlan"> | string
    collisionGroup?: XOR<CollisionGroupScalarRelationFilter, CollisionGroupWhereInput>
  }

  export type EvasionPlanOrderByWithRelationInput = {
    id?: SortOrder
    maneuverEpoch?: SortOrder
    thrustDirection?: SortOrder
    requiredDeltaV_m_s?: SortOrder
    newExpectedMissDistance_km?: SortOrder
    collisionGroupId?: SortOrder
    collisionGroup?: CollisionGroupOrderByWithRelationInput
  }

  export type EvasionPlanWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    collisionGroupId?: string
    AND?: EvasionPlanWhereInput | EvasionPlanWhereInput[]
    OR?: EvasionPlanWhereInput[]
    NOT?: EvasionPlanWhereInput | EvasionPlanWhereInput[]
    maneuverEpoch?: DateTimeFilter<"EvasionPlan"> | Date | string
    thrustDirection?: StringFilter<"EvasionPlan"> | string
    requiredDeltaV_m_s?: FloatFilter<"EvasionPlan"> | number
    newExpectedMissDistance_km?: FloatFilter<"EvasionPlan"> | number
    collisionGroup?: XOR<CollisionGroupScalarRelationFilter, CollisionGroupWhereInput>
  }, "id" | "collisionGroupId">

  export type EvasionPlanOrderByWithAggregationInput = {
    id?: SortOrder
    maneuverEpoch?: SortOrder
    thrustDirection?: SortOrder
    requiredDeltaV_m_s?: SortOrder
    newExpectedMissDistance_km?: SortOrder
    collisionGroupId?: SortOrder
    _count?: EvasionPlanCountOrderByAggregateInput
    _avg?: EvasionPlanAvgOrderByAggregateInput
    _max?: EvasionPlanMaxOrderByAggregateInput
    _min?: EvasionPlanMinOrderByAggregateInput
    _sum?: EvasionPlanSumOrderByAggregateInput
  }

  export type EvasionPlanScalarWhereWithAggregatesInput = {
    AND?: EvasionPlanScalarWhereWithAggregatesInput | EvasionPlanScalarWhereWithAggregatesInput[]
    OR?: EvasionPlanScalarWhereWithAggregatesInput[]
    NOT?: EvasionPlanScalarWhereWithAggregatesInput | EvasionPlanScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"EvasionPlan"> | string
    maneuverEpoch?: DateTimeWithAggregatesFilter<"EvasionPlan"> | Date | string
    thrustDirection?: StringWithAggregatesFilter<"EvasionPlan"> | string
    requiredDeltaV_m_s?: FloatWithAggregatesFilter<"EvasionPlan"> | number
    newExpectedMissDistance_km?: FloatWithAggregatesFilter<"EvasionPlan"> | number
    collisionGroupId?: StringWithAggregatesFilter<"EvasionPlan"> | string
  }

  export type SysInfoWhereInput = {
    AND?: SysInfoWhereInput | SysInfoWhereInput[]
    OR?: SysInfoWhereInput[]
    NOT?: SysInfoWhereInput | SysInfoWhereInput[]
    key?: StringFilter<"SysInfo"> | string
    lastSuccessfulUpdate?: DateTimeFilter<"SysInfo"> | Date | string
  }

  export type SysInfoOrderByWithRelationInput = {
    key?: SortOrder
    lastSuccessfulUpdate?: SortOrder
  }

  export type SysInfoWhereUniqueInput = Prisma.AtLeast<{
    key?: string
    AND?: SysInfoWhereInput | SysInfoWhereInput[]
    OR?: SysInfoWhereInput[]
    NOT?: SysInfoWhereInput | SysInfoWhereInput[]
    lastSuccessfulUpdate?: DateTimeFilter<"SysInfo"> | Date | string
  }, "key">

  export type SysInfoOrderByWithAggregationInput = {
    key?: SortOrder
    lastSuccessfulUpdate?: SortOrder
    _count?: SysInfoCountOrderByAggregateInput
    _max?: SysInfoMaxOrderByAggregateInput
    _min?: SysInfoMinOrderByAggregateInput
  }

  export type SysInfoScalarWhereWithAggregatesInput = {
    AND?: SysInfoScalarWhereWithAggregatesInput | SysInfoScalarWhereWithAggregatesInput[]
    OR?: SysInfoScalarWhereWithAggregatesInput[]
    NOT?: SysInfoScalarWhereWithAggregatesInput | SysInfoScalarWhereWithAggregatesInput[]
    key?: StringWithAggregatesFilter<"SysInfo"> | string
    lastSuccessfulUpdate?: DateTimeWithAggregatesFilter<"SysInfo"> | Date | string
  }

  export type UserCreateInput = {
    id?: string
    name: string
    email: string
    password: string
    satellites?: SatelliteCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    name: string
    email: string
    password: string
    satellites?: SatelliteUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    satellites?: SatelliteUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    satellites?: SatelliteUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    name: string
    email: string
    password: string
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
  }

  export type SatelliteCreateInput = {
    noradId: number
    name: string
    type: string
    tle0: string
    tle1: string
    tle2: string
    createdAt?: Date | string
    updatedAt?: Date | string
    user?: UserCreateNestedManyWithoutSatellitesInput
    CollisionGroups?: CollisionGroupCreateNestedManyWithoutSatellitesInput
  }

  export type SatelliteUncheckedCreateInput = {
    noradId: number
    name: string
    type: string
    tle0: string
    tle1: string
    tle2: string
    createdAt?: Date | string
    updatedAt?: Date | string
    user?: UserUncheckedCreateNestedManyWithoutSatellitesInput
    CollisionGroups?: CollisionGroupUncheckedCreateNestedManyWithoutSatellitesInput
  }

  export type SatelliteUpdateInput = {
    noradId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    tle0?: StringFieldUpdateOperationsInput | string
    tle1?: StringFieldUpdateOperationsInput | string
    tle2?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateManyWithoutSatellitesNestedInput
    CollisionGroups?: CollisionGroupUpdateManyWithoutSatellitesNestedInput
  }

  export type SatelliteUncheckedUpdateInput = {
    noradId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    tle0?: StringFieldUpdateOperationsInput | string
    tle1?: StringFieldUpdateOperationsInput | string
    tle2?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUncheckedUpdateManyWithoutSatellitesNestedInput
    CollisionGroups?: CollisionGroupUncheckedUpdateManyWithoutSatellitesNestedInput
  }

  export type SatelliteCreateManyInput = {
    noradId: number
    name: string
    type: string
    tle0: string
    tle1: string
    tle2: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SatelliteUpdateManyMutationInput = {
    noradId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    tle0?: StringFieldUpdateOperationsInput | string
    tle1?: StringFieldUpdateOperationsInput | string
    tle2?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SatelliteUncheckedUpdateManyInput = {
    noradId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    tle0?: StringFieldUpdateOperationsInput | string
    tle1?: StringFieldUpdateOperationsInput | string
    tle2?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CDMCreateInput = {
    id?: string
    minRange: number
    tca: Date | string
    risk: number
    sourceCreatedAt: Date | string
    collisionGroup: CollisionGroupCreateNestedOneWithoutCdmsInput
  }

  export type CDMUncheckedCreateInput = {
    id?: string
    minRange: number
    tca: Date | string
    risk: number
    sourceCreatedAt: Date | string
    collisionGroupId: string
  }

  export type CDMUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    minRange?: IntFieldUpdateOperationsInput | number
    tca?: DateTimeFieldUpdateOperationsInput | Date | string
    risk?: FloatFieldUpdateOperationsInput | number
    sourceCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    collisionGroup?: CollisionGroupUpdateOneRequiredWithoutCdmsNestedInput
  }

  export type CDMUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    minRange?: IntFieldUpdateOperationsInput | number
    tca?: DateTimeFieldUpdateOperationsInput | Date | string
    risk?: FloatFieldUpdateOperationsInput | number
    sourceCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    collisionGroupId?: StringFieldUpdateOperationsInput | string
  }

  export type CDMCreateManyInput = {
    id?: string
    minRange: number
    tca: Date | string
    risk: number
    sourceCreatedAt: Date | string
    collisionGroupId: string
  }

  export type CDMUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    minRange?: IntFieldUpdateOperationsInput | number
    tca?: DateTimeFieldUpdateOperationsInput | Date | string
    risk?: FloatFieldUpdateOperationsInput | number
    sourceCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CDMUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    minRange?: IntFieldUpdateOperationsInput | number
    tca?: DateTimeFieldUpdateOperationsInput | Date | string
    risk?: FloatFieldUpdateOperationsInput | number
    sourceCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    collisionGroupId?: StringFieldUpdateOperationsInput | string
  }

  export type CollisionGroupCreateInput = {
    id?: string
    riskProbability: number
    isCollision: boolean
    createdAt?: Date | string
    tca: Date | string
    cdms?: CDMCreateNestedManyWithoutCollisionGroupInput
    satellites?: SatelliteCreateNestedManyWithoutCollisionGroupsInput
    EvasionPlan?: EvasionPlanCreateNestedOneWithoutCollisionGroupInput
  }

  export type CollisionGroupUncheckedCreateInput = {
    id?: string
    riskProbability: number
    isCollision: boolean
    createdAt?: Date | string
    tca: Date | string
    cdms?: CDMUncheckedCreateNestedManyWithoutCollisionGroupInput
    satellites?: SatelliteUncheckedCreateNestedManyWithoutCollisionGroupsInput
    EvasionPlan?: EvasionPlanUncheckedCreateNestedOneWithoutCollisionGroupInput
  }

  export type CollisionGroupUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    riskProbability?: FloatFieldUpdateOperationsInput | number
    isCollision?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tca?: DateTimeFieldUpdateOperationsInput | Date | string
    cdms?: CDMUpdateManyWithoutCollisionGroupNestedInput
    satellites?: SatelliteUpdateManyWithoutCollisionGroupsNestedInput
    EvasionPlan?: EvasionPlanUpdateOneWithoutCollisionGroupNestedInput
  }

  export type CollisionGroupUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    riskProbability?: FloatFieldUpdateOperationsInput | number
    isCollision?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tca?: DateTimeFieldUpdateOperationsInput | Date | string
    cdms?: CDMUncheckedUpdateManyWithoutCollisionGroupNestedInput
    satellites?: SatelliteUncheckedUpdateManyWithoutCollisionGroupsNestedInput
    EvasionPlan?: EvasionPlanUncheckedUpdateOneWithoutCollisionGroupNestedInput
  }

  export type CollisionGroupCreateManyInput = {
    id?: string
    riskProbability: number
    isCollision: boolean
    createdAt?: Date | string
    tca: Date | string
  }

  export type CollisionGroupUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    riskProbability?: FloatFieldUpdateOperationsInput | number
    isCollision?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tca?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CollisionGroupUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    riskProbability?: FloatFieldUpdateOperationsInput | number
    isCollision?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tca?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EvasionPlanCreateInput = {
    id?: string
    maneuverEpoch: Date | string
    thrustDirection: string
    requiredDeltaV_m_s: number
    newExpectedMissDistance_km: number
    collisionGroup: CollisionGroupCreateNestedOneWithoutEvasionPlanInput
  }

  export type EvasionPlanUncheckedCreateInput = {
    id?: string
    maneuverEpoch: Date | string
    thrustDirection: string
    requiredDeltaV_m_s: number
    newExpectedMissDistance_km: number
    collisionGroupId: string
  }

  export type EvasionPlanUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    maneuverEpoch?: DateTimeFieldUpdateOperationsInput | Date | string
    thrustDirection?: StringFieldUpdateOperationsInput | string
    requiredDeltaV_m_s?: FloatFieldUpdateOperationsInput | number
    newExpectedMissDistance_km?: FloatFieldUpdateOperationsInput | number
    collisionGroup?: CollisionGroupUpdateOneRequiredWithoutEvasionPlanNestedInput
  }

  export type EvasionPlanUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    maneuverEpoch?: DateTimeFieldUpdateOperationsInput | Date | string
    thrustDirection?: StringFieldUpdateOperationsInput | string
    requiredDeltaV_m_s?: FloatFieldUpdateOperationsInput | number
    newExpectedMissDistance_km?: FloatFieldUpdateOperationsInput | number
    collisionGroupId?: StringFieldUpdateOperationsInput | string
  }

  export type EvasionPlanCreateManyInput = {
    id?: string
    maneuverEpoch: Date | string
    thrustDirection: string
    requiredDeltaV_m_s: number
    newExpectedMissDistance_km: number
    collisionGroupId: string
  }

  export type EvasionPlanUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    maneuverEpoch?: DateTimeFieldUpdateOperationsInput | Date | string
    thrustDirection?: StringFieldUpdateOperationsInput | string
    requiredDeltaV_m_s?: FloatFieldUpdateOperationsInput | number
    newExpectedMissDistance_km?: FloatFieldUpdateOperationsInput | number
  }

  export type EvasionPlanUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    maneuverEpoch?: DateTimeFieldUpdateOperationsInput | Date | string
    thrustDirection?: StringFieldUpdateOperationsInput | string
    requiredDeltaV_m_s?: FloatFieldUpdateOperationsInput | number
    newExpectedMissDistance_km?: FloatFieldUpdateOperationsInput | number
    collisionGroupId?: StringFieldUpdateOperationsInput | string
  }

  export type SysInfoCreateInput = {
    key: string
    lastSuccessfulUpdate: Date | string
  }

  export type SysInfoUncheckedCreateInput = {
    key: string
    lastSuccessfulUpdate: Date | string
  }

  export type SysInfoUpdateInput = {
    key?: StringFieldUpdateOperationsInput | string
    lastSuccessfulUpdate?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SysInfoUncheckedUpdateInput = {
    key?: StringFieldUpdateOperationsInput | string
    lastSuccessfulUpdate?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SysInfoCreateManyInput = {
    key: string
    lastSuccessfulUpdate: Date | string
  }

  export type SysInfoUpdateManyMutationInput = {
    key?: StringFieldUpdateOperationsInput | string
    lastSuccessfulUpdate?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SysInfoUncheckedUpdateManyInput = {
    key?: StringFieldUpdateOperationsInput | string
    lastSuccessfulUpdate?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type SatelliteListRelationFilter = {
    every?: SatelliteWhereInput
    some?: SatelliteWhereInput
    none?: SatelliteWhereInput
  }

  export type SatelliteOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type UserListRelationFilter = {
    every?: UserWhereInput
    some?: UserWhereInput
    none?: UserWhereInput
  }

  export type CollisionGroupListRelationFilter = {
    every?: CollisionGroupWhereInput
    some?: CollisionGroupWhereInput
    none?: CollisionGroupWhereInput
  }

  export type UserOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CollisionGroupOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SatelliteCountOrderByAggregateInput = {
    noradId?: SortOrder
    name?: SortOrder
    type?: SortOrder
    tle0?: SortOrder
    tle1?: SortOrder
    tle2?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SatelliteAvgOrderByAggregateInput = {
    noradId?: SortOrder
  }

  export type SatelliteMaxOrderByAggregateInput = {
    noradId?: SortOrder
    name?: SortOrder
    type?: SortOrder
    tle0?: SortOrder
    tle1?: SortOrder
    tle2?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SatelliteMinOrderByAggregateInput = {
    noradId?: SortOrder
    name?: SortOrder
    type?: SortOrder
    tle0?: SortOrder
    tle1?: SortOrder
    tle2?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SatelliteSumOrderByAggregateInput = {
    noradId?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type CollisionGroupScalarRelationFilter = {
    is?: CollisionGroupWhereInput
    isNot?: CollisionGroupWhereInput
  }

  export type CDMCountOrderByAggregateInput = {
    id?: SortOrder
    minRange?: SortOrder
    tca?: SortOrder
    risk?: SortOrder
    sourceCreatedAt?: SortOrder
    collisionGroupId?: SortOrder
  }

  export type CDMAvgOrderByAggregateInput = {
    minRange?: SortOrder
    risk?: SortOrder
  }

  export type CDMMaxOrderByAggregateInput = {
    id?: SortOrder
    minRange?: SortOrder
    tca?: SortOrder
    risk?: SortOrder
    sourceCreatedAt?: SortOrder
    collisionGroupId?: SortOrder
  }

  export type CDMMinOrderByAggregateInput = {
    id?: SortOrder
    minRange?: SortOrder
    tca?: SortOrder
    risk?: SortOrder
    sourceCreatedAt?: SortOrder
    collisionGroupId?: SortOrder
  }

  export type CDMSumOrderByAggregateInput = {
    minRange?: SortOrder
    risk?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type CDMListRelationFilter = {
    every?: CDMWhereInput
    some?: CDMWhereInput
    none?: CDMWhereInput
  }

  export type EvasionPlanNullableScalarRelationFilter = {
    is?: EvasionPlanWhereInput | null
    isNot?: EvasionPlanWhereInput | null
  }

  export type CDMOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CollisionGroupCountOrderByAggregateInput = {
    id?: SortOrder
    riskProbability?: SortOrder
    isCollision?: SortOrder
    createdAt?: SortOrder
    tca?: SortOrder
  }

  export type CollisionGroupAvgOrderByAggregateInput = {
    riskProbability?: SortOrder
  }

  export type CollisionGroupMaxOrderByAggregateInput = {
    id?: SortOrder
    riskProbability?: SortOrder
    isCollision?: SortOrder
    createdAt?: SortOrder
    tca?: SortOrder
  }

  export type CollisionGroupMinOrderByAggregateInput = {
    id?: SortOrder
    riskProbability?: SortOrder
    isCollision?: SortOrder
    createdAt?: SortOrder
    tca?: SortOrder
  }

  export type CollisionGroupSumOrderByAggregateInput = {
    riskProbability?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type EvasionPlanCountOrderByAggregateInput = {
    id?: SortOrder
    maneuverEpoch?: SortOrder
    thrustDirection?: SortOrder
    requiredDeltaV_m_s?: SortOrder
    newExpectedMissDistance_km?: SortOrder
    collisionGroupId?: SortOrder
  }

  export type EvasionPlanAvgOrderByAggregateInput = {
    requiredDeltaV_m_s?: SortOrder
    newExpectedMissDistance_km?: SortOrder
  }

  export type EvasionPlanMaxOrderByAggregateInput = {
    id?: SortOrder
    maneuverEpoch?: SortOrder
    thrustDirection?: SortOrder
    requiredDeltaV_m_s?: SortOrder
    newExpectedMissDistance_km?: SortOrder
    collisionGroupId?: SortOrder
  }

  export type EvasionPlanMinOrderByAggregateInput = {
    id?: SortOrder
    maneuverEpoch?: SortOrder
    thrustDirection?: SortOrder
    requiredDeltaV_m_s?: SortOrder
    newExpectedMissDistance_km?: SortOrder
    collisionGroupId?: SortOrder
  }

  export type EvasionPlanSumOrderByAggregateInput = {
    requiredDeltaV_m_s?: SortOrder
    newExpectedMissDistance_km?: SortOrder
  }

  export type SysInfoCountOrderByAggregateInput = {
    key?: SortOrder
    lastSuccessfulUpdate?: SortOrder
  }

  export type SysInfoMaxOrderByAggregateInput = {
    key?: SortOrder
    lastSuccessfulUpdate?: SortOrder
  }

  export type SysInfoMinOrderByAggregateInput = {
    key?: SortOrder
    lastSuccessfulUpdate?: SortOrder
  }

  export type SatelliteCreateNestedManyWithoutUserInput = {
    create?: XOR<SatelliteCreateWithoutUserInput, SatelliteUncheckedCreateWithoutUserInput> | SatelliteCreateWithoutUserInput[] | SatelliteUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SatelliteCreateOrConnectWithoutUserInput | SatelliteCreateOrConnectWithoutUserInput[]
    connect?: SatelliteWhereUniqueInput | SatelliteWhereUniqueInput[]
  }

  export type SatelliteUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<SatelliteCreateWithoutUserInput, SatelliteUncheckedCreateWithoutUserInput> | SatelliteCreateWithoutUserInput[] | SatelliteUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SatelliteCreateOrConnectWithoutUserInput | SatelliteCreateOrConnectWithoutUserInput[]
    connect?: SatelliteWhereUniqueInput | SatelliteWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type SatelliteUpdateManyWithoutUserNestedInput = {
    create?: XOR<SatelliteCreateWithoutUserInput, SatelliteUncheckedCreateWithoutUserInput> | SatelliteCreateWithoutUserInput[] | SatelliteUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SatelliteCreateOrConnectWithoutUserInput | SatelliteCreateOrConnectWithoutUserInput[]
    upsert?: SatelliteUpsertWithWhereUniqueWithoutUserInput | SatelliteUpsertWithWhereUniqueWithoutUserInput[]
    set?: SatelliteWhereUniqueInput | SatelliteWhereUniqueInput[]
    disconnect?: SatelliteWhereUniqueInput | SatelliteWhereUniqueInput[]
    delete?: SatelliteWhereUniqueInput | SatelliteWhereUniqueInput[]
    connect?: SatelliteWhereUniqueInput | SatelliteWhereUniqueInput[]
    update?: SatelliteUpdateWithWhereUniqueWithoutUserInput | SatelliteUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SatelliteUpdateManyWithWhereWithoutUserInput | SatelliteUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SatelliteScalarWhereInput | SatelliteScalarWhereInput[]
  }

  export type SatelliteUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<SatelliteCreateWithoutUserInput, SatelliteUncheckedCreateWithoutUserInput> | SatelliteCreateWithoutUserInput[] | SatelliteUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SatelliteCreateOrConnectWithoutUserInput | SatelliteCreateOrConnectWithoutUserInput[]
    upsert?: SatelliteUpsertWithWhereUniqueWithoutUserInput | SatelliteUpsertWithWhereUniqueWithoutUserInput[]
    set?: SatelliteWhereUniqueInput | SatelliteWhereUniqueInput[]
    disconnect?: SatelliteWhereUniqueInput | SatelliteWhereUniqueInput[]
    delete?: SatelliteWhereUniqueInput | SatelliteWhereUniqueInput[]
    connect?: SatelliteWhereUniqueInput | SatelliteWhereUniqueInput[]
    update?: SatelliteUpdateWithWhereUniqueWithoutUserInput | SatelliteUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SatelliteUpdateManyWithWhereWithoutUserInput | SatelliteUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SatelliteScalarWhereInput | SatelliteScalarWhereInput[]
  }

  export type UserCreateNestedManyWithoutSatellitesInput = {
    create?: XOR<UserCreateWithoutSatellitesInput, UserUncheckedCreateWithoutSatellitesInput> | UserCreateWithoutSatellitesInput[] | UserUncheckedCreateWithoutSatellitesInput[]
    connectOrCreate?: UserCreateOrConnectWithoutSatellitesInput | UserCreateOrConnectWithoutSatellitesInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type CollisionGroupCreateNestedManyWithoutSatellitesInput = {
    create?: XOR<CollisionGroupCreateWithoutSatellitesInput, CollisionGroupUncheckedCreateWithoutSatellitesInput> | CollisionGroupCreateWithoutSatellitesInput[] | CollisionGroupUncheckedCreateWithoutSatellitesInput[]
    connectOrCreate?: CollisionGroupCreateOrConnectWithoutSatellitesInput | CollisionGroupCreateOrConnectWithoutSatellitesInput[]
    connect?: CollisionGroupWhereUniqueInput | CollisionGroupWhereUniqueInput[]
  }

  export type UserUncheckedCreateNestedManyWithoutSatellitesInput = {
    create?: XOR<UserCreateWithoutSatellitesInput, UserUncheckedCreateWithoutSatellitesInput> | UserCreateWithoutSatellitesInput[] | UserUncheckedCreateWithoutSatellitesInput[]
    connectOrCreate?: UserCreateOrConnectWithoutSatellitesInput | UserCreateOrConnectWithoutSatellitesInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type CollisionGroupUncheckedCreateNestedManyWithoutSatellitesInput = {
    create?: XOR<CollisionGroupCreateWithoutSatellitesInput, CollisionGroupUncheckedCreateWithoutSatellitesInput> | CollisionGroupCreateWithoutSatellitesInput[] | CollisionGroupUncheckedCreateWithoutSatellitesInput[]
    connectOrCreate?: CollisionGroupCreateOrConnectWithoutSatellitesInput | CollisionGroupCreateOrConnectWithoutSatellitesInput[]
    connect?: CollisionGroupWhereUniqueInput | CollisionGroupWhereUniqueInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type UserUpdateManyWithoutSatellitesNestedInput = {
    create?: XOR<UserCreateWithoutSatellitesInput, UserUncheckedCreateWithoutSatellitesInput> | UserCreateWithoutSatellitesInput[] | UserUncheckedCreateWithoutSatellitesInput[]
    connectOrCreate?: UserCreateOrConnectWithoutSatellitesInput | UserCreateOrConnectWithoutSatellitesInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutSatellitesInput | UserUpsertWithWhereUniqueWithoutSatellitesInput[]
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutSatellitesInput | UserUpdateWithWhereUniqueWithoutSatellitesInput[]
    updateMany?: UserUpdateManyWithWhereWithoutSatellitesInput | UserUpdateManyWithWhereWithoutSatellitesInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type CollisionGroupUpdateManyWithoutSatellitesNestedInput = {
    create?: XOR<CollisionGroupCreateWithoutSatellitesInput, CollisionGroupUncheckedCreateWithoutSatellitesInput> | CollisionGroupCreateWithoutSatellitesInput[] | CollisionGroupUncheckedCreateWithoutSatellitesInput[]
    connectOrCreate?: CollisionGroupCreateOrConnectWithoutSatellitesInput | CollisionGroupCreateOrConnectWithoutSatellitesInput[]
    upsert?: CollisionGroupUpsertWithWhereUniqueWithoutSatellitesInput | CollisionGroupUpsertWithWhereUniqueWithoutSatellitesInput[]
    set?: CollisionGroupWhereUniqueInput | CollisionGroupWhereUniqueInput[]
    disconnect?: CollisionGroupWhereUniqueInput | CollisionGroupWhereUniqueInput[]
    delete?: CollisionGroupWhereUniqueInput | CollisionGroupWhereUniqueInput[]
    connect?: CollisionGroupWhereUniqueInput | CollisionGroupWhereUniqueInput[]
    update?: CollisionGroupUpdateWithWhereUniqueWithoutSatellitesInput | CollisionGroupUpdateWithWhereUniqueWithoutSatellitesInput[]
    updateMany?: CollisionGroupUpdateManyWithWhereWithoutSatellitesInput | CollisionGroupUpdateManyWithWhereWithoutSatellitesInput[]
    deleteMany?: CollisionGroupScalarWhereInput | CollisionGroupScalarWhereInput[]
  }

  export type UserUncheckedUpdateManyWithoutSatellitesNestedInput = {
    create?: XOR<UserCreateWithoutSatellitesInput, UserUncheckedCreateWithoutSatellitesInput> | UserCreateWithoutSatellitesInput[] | UserUncheckedCreateWithoutSatellitesInput[]
    connectOrCreate?: UserCreateOrConnectWithoutSatellitesInput | UserCreateOrConnectWithoutSatellitesInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutSatellitesInput | UserUpsertWithWhereUniqueWithoutSatellitesInput[]
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutSatellitesInput | UserUpdateWithWhereUniqueWithoutSatellitesInput[]
    updateMany?: UserUpdateManyWithWhereWithoutSatellitesInput | UserUpdateManyWithWhereWithoutSatellitesInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type CollisionGroupUncheckedUpdateManyWithoutSatellitesNestedInput = {
    create?: XOR<CollisionGroupCreateWithoutSatellitesInput, CollisionGroupUncheckedCreateWithoutSatellitesInput> | CollisionGroupCreateWithoutSatellitesInput[] | CollisionGroupUncheckedCreateWithoutSatellitesInput[]
    connectOrCreate?: CollisionGroupCreateOrConnectWithoutSatellitesInput | CollisionGroupCreateOrConnectWithoutSatellitesInput[]
    upsert?: CollisionGroupUpsertWithWhereUniqueWithoutSatellitesInput | CollisionGroupUpsertWithWhereUniqueWithoutSatellitesInput[]
    set?: CollisionGroupWhereUniqueInput | CollisionGroupWhereUniqueInput[]
    disconnect?: CollisionGroupWhereUniqueInput | CollisionGroupWhereUniqueInput[]
    delete?: CollisionGroupWhereUniqueInput | CollisionGroupWhereUniqueInput[]
    connect?: CollisionGroupWhereUniqueInput | CollisionGroupWhereUniqueInput[]
    update?: CollisionGroupUpdateWithWhereUniqueWithoutSatellitesInput | CollisionGroupUpdateWithWhereUniqueWithoutSatellitesInput[]
    updateMany?: CollisionGroupUpdateManyWithWhereWithoutSatellitesInput | CollisionGroupUpdateManyWithWhereWithoutSatellitesInput[]
    deleteMany?: CollisionGroupScalarWhereInput | CollisionGroupScalarWhereInput[]
  }

  export type CollisionGroupCreateNestedOneWithoutCdmsInput = {
    create?: XOR<CollisionGroupCreateWithoutCdmsInput, CollisionGroupUncheckedCreateWithoutCdmsInput>
    connectOrCreate?: CollisionGroupCreateOrConnectWithoutCdmsInput
    connect?: CollisionGroupWhereUniqueInput
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type CollisionGroupUpdateOneRequiredWithoutCdmsNestedInput = {
    create?: XOR<CollisionGroupCreateWithoutCdmsInput, CollisionGroupUncheckedCreateWithoutCdmsInput>
    connectOrCreate?: CollisionGroupCreateOrConnectWithoutCdmsInput
    upsert?: CollisionGroupUpsertWithoutCdmsInput
    connect?: CollisionGroupWhereUniqueInput
    update?: XOR<XOR<CollisionGroupUpdateToOneWithWhereWithoutCdmsInput, CollisionGroupUpdateWithoutCdmsInput>, CollisionGroupUncheckedUpdateWithoutCdmsInput>
  }

  export type CDMCreateNestedManyWithoutCollisionGroupInput = {
    create?: XOR<CDMCreateWithoutCollisionGroupInput, CDMUncheckedCreateWithoutCollisionGroupInput> | CDMCreateWithoutCollisionGroupInput[] | CDMUncheckedCreateWithoutCollisionGroupInput[]
    connectOrCreate?: CDMCreateOrConnectWithoutCollisionGroupInput | CDMCreateOrConnectWithoutCollisionGroupInput[]
    createMany?: CDMCreateManyCollisionGroupInputEnvelope
    connect?: CDMWhereUniqueInput | CDMWhereUniqueInput[]
  }

  export type SatelliteCreateNestedManyWithoutCollisionGroupsInput = {
    create?: XOR<SatelliteCreateWithoutCollisionGroupsInput, SatelliteUncheckedCreateWithoutCollisionGroupsInput> | SatelliteCreateWithoutCollisionGroupsInput[] | SatelliteUncheckedCreateWithoutCollisionGroupsInput[]
    connectOrCreate?: SatelliteCreateOrConnectWithoutCollisionGroupsInput | SatelliteCreateOrConnectWithoutCollisionGroupsInput[]
    connect?: SatelliteWhereUniqueInput | SatelliteWhereUniqueInput[]
  }

  export type EvasionPlanCreateNestedOneWithoutCollisionGroupInput = {
    create?: XOR<EvasionPlanCreateWithoutCollisionGroupInput, EvasionPlanUncheckedCreateWithoutCollisionGroupInput>
    connectOrCreate?: EvasionPlanCreateOrConnectWithoutCollisionGroupInput
    connect?: EvasionPlanWhereUniqueInput
  }

  export type CDMUncheckedCreateNestedManyWithoutCollisionGroupInput = {
    create?: XOR<CDMCreateWithoutCollisionGroupInput, CDMUncheckedCreateWithoutCollisionGroupInput> | CDMCreateWithoutCollisionGroupInput[] | CDMUncheckedCreateWithoutCollisionGroupInput[]
    connectOrCreate?: CDMCreateOrConnectWithoutCollisionGroupInput | CDMCreateOrConnectWithoutCollisionGroupInput[]
    createMany?: CDMCreateManyCollisionGroupInputEnvelope
    connect?: CDMWhereUniqueInput | CDMWhereUniqueInput[]
  }

  export type SatelliteUncheckedCreateNestedManyWithoutCollisionGroupsInput = {
    create?: XOR<SatelliteCreateWithoutCollisionGroupsInput, SatelliteUncheckedCreateWithoutCollisionGroupsInput> | SatelliteCreateWithoutCollisionGroupsInput[] | SatelliteUncheckedCreateWithoutCollisionGroupsInput[]
    connectOrCreate?: SatelliteCreateOrConnectWithoutCollisionGroupsInput | SatelliteCreateOrConnectWithoutCollisionGroupsInput[]
    connect?: SatelliteWhereUniqueInput | SatelliteWhereUniqueInput[]
  }

  export type EvasionPlanUncheckedCreateNestedOneWithoutCollisionGroupInput = {
    create?: XOR<EvasionPlanCreateWithoutCollisionGroupInput, EvasionPlanUncheckedCreateWithoutCollisionGroupInput>
    connectOrCreate?: EvasionPlanCreateOrConnectWithoutCollisionGroupInput
    connect?: EvasionPlanWhereUniqueInput
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type CDMUpdateManyWithoutCollisionGroupNestedInput = {
    create?: XOR<CDMCreateWithoutCollisionGroupInput, CDMUncheckedCreateWithoutCollisionGroupInput> | CDMCreateWithoutCollisionGroupInput[] | CDMUncheckedCreateWithoutCollisionGroupInput[]
    connectOrCreate?: CDMCreateOrConnectWithoutCollisionGroupInput | CDMCreateOrConnectWithoutCollisionGroupInput[]
    upsert?: CDMUpsertWithWhereUniqueWithoutCollisionGroupInput | CDMUpsertWithWhereUniqueWithoutCollisionGroupInput[]
    createMany?: CDMCreateManyCollisionGroupInputEnvelope
    set?: CDMWhereUniqueInput | CDMWhereUniqueInput[]
    disconnect?: CDMWhereUniqueInput | CDMWhereUniqueInput[]
    delete?: CDMWhereUniqueInput | CDMWhereUniqueInput[]
    connect?: CDMWhereUniqueInput | CDMWhereUniqueInput[]
    update?: CDMUpdateWithWhereUniqueWithoutCollisionGroupInput | CDMUpdateWithWhereUniqueWithoutCollisionGroupInput[]
    updateMany?: CDMUpdateManyWithWhereWithoutCollisionGroupInput | CDMUpdateManyWithWhereWithoutCollisionGroupInput[]
    deleteMany?: CDMScalarWhereInput | CDMScalarWhereInput[]
  }

  export type SatelliteUpdateManyWithoutCollisionGroupsNestedInput = {
    create?: XOR<SatelliteCreateWithoutCollisionGroupsInput, SatelliteUncheckedCreateWithoutCollisionGroupsInput> | SatelliteCreateWithoutCollisionGroupsInput[] | SatelliteUncheckedCreateWithoutCollisionGroupsInput[]
    connectOrCreate?: SatelliteCreateOrConnectWithoutCollisionGroupsInput | SatelliteCreateOrConnectWithoutCollisionGroupsInput[]
    upsert?: SatelliteUpsertWithWhereUniqueWithoutCollisionGroupsInput | SatelliteUpsertWithWhereUniqueWithoutCollisionGroupsInput[]
    set?: SatelliteWhereUniqueInput | SatelliteWhereUniqueInput[]
    disconnect?: SatelliteWhereUniqueInput | SatelliteWhereUniqueInput[]
    delete?: SatelliteWhereUniqueInput | SatelliteWhereUniqueInput[]
    connect?: SatelliteWhereUniqueInput | SatelliteWhereUniqueInput[]
    update?: SatelliteUpdateWithWhereUniqueWithoutCollisionGroupsInput | SatelliteUpdateWithWhereUniqueWithoutCollisionGroupsInput[]
    updateMany?: SatelliteUpdateManyWithWhereWithoutCollisionGroupsInput | SatelliteUpdateManyWithWhereWithoutCollisionGroupsInput[]
    deleteMany?: SatelliteScalarWhereInput | SatelliteScalarWhereInput[]
  }

  export type EvasionPlanUpdateOneWithoutCollisionGroupNestedInput = {
    create?: XOR<EvasionPlanCreateWithoutCollisionGroupInput, EvasionPlanUncheckedCreateWithoutCollisionGroupInput>
    connectOrCreate?: EvasionPlanCreateOrConnectWithoutCollisionGroupInput
    upsert?: EvasionPlanUpsertWithoutCollisionGroupInput
    disconnect?: EvasionPlanWhereInput | boolean
    delete?: EvasionPlanWhereInput | boolean
    connect?: EvasionPlanWhereUniqueInput
    update?: XOR<XOR<EvasionPlanUpdateToOneWithWhereWithoutCollisionGroupInput, EvasionPlanUpdateWithoutCollisionGroupInput>, EvasionPlanUncheckedUpdateWithoutCollisionGroupInput>
  }

  export type CDMUncheckedUpdateManyWithoutCollisionGroupNestedInput = {
    create?: XOR<CDMCreateWithoutCollisionGroupInput, CDMUncheckedCreateWithoutCollisionGroupInput> | CDMCreateWithoutCollisionGroupInput[] | CDMUncheckedCreateWithoutCollisionGroupInput[]
    connectOrCreate?: CDMCreateOrConnectWithoutCollisionGroupInput | CDMCreateOrConnectWithoutCollisionGroupInput[]
    upsert?: CDMUpsertWithWhereUniqueWithoutCollisionGroupInput | CDMUpsertWithWhereUniqueWithoutCollisionGroupInput[]
    createMany?: CDMCreateManyCollisionGroupInputEnvelope
    set?: CDMWhereUniqueInput | CDMWhereUniqueInput[]
    disconnect?: CDMWhereUniqueInput | CDMWhereUniqueInput[]
    delete?: CDMWhereUniqueInput | CDMWhereUniqueInput[]
    connect?: CDMWhereUniqueInput | CDMWhereUniqueInput[]
    update?: CDMUpdateWithWhereUniqueWithoutCollisionGroupInput | CDMUpdateWithWhereUniqueWithoutCollisionGroupInput[]
    updateMany?: CDMUpdateManyWithWhereWithoutCollisionGroupInput | CDMUpdateManyWithWhereWithoutCollisionGroupInput[]
    deleteMany?: CDMScalarWhereInput | CDMScalarWhereInput[]
  }

  export type SatelliteUncheckedUpdateManyWithoutCollisionGroupsNestedInput = {
    create?: XOR<SatelliteCreateWithoutCollisionGroupsInput, SatelliteUncheckedCreateWithoutCollisionGroupsInput> | SatelliteCreateWithoutCollisionGroupsInput[] | SatelliteUncheckedCreateWithoutCollisionGroupsInput[]
    connectOrCreate?: SatelliteCreateOrConnectWithoutCollisionGroupsInput | SatelliteCreateOrConnectWithoutCollisionGroupsInput[]
    upsert?: SatelliteUpsertWithWhereUniqueWithoutCollisionGroupsInput | SatelliteUpsertWithWhereUniqueWithoutCollisionGroupsInput[]
    set?: SatelliteWhereUniqueInput | SatelliteWhereUniqueInput[]
    disconnect?: SatelliteWhereUniqueInput | SatelliteWhereUniqueInput[]
    delete?: SatelliteWhereUniqueInput | SatelliteWhereUniqueInput[]
    connect?: SatelliteWhereUniqueInput | SatelliteWhereUniqueInput[]
    update?: SatelliteUpdateWithWhereUniqueWithoutCollisionGroupsInput | SatelliteUpdateWithWhereUniqueWithoutCollisionGroupsInput[]
    updateMany?: SatelliteUpdateManyWithWhereWithoutCollisionGroupsInput | SatelliteUpdateManyWithWhereWithoutCollisionGroupsInput[]
    deleteMany?: SatelliteScalarWhereInput | SatelliteScalarWhereInput[]
  }

  export type EvasionPlanUncheckedUpdateOneWithoutCollisionGroupNestedInput = {
    create?: XOR<EvasionPlanCreateWithoutCollisionGroupInput, EvasionPlanUncheckedCreateWithoutCollisionGroupInput>
    connectOrCreate?: EvasionPlanCreateOrConnectWithoutCollisionGroupInput
    upsert?: EvasionPlanUpsertWithoutCollisionGroupInput
    disconnect?: EvasionPlanWhereInput | boolean
    delete?: EvasionPlanWhereInput | boolean
    connect?: EvasionPlanWhereUniqueInput
    update?: XOR<XOR<EvasionPlanUpdateToOneWithWhereWithoutCollisionGroupInput, EvasionPlanUpdateWithoutCollisionGroupInput>, EvasionPlanUncheckedUpdateWithoutCollisionGroupInput>
  }

  export type CollisionGroupCreateNestedOneWithoutEvasionPlanInput = {
    create?: XOR<CollisionGroupCreateWithoutEvasionPlanInput, CollisionGroupUncheckedCreateWithoutEvasionPlanInput>
    connectOrCreate?: CollisionGroupCreateOrConnectWithoutEvasionPlanInput
    connect?: CollisionGroupWhereUniqueInput
  }

  export type CollisionGroupUpdateOneRequiredWithoutEvasionPlanNestedInput = {
    create?: XOR<CollisionGroupCreateWithoutEvasionPlanInput, CollisionGroupUncheckedCreateWithoutEvasionPlanInput>
    connectOrCreate?: CollisionGroupCreateOrConnectWithoutEvasionPlanInput
    upsert?: CollisionGroupUpsertWithoutEvasionPlanInput
    connect?: CollisionGroupWhereUniqueInput
    update?: XOR<XOR<CollisionGroupUpdateToOneWithWhereWithoutEvasionPlanInput, CollisionGroupUpdateWithoutEvasionPlanInput>, CollisionGroupUncheckedUpdateWithoutEvasionPlanInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type SatelliteCreateWithoutUserInput = {
    noradId: number
    name: string
    type: string
    tle0: string
    tle1: string
    tle2: string
    createdAt?: Date | string
    updatedAt?: Date | string
    CollisionGroups?: CollisionGroupCreateNestedManyWithoutSatellitesInput
  }

  export type SatelliteUncheckedCreateWithoutUserInput = {
    noradId: number
    name: string
    type: string
    tle0: string
    tle1: string
    tle2: string
    createdAt?: Date | string
    updatedAt?: Date | string
    CollisionGroups?: CollisionGroupUncheckedCreateNestedManyWithoutSatellitesInput
  }

  export type SatelliteCreateOrConnectWithoutUserInput = {
    where: SatelliteWhereUniqueInput
    create: XOR<SatelliteCreateWithoutUserInput, SatelliteUncheckedCreateWithoutUserInput>
  }

  export type SatelliteUpsertWithWhereUniqueWithoutUserInput = {
    where: SatelliteWhereUniqueInput
    update: XOR<SatelliteUpdateWithoutUserInput, SatelliteUncheckedUpdateWithoutUserInput>
    create: XOR<SatelliteCreateWithoutUserInput, SatelliteUncheckedCreateWithoutUserInput>
  }

  export type SatelliteUpdateWithWhereUniqueWithoutUserInput = {
    where: SatelliteWhereUniqueInput
    data: XOR<SatelliteUpdateWithoutUserInput, SatelliteUncheckedUpdateWithoutUserInput>
  }

  export type SatelliteUpdateManyWithWhereWithoutUserInput = {
    where: SatelliteScalarWhereInput
    data: XOR<SatelliteUpdateManyMutationInput, SatelliteUncheckedUpdateManyWithoutUserInput>
  }

  export type SatelliteScalarWhereInput = {
    AND?: SatelliteScalarWhereInput | SatelliteScalarWhereInput[]
    OR?: SatelliteScalarWhereInput[]
    NOT?: SatelliteScalarWhereInput | SatelliteScalarWhereInput[]
    noradId?: IntFilter<"Satellite"> | number
    name?: StringFilter<"Satellite"> | string
    type?: StringFilter<"Satellite"> | string
    tle0?: StringFilter<"Satellite"> | string
    tle1?: StringFilter<"Satellite"> | string
    tle2?: StringFilter<"Satellite"> | string
    createdAt?: DateTimeFilter<"Satellite"> | Date | string
    updatedAt?: DateTimeFilter<"Satellite"> | Date | string
  }

  export type UserCreateWithoutSatellitesInput = {
    id?: string
    name: string
    email: string
    password: string
  }

  export type UserUncheckedCreateWithoutSatellitesInput = {
    id?: string
    name: string
    email: string
    password: string
  }

  export type UserCreateOrConnectWithoutSatellitesInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutSatellitesInput, UserUncheckedCreateWithoutSatellitesInput>
  }

  export type CollisionGroupCreateWithoutSatellitesInput = {
    id?: string
    riskProbability: number
    isCollision: boolean
    createdAt?: Date | string
    tca: Date | string
    cdms?: CDMCreateNestedManyWithoutCollisionGroupInput
    EvasionPlan?: EvasionPlanCreateNestedOneWithoutCollisionGroupInput
  }

  export type CollisionGroupUncheckedCreateWithoutSatellitesInput = {
    id?: string
    riskProbability: number
    isCollision: boolean
    createdAt?: Date | string
    tca: Date | string
    cdms?: CDMUncheckedCreateNestedManyWithoutCollisionGroupInput
    EvasionPlan?: EvasionPlanUncheckedCreateNestedOneWithoutCollisionGroupInput
  }

  export type CollisionGroupCreateOrConnectWithoutSatellitesInput = {
    where: CollisionGroupWhereUniqueInput
    create: XOR<CollisionGroupCreateWithoutSatellitesInput, CollisionGroupUncheckedCreateWithoutSatellitesInput>
  }

  export type UserUpsertWithWhereUniqueWithoutSatellitesInput = {
    where: UserWhereUniqueInput
    update: XOR<UserUpdateWithoutSatellitesInput, UserUncheckedUpdateWithoutSatellitesInput>
    create: XOR<UserCreateWithoutSatellitesInput, UserUncheckedCreateWithoutSatellitesInput>
  }

  export type UserUpdateWithWhereUniqueWithoutSatellitesInput = {
    where: UserWhereUniqueInput
    data: XOR<UserUpdateWithoutSatellitesInput, UserUncheckedUpdateWithoutSatellitesInput>
  }

  export type UserUpdateManyWithWhereWithoutSatellitesInput = {
    where: UserScalarWhereInput
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyWithoutSatellitesInput>
  }

  export type UserScalarWhereInput = {
    AND?: UserScalarWhereInput | UserScalarWhereInput[]
    OR?: UserScalarWhereInput[]
    NOT?: UserScalarWhereInput | UserScalarWhereInput[]
    id?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
  }

  export type CollisionGroupUpsertWithWhereUniqueWithoutSatellitesInput = {
    where: CollisionGroupWhereUniqueInput
    update: XOR<CollisionGroupUpdateWithoutSatellitesInput, CollisionGroupUncheckedUpdateWithoutSatellitesInput>
    create: XOR<CollisionGroupCreateWithoutSatellitesInput, CollisionGroupUncheckedCreateWithoutSatellitesInput>
  }

  export type CollisionGroupUpdateWithWhereUniqueWithoutSatellitesInput = {
    where: CollisionGroupWhereUniqueInput
    data: XOR<CollisionGroupUpdateWithoutSatellitesInput, CollisionGroupUncheckedUpdateWithoutSatellitesInput>
  }

  export type CollisionGroupUpdateManyWithWhereWithoutSatellitesInput = {
    where: CollisionGroupScalarWhereInput
    data: XOR<CollisionGroupUpdateManyMutationInput, CollisionGroupUncheckedUpdateManyWithoutSatellitesInput>
  }

  export type CollisionGroupScalarWhereInput = {
    AND?: CollisionGroupScalarWhereInput | CollisionGroupScalarWhereInput[]
    OR?: CollisionGroupScalarWhereInput[]
    NOT?: CollisionGroupScalarWhereInput | CollisionGroupScalarWhereInput[]
    id?: StringFilter<"CollisionGroup"> | string
    riskProbability?: FloatFilter<"CollisionGroup"> | number
    isCollision?: BoolFilter<"CollisionGroup"> | boolean
    createdAt?: DateTimeFilter<"CollisionGroup"> | Date | string
    tca?: DateTimeFilter<"CollisionGroup"> | Date | string
  }

  export type CollisionGroupCreateWithoutCdmsInput = {
    id?: string
    riskProbability: number
    isCollision: boolean
    createdAt?: Date | string
    tca: Date | string
    satellites?: SatelliteCreateNestedManyWithoutCollisionGroupsInput
    EvasionPlan?: EvasionPlanCreateNestedOneWithoutCollisionGroupInput
  }

  export type CollisionGroupUncheckedCreateWithoutCdmsInput = {
    id?: string
    riskProbability: number
    isCollision: boolean
    createdAt?: Date | string
    tca: Date | string
    satellites?: SatelliteUncheckedCreateNestedManyWithoutCollisionGroupsInput
    EvasionPlan?: EvasionPlanUncheckedCreateNestedOneWithoutCollisionGroupInput
  }

  export type CollisionGroupCreateOrConnectWithoutCdmsInput = {
    where: CollisionGroupWhereUniqueInput
    create: XOR<CollisionGroupCreateWithoutCdmsInput, CollisionGroupUncheckedCreateWithoutCdmsInput>
  }

  export type CollisionGroupUpsertWithoutCdmsInput = {
    update: XOR<CollisionGroupUpdateWithoutCdmsInput, CollisionGroupUncheckedUpdateWithoutCdmsInput>
    create: XOR<CollisionGroupCreateWithoutCdmsInput, CollisionGroupUncheckedCreateWithoutCdmsInput>
    where?: CollisionGroupWhereInput
  }

  export type CollisionGroupUpdateToOneWithWhereWithoutCdmsInput = {
    where?: CollisionGroupWhereInput
    data: XOR<CollisionGroupUpdateWithoutCdmsInput, CollisionGroupUncheckedUpdateWithoutCdmsInput>
  }

  export type CollisionGroupUpdateWithoutCdmsInput = {
    id?: StringFieldUpdateOperationsInput | string
    riskProbability?: FloatFieldUpdateOperationsInput | number
    isCollision?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tca?: DateTimeFieldUpdateOperationsInput | Date | string
    satellites?: SatelliteUpdateManyWithoutCollisionGroupsNestedInput
    EvasionPlan?: EvasionPlanUpdateOneWithoutCollisionGroupNestedInput
  }

  export type CollisionGroupUncheckedUpdateWithoutCdmsInput = {
    id?: StringFieldUpdateOperationsInput | string
    riskProbability?: FloatFieldUpdateOperationsInput | number
    isCollision?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tca?: DateTimeFieldUpdateOperationsInput | Date | string
    satellites?: SatelliteUncheckedUpdateManyWithoutCollisionGroupsNestedInput
    EvasionPlan?: EvasionPlanUncheckedUpdateOneWithoutCollisionGroupNestedInput
  }

  export type CDMCreateWithoutCollisionGroupInput = {
    id?: string
    minRange: number
    tca: Date | string
    risk: number
    sourceCreatedAt: Date | string
  }

  export type CDMUncheckedCreateWithoutCollisionGroupInput = {
    id?: string
    minRange: number
    tca: Date | string
    risk: number
    sourceCreatedAt: Date | string
  }

  export type CDMCreateOrConnectWithoutCollisionGroupInput = {
    where: CDMWhereUniqueInput
    create: XOR<CDMCreateWithoutCollisionGroupInput, CDMUncheckedCreateWithoutCollisionGroupInput>
  }

  export type CDMCreateManyCollisionGroupInputEnvelope = {
    data: CDMCreateManyCollisionGroupInput | CDMCreateManyCollisionGroupInput[]
  }

  export type SatelliteCreateWithoutCollisionGroupsInput = {
    noradId: number
    name: string
    type: string
    tle0: string
    tle1: string
    tle2: string
    createdAt?: Date | string
    updatedAt?: Date | string
    user?: UserCreateNestedManyWithoutSatellitesInput
  }

  export type SatelliteUncheckedCreateWithoutCollisionGroupsInput = {
    noradId: number
    name: string
    type: string
    tle0: string
    tle1: string
    tle2: string
    createdAt?: Date | string
    updatedAt?: Date | string
    user?: UserUncheckedCreateNestedManyWithoutSatellitesInput
  }

  export type SatelliteCreateOrConnectWithoutCollisionGroupsInput = {
    where: SatelliteWhereUniqueInput
    create: XOR<SatelliteCreateWithoutCollisionGroupsInput, SatelliteUncheckedCreateWithoutCollisionGroupsInput>
  }

  export type EvasionPlanCreateWithoutCollisionGroupInput = {
    id?: string
    maneuverEpoch: Date | string
    thrustDirection: string
    requiredDeltaV_m_s: number
    newExpectedMissDistance_km: number
  }

  export type EvasionPlanUncheckedCreateWithoutCollisionGroupInput = {
    id?: string
    maneuverEpoch: Date | string
    thrustDirection: string
    requiredDeltaV_m_s: number
    newExpectedMissDistance_km: number
  }

  export type EvasionPlanCreateOrConnectWithoutCollisionGroupInput = {
    where: EvasionPlanWhereUniqueInput
    create: XOR<EvasionPlanCreateWithoutCollisionGroupInput, EvasionPlanUncheckedCreateWithoutCollisionGroupInput>
  }

  export type CDMUpsertWithWhereUniqueWithoutCollisionGroupInput = {
    where: CDMWhereUniqueInput
    update: XOR<CDMUpdateWithoutCollisionGroupInput, CDMUncheckedUpdateWithoutCollisionGroupInput>
    create: XOR<CDMCreateWithoutCollisionGroupInput, CDMUncheckedCreateWithoutCollisionGroupInput>
  }

  export type CDMUpdateWithWhereUniqueWithoutCollisionGroupInput = {
    where: CDMWhereUniqueInput
    data: XOR<CDMUpdateWithoutCollisionGroupInput, CDMUncheckedUpdateWithoutCollisionGroupInput>
  }

  export type CDMUpdateManyWithWhereWithoutCollisionGroupInput = {
    where: CDMScalarWhereInput
    data: XOR<CDMUpdateManyMutationInput, CDMUncheckedUpdateManyWithoutCollisionGroupInput>
  }

  export type CDMScalarWhereInput = {
    AND?: CDMScalarWhereInput | CDMScalarWhereInput[]
    OR?: CDMScalarWhereInput[]
    NOT?: CDMScalarWhereInput | CDMScalarWhereInput[]
    id?: StringFilter<"CDM"> | string
    minRange?: IntFilter<"CDM"> | number
    tca?: DateTimeFilter<"CDM"> | Date | string
    risk?: FloatFilter<"CDM"> | number
    sourceCreatedAt?: DateTimeFilter<"CDM"> | Date | string
    collisionGroupId?: StringFilter<"CDM"> | string
  }

  export type SatelliteUpsertWithWhereUniqueWithoutCollisionGroupsInput = {
    where: SatelliteWhereUniqueInput
    update: XOR<SatelliteUpdateWithoutCollisionGroupsInput, SatelliteUncheckedUpdateWithoutCollisionGroupsInput>
    create: XOR<SatelliteCreateWithoutCollisionGroupsInput, SatelliteUncheckedCreateWithoutCollisionGroupsInput>
  }

  export type SatelliteUpdateWithWhereUniqueWithoutCollisionGroupsInput = {
    where: SatelliteWhereUniqueInput
    data: XOR<SatelliteUpdateWithoutCollisionGroupsInput, SatelliteUncheckedUpdateWithoutCollisionGroupsInput>
  }

  export type SatelliteUpdateManyWithWhereWithoutCollisionGroupsInput = {
    where: SatelliteScalarWhereInput
    data: XOR<SatelliteUpdateManyMutationInput, SatelliteUncheckedUpdateManyWithoutCollisionGroupsInput>
  }

  export type EvasionPlanUpsertWithoutCollisionGroupInput = {
    update: XOR<EvasionPlanUpdateWithoutCollisionGroupInput, EvasionPlanUncheckedUpdateWithoutCollisionGroupInput>
    create: XOR<EvasionPlanCreateWithoutCollisionGroupInput, EvasionPlanUncheckedCreateWithoutCollisionGroupInput>
    where?: EvasionPlanWhereInput
  }

  export type EvasionPlanUpdateToOneWithWhereWithoutCollisionGroupInput = {
    where?: EvasionPlanWhereInput
    data: XOR<EvasionPlanUpdateWithoutCollisionGroupInput, EvasionPlanUncheckedUpdateWithoutCollisionGroupInput>
  }

  export type EvasionPlanUpdateWithoutCollisionGroupInput = {
    id?: StringFieldUpdateOperationsInput | string
    maneuverEpoch?: DateTimeFieldUpdateOperationsInput | Date | string
    thrustDirection?: StringFieldUpdateOperationsInput | string
    requiredDeltaV_m_s?: FloatFieldUpdateOperationsInput | number
    newExpectedMissDistance_km?: FloatFieldUpdateOperationsInput | number
  }

  export type EvasionPlanUncheckedUpdateWithoutCollisionGroupInput = {
    id?: StringFieldUpdateOperationsInput | string
    maneuverEpoch?: DateTimeFieldUpdateOperationsInput | Date | string
    thrustDirection?: StringFieldUpdateOperationsInput | string
    requiredDeltaV_m_s?: FloatFieldUpdateOperationsInput | number
    newExpectedMissDistance_km?: FloatFieldUpdateOperationsInput | number
  }

  export type CollisionGroupCreateWithoutEvasionPlanInput = {
    id?: string
    riskProbability: number
    isCollision: boolean
    createdAt?: Date | string
    tca: Date | string
    cdms?: CDMCreateNestedManyWithoutCollisionGroupInput
    satellites?: SatelliteCreateNestedManyWithoutCollisionGroupsInput
  }

  export type CollisionGroupUncheckedCreateWithoutEvasionPlanInput = {
    id?: string
    riskProbability: number
    isCollision: boolean
    createdAt?: Date | string
    tca: Date | string
    cdms?: CDMUncheckedCreateNestedManyWithoutCollisionGroupInput
    satellites?: SatelliteUncheckedCreateNestedManyWithoutCollisionGroupsInput
  }

  export type CollisionGroupCreateOrConnectWithoutEvasionPlanInput = {
    where: CollisionGroupWhereUniqueInput
    create: XOR<CollisionGroupCreateWithoutEvasionPlanInput, CollisionGroupUncheckedCreateWithoutEvasionPlanInput>
  }

  export type CollisionGroupUpsertWithoutEvasionPlanInput = {
    update: XOR<CollisionGroupUpdateWithoutEvasionPlanInput, CollisionGroupUncheckedUpdateWithoutEvasionPlanInput>
    create: XOR<CollisionGroupCreateWithoutEvasionPlanInput, CollisionGroupUncheckedCreateWithoutEvasionPlanInput>
    where?: CollisionGroupWhereInput
  }

  export type CollisionGroupUpdateToOneWithWhereWithoutEvasionPlanInput = {
    where?: CollisionGroupWhereInput
    data: XOR<CollisionGroupUpdateWithoutEvasionPlanInput, CollisionGroupUncheckedUpdateWithoutEvasionPlanInput>
  }

  export type CollisionGroupUpdateWithoutEvasionPlanInput = {
    id?: StringFieldUpdateOperationsInput | string
    riskProbability?: FloatFieldUpdateOperationsInput | number
    isCollision?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tca?: DateTimeFieldUpdateOperationsInput | Date | string
    cdms?: CDMUpdateManyWithoutCollisionGroupNestedInput
    satellites?: SatelliteUpdateManyWithoutCollisionGroupsNestedInput
  }

  export type CollisionGroupUncheckedUpdateWithoutEvasionPlanInput = {
    id?: StringFieldUpdateOperationsInput | string
    riskProbability?: FloatFieldUpdateOperationsInput | number
    isCollision?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tca?: DateTimeFieldUpdateOperationsInput | Date | string
    cdms?: CDMUncheckedUpdateManyWithoutCollisionGroupNestedInput
    satellites?: SatelliteUncheckedUpdateManyWithoutCollisionGroupsNestedInput
  }

  export type SatelliteUpdateWithoutUserInput = {
    noradId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    tle0?: StringFieldUpdateOperationsInput | string
    tle1?: StringFieldUpdateOperationsInput | string
    tle2?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    CollisionGroups?: CollisionGroupUpdateManyWithoutSatellitesNestedInput
  }

  export type SatelliteUncheckedUpdateWithoutUserInput = {
    noradId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    tle0?: StringFieldUpdateOperationsInput | string
    tle1?: StringFieldUpdateOperationsInput | string
    tle2?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    CollisionGroups?: CollisionGroupUncheckedUpdateManyWithoutSatellitesNestedInput
  }

  export type SatelliteUncheckedUpdateManyWithoutUserInput = {
    noradId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    tle0?: StringFieldUpdateOperationsInput | string
    tle1?: StringFieldUpdateOperationsInput | string
    tle2?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUpdateWithoutSatellitesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
  }

  export type UserUncheckedUpdateWithoutSatellitesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
  }

  export type UserUncheckedUpdateManyWithoutSatellitesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
  }

  export type CollisionGroupUpdateWithoutSatellitesInput = {
    id?: StringFieldUpdateOperationsInput | string
    riskProbability?: FloatFieldUpdateOperationsInput | number
    isCollision?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tca?: DateTimeFieldUpdateOperationsInput | Date | string
    cdms?: CDMUpdateManyWithoutCollisionGroupNestedInput
    EvasionPlan?: EvasionPlanUpdateOneWithoutCollisionGroupNestedInput
  }

  export type CollisionGroupUncheckedUpdateWithoutSatellitesInput = {
    id?: StringFieldUpdateOperationsInput | string
    riskProbability?: FloatFieldUpdateOperationsInput | number
    isCollision?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tca?: DateTimeFieldUpdateOperationsInput | Date | string
    cdms?: CDMUncheckedUpdateManyWithoutCollisionGroupNestedInput
    EvasionPlan?: EvasionPlanUncheckedUpdateOneWithoutCollisionGroupNestedInput
  }

  export type CollisionGroupUncheckedUpdateManyWithoutSatellitesInput = {
    id?: StringFieldUpdateOperationsInput | string
    riskProbability?: FloatFieldUpdateOperationsInput | number
    isCollision?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tca?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CDMCreateManyCollisionGroupInput = {
    id?: string
    minRange: number
    tca: Date | string
    risk: number
    sourceCreatedAt: Date | string
  }

  export type CDMUpdateWithoutCollisionGroupInput = {
    id?: StringFieldUpdateOperationsInput | string
    minRange?: IntFieldUpdateOperationsInput | number
    tca?: DateTimeFieldUpdateOperationsInput | Date | string
    risk?: FloatFieldUpdateOperationsInput | number
    sourceCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CDMUncheckedUpdateWithoutCollisionGroupInput = {
    id?: StringFieldUpdateOperationsInput | string
    minRange?: IntFieldUpdateOperationsInput | number
    tca?: DateTimeFieldUpdateOperationsInput | Date | string
    risk?: FloatFieldUpdateOperationsInput | number
    sourceCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CDMUncheckedUpdateManyWithoutCollisionGroupInput = {
    id?: StringFieldUpdateOperationsInput | string
    minRange?: IntFieldUpdateOperationsInput | number
    tca?: DateTimeFieldUpdateOperationsInput | Date | string
    risk?: FloatFieldUpdateOperationsInput | number
    sourceCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SatelliteUpdateWithoutCollisionGroupsInput = {
    noradId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    tle0?: StringFieldUpdateOperationsInput | string
    tle1?: StringFieldUpdateOperationsInput | string
    tle2?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateManyWithoutSatellitesNestedInput
  }

  export type SatelliteUncheckedUpdateWithoutCollisionGroupsInput = {
    noradId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    tle0?: StringFieldUpdateOperationsInput | string
    tle1?: StringFieldUpdateOperationsInput | string
    tle2?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUncheckedUpdateManyWithoutSatellitesNestedInput
  }

  export type SatelliteUncheckedUpdateManyWithoutCollisionGroupsInput = {
    noradId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    tle0?: StringFieldUpdateOperationsInput | string
    tle1?: StringFieldUpdateOperationsInput | string
    tle2?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}