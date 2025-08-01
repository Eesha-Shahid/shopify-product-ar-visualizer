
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
 * Model Session
 * 
 */
export type Session = $Result.DefaultSelection<Prisma.$SessionPayload>
/**
 * Model ProductVisualiser
 * 
 */
export type ProductVisualiser = $Result.DefaultSelection<Prisma.$ProductVisualiserPayload>
/**
 * Model Variant
 * 
 */
export type Variant = $Result.DefaultSelection<Prisma.$VariantPayload>
/**
 * Model ConnectedProduct
 * 
 */
export type ConnectedProduct = $Result.DefaultSelection<Prisma.$ConnectedProductPayload>
/**
 * Model CollectionVisualiser
 * 
 */
export type CollectionVisualiser = $Result.DefaultSelection<Prisma.$CollectionVisualiserPayload>
/**
 * Model CollectionVisualisersOnProductVisualisers
 * 
 */
export type CollectionVisualisersOnProductVisualisers = $Result.DefaultSelection<Prisma.$CollectionVisualisersOnProductVisualisersPayload>
/**
 * Model GeneralSettings
 * 
 */
export type GeneralSettings = $Result.DefaultSelection<Prisma.$GeneralSettingsPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Sessions
 * const sessions = await prisma.session.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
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
   * // Fetch zero or more Sessions
   * const sessions = await prisma.session.findMany()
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
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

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
   * `prisma.session`: Exposes CRUD operations for the **Session** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Sessions
    * const sessions = await prisma.session.findMany()
    * ```
    */
  get session(): Prisma.SessionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.productVisualiser`: Exposes CRUD operations for the **ProductVisualiser** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProductVisualisers
    * const productVisualisers = await prisma.productVisualiser.findMany()
    * ```
    */
  get productVisualiser(): Prisma.ProductVisualiserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.variant`: Exposes CRUD operations for the **Variant** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Variants
    * const variants = await prisma.variant.findMany()
    * ```
    */
  get variant(): Prisma.VariantDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.connectedProduct`: Exposes CRUD operations for the **ConnectedProduct** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ConnectedProducts
    * const connectedProducts = await prisma.connectedProduct.findMany()
    * ```
    */
  get connectedProduct(): Prisma.ConnectedProductDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.collectionVisualiser`: Exposes CRUD operations for the **CollectionVisualiser** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CollectionVisualisers
    * const collectionVisualisers = await prisma.collectionVisualiser.findMany()
    * ```
    */
  get collectionVisualiser(): Prisma.CollectionVisualiserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.collectionVisualisersOnProductVisualisers`: Exposes CRUD operations for the **CollectionVisualisersOnProductVisualisers** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CollectionVisualisersOnProductVisualisers
    * const collectionVisualisersOnProductVisualisers = await prisma.collectionVisualisersOnProductVisualisers.findMany()
    * ```
    */
  get collectionVisualisersOnProductVisualisers(): Prisma.CollectionVisualisersOnProductVisualisersDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.generalSettings`: Exposes CRUD operations for the **GeneralSettings** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more GeneralSettings
    * const generalSettings = await prisma.generalSettings.findMany()
    * ```
    */
  get generalSettings(): Prisma.GeneralSettingsDelegate<ExtArgs, ClientOptions>;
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
   * Prisma Client JS version: 6.7.0
   * Query Engine version: 3cff47a7f5d65c3ea74883f1d736e41d68ce91ed
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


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
    Session: 'Session',
    ProductVisualiser: 'ProductVisualiser',
    Variant: 'Variant',
    ConnectedProduct: 'ConnectedProduct',
    CollectionVisualiser: 'CollectionVisualiser',
    CollectionVisualisersOnProductVisualisers: 'CollectionVisualisersOnProductVisualisers',
    GeneralSettings: 'GeneralSettings'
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
      modelProps: "session" | "productVisualiser" | "variant" | "connectedProduct" | "collectionVisualiser" | "collectionVisualisersOnProductVisualisers" | "generalSettings"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Session: {
        payload: Prisma.$SessionPayload<ExtArgs>
        fields: Prisma.SessionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SessionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SessionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          findFirst: {
            args: Prisma.SessionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SessionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          findMany: {
            args: Prisma.SessionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          create: {
            args: Prisma.SessionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          createMany: {
            args: Prisma.SessionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SessionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          delete: {
            args: Prisma.SessionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          update: {
            args: Prisma.SessionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          deleteMany: {
            args: Prisma.SessionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SessionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SessionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          upsert: {
            args: Prisma.SessionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          aggregate: {
            args: Prisma.SessionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSession>
          }
          groupBy: {
            args: Prisma.SessionGroupByArgs<ExtArgs>
            result: $Utils.Optional<SessionGroupByOutputType>[]
          }
          count: {
            args: Prisma.SessionCountArgs<ExtArgs>
            result: $Utils.Optional<SessionCountAggregateOutputType> | number
          }
        }
      }
      ProductVisualiser: {
        payload: Prisma.$ProductVisualiserPayload<ExtArgs>
        fields: Prisma.ProductVisualiserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProductVisualiserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVisualiserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProductVisualiserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVisualiserPayload>
          }
          findFirst: {
            args: Prisma.ProductVisualiserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVisualiserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProductVisualiserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVisualiserPayload>
          }
          findMany: {
            args: Prisma.ProductVisualiserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVisualiserPayload>[]
          }
          create: {
            args: Prisma.ProductVisualiserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVisualiserPayload>
          }
          createMany: {
            args: Prisma.ProductVisualiserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProductVisualiserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVisualiserPayload>[]
          }
          delete: {
            args: Prisma.ProductVisualiserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVisualiserPayload>
          }
          update: {
            args: Prisma.ProductVisualiserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVisualiserPayload>
          }
          deleteMany: {
            args: Prisma.ProductVisualiserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProductVisualiserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProductVisualiserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVisualiserPayload>[]
          }
          upsert: {
            args: Prisma.ProductVisualiserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVisualiserPayload>
          }
          aggregate: {
            args: Prisma.ProductVisualiserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProductVisualiser>
          }
          groupBy: {
            args: Prisma.ProductVisualiserGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProductVisualiserGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProductVisualiserCountArgs<ExtArgs>
            result: $Utils.Optional<ProductVisualiserCountAggregateOutputType> | number
          }
        }
      }
      Variant: {
        payload: Prisma.$VariantPayload<ExtArgs>
        fields: Prisma.VariantFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VariantFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VariantPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VariantFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VariantPayload>
          }
          findFirst: {
            args: Prisma.VariantFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VariantPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VariantFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VariantPayload>
          }
          findMany: {
            args: Prisma.VariantFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VariantPayload>[]
          }
          create: {
            args: Prisma.VariantCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VariantPayload>
          }
          createMany: {
            args: Prisma.VariantCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VariantCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VariantPayload>[]
          }
          delete: {
            args: Prisma.VariantDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VariantPayload>
          }
          update: {
            args: Prisma.VariantUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VariantPayload>
          }
          deleteMany: {
            args: Prisma.VariantDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VariantUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.VariantUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VariantPayload>[]
          }
          upsert: {
            args: Prisma.VariantUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VariantPayload>
          }
          aggregate: {
            args: Prisma.VariantAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVariant>
          }
          groupBy: {
            args: Prisma.VariantGroupByArgs<ExtArgs>
            result: $Utils.Optional<VariantGroupByOutputType>[]
          }
          count: {
            args: Prisma.VariantCountArgs<ExtArgs>
            result: $Utils.Optional<VariantCountAggregateOutputType> | number
          }
        }
      }
      ConnectedProduct: {
        payload: Prisma.$ConnectedProductPayload<ExtArgs>
        fields: Prisma.ConnectedProductFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ConnectedProductFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConnectedProductPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ConnectedProductFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConnectedProductPayload>
          }
          findFirst: {
            args: Prisma.ConnectedProductFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConnectedProductPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ConnectedProductFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConnectedProductPayload>
          }
          findMany: {
            args: Prisma.ConnectedProductFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConnectedProductPayload>[]
          }
          create: {
            args: Prisma.ConnectedProductCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConnectedProductPayload>
          }
          createMany: {
            args: Prisma.ConnectedProductCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ConnectedProductCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConnectedProductPayload>[]
          }
          delete: {
            args: Prisma.ConnectedProductDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConnectedProductPayload>
          }
          update: {
            args: Prisma.ConnectedProductUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConnectedProductPayload>
          }
          deleteMany: {
            args: Prisma.ConnectedProductDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ConnectedProductUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ConnectedProductUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConnectedProductPayload>[]
          }
          upsert: {
            args: Prisma.ConnectedProductUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConnectedProductPayload>
          }
          aggregate: {
            args: Prisma.ConnectedProductAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateConnectedProduct>
          }
          groupBy: {
            args: Prisma.ConnectedProductGroupByArgs<ExtArgs>
            result: $Utils.Optional<ConnectedProductGroupByOutputType>[]
          }
          count: {
            args: Prisma.ConnectedProductCountArgs<ExtArgs>
            result: $Utils.Optional<ConnectedProductCountAggregateOutputType> | number
          }
        }
      }
      CollectionVisualiser: {
        payload: Prisma.$CollectionVisualiserPayload<ExtArgs>
        fields: Prisma.CollectionVisualiserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CollectionVisualiserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionVisualiserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CollectionVisualiserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionVisualiserPayload>
          }
          findFirst: {
            args: Prisma.CollectionVisualiserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionVisualiserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CollectionVisualiserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionVisualiserPayload>
          }
          findMany: {
            args: Prisma.CollectionVisualiserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionVisualiserPayload>[]
          }
          create: {
            args: Prisma.CollectionVisualiserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionVisualiserPayload>
          }
          createMany: {
            args: Prisma.CollectionVisualiserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CollectionVisualiserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionVisualiserPayload>[]
          }
          delete: {
            args: Prisma.CollectionVisualiserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionVisualiserPayload>
          }
          update: {
            args: Prisma.CollectionVisualiserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionVisualiserPayload>
          }
          deleteMany: {
            args: Prisma.CollectionVisualiserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CollectionVisualiserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CollectionVisualiserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionVisualiserPayload>[]
          }
          upsert: {
            args: Prisma.CollectionVisualiserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionVisualiserPayload>
          }
          aggregate: {
            args: Prisma.CollectionVisualiserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCollectionVisualiser>
          }
          groupBy: {
            args: Prisma.CollectionVisualiserGroupByArgs<ExtArgs>
            result: $Utils.Optional<CollectionVisualiserGroupByOutputType>[]
          }
          count: {
            args: Prisma.CollectionVisualiserCountArgs<ExtArgs>
            result: $Utils.Optional<CollectionVisualiserCountAggregateOutputType> | number
          }
        }
      }
      CollectionVisualisersOnProductVisualisers: {
        payload: Prisma.$CollectionVisualisersOnProductVisualisersPayload<ExtArgs>
        fields: Prisma.CollectionVisualisersOnProductVisualisersFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CollectionVisualisersOnProductVisualisersFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionVisualisersOnProductVisualisersPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CollectionVisualisersOnProductVisualisersFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionVisualisersOnProductVisualisersPayload>
          }
          findFirst: {
            args: Prisma.CollectionVisualisersOnProductVisualisersFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionVisualisersOnProductVisualisersPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CollectionVisualisersOnProductVisualisersFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionVisualisersOnProductVisualisersPayload>
          }
          findMany: {
            args: Prisma.CollectionVisualisersOnProductVisualisersFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionVisualisersOnProductVisualisersPayload>[]
          }
          create: {
            args: Prisma.CollectionVisualisersOnProductVisualisersCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionVisualisersOnProductVisualisersPayload>
          }
          createMany: {
            args: Prisma.CollectionVisualisersOnProductVisualisersCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CollectionVisualisersOnProductVisualisersCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionVisualisersOnProductVisualisersPayload>[]
          }
          delete: {
            args: Prisma.CollectionVisualisersOnProductVisualisersDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionVisualisersOnProductVisualisersPayload>
          }
          update: {
            args: Prisma.CollectionVisualisersOnProductVisualisersUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionVisualisersOnProductVisualisersPayload>
          }
          deleteMany: {
            args: Prisma.CollectionVisualisersOnProductVisualisersDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CollectionVisualisersOnProductVisualisersUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CollectionVisualisersOnProductVisualisersUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionVisualisersOnProductVisualisersPayload>[]
          }
          upsert: {
            args: Prisma.CollectionVisualisersOnProductVisualisersUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionVisualisersOnProductVisualisersPayload>
          }
          aggregate: {
            args: Prisma.CollectionVisualisersOnProductVisualisersAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCollectionVisualisersOnProductVisualisers>
          }
          groupBy: {
            args: Prisma.CollectionVisualisersOnProductVisualisersGroupByArgs<ExtArgs>
            result: $Utils.Optional<CollectionVisualisersOnProductVisualisersGroupByOutputType>[]
          }
          count: {
            args: Prisma.CollectionVisualisersOnProductVisualisersCountArgs<ExtArgs>
            result: $Utils.Optional<CollectionVisualisersOnProductVisualisersCountAggregateOutputType> | number
          }
        }
      }
      GeneralSettings: {
        payload: Prisma.$GeneralSettingsPayload<ExtArgs>
        fields: Prisma.GeneralSettingsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.GeneralSettingsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralSettingsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.GeneralSettingsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralSettingsPayload>
          }
          findFirst: {
            args: Prisma.GeneralSettingsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralSettingsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.GeneralSettingsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralSettingsPayload>
          }
          findMany: {
            args: Prisma.GeneralSettingsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralSettingsPayload>[]
          }
          create: {
            args: Prisma.GeneralSettingsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralSettingsPayload>
          }
          createMany: {
            args: Prisma.GeneralSettingsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.GeneralSettingsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralSettingsPayload>[]
          }
          delete: {
            args: Prisma.GeneralSettingsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralSettingsPayload>
          }
          update: {
            args: Prisma.GeneralSettingsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralSettingsPayload>
          }
          deleteMany: {
            args: Prisma.GeneralSettingsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.GeneralSettingsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.GeneralSettingsUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralSettingsPayload>[]
          }
          upsert: {
            args: Prisma.GeneralSettingsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralSettingsPayload>
          }
          aggregate: {
            args: Prisma.GeneralSettingsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateGeneralSettings>
          }
          groupBy: {
            args: Prisma.GeneralSettingsGroupByArgs<ExtArgs>
            result: $Utils.Optional<GeneralSettingsGroupByOutputType>[]
          }
          count: {
            args: Prisma.GeneralSettingsCountArgs<ExtArgs>
            result: $Utils.Optional<GeneralSettingsCountAggregateOutputType> | number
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
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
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
    session?: SessionOmit
    productVisualiser?: ProductVisualiserOmit
    variant?: VariantOmit
    connectedProduct?: ConnectedProductOmit
    collectionVisualiser?: CollectionVisualiserOmit
    collectionVisualisersOnProductVisualisers?: CollectionVisualisersOnProductVisualisersOmit
    generalSettings?: GeneralSettingsOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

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

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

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
   * Count Type ProductVisualiserCountOutputType
   */

  export type ProductVisualiserCountOutputType = {
    connectedProducts: number
    variants: number
    collectionVisualisers: number
  }

  export type ProductVisualiserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    connectedProducts?: boolean | ProductVisualiserCountOutputTypeCountConnectedProductsArgs
    variants?: boolean | ProductVisualiserCountOutputTypeCountVariantsArgs
    collectionVisualisers?: boolean | ProductVisualiserCountOutputTypeCountCollectionVisualisersArgs
  }

  // Custom InputTypes
  /**
   * ProductVisualiserCountOutputType without action
   */
  export type ProductVisualiserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVisualiserCountOutputType
     */
    select?: ProductVisualiserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ProductVisualiserCountOutputType without action
   */
  export type ProductVisualiserCountOutputTypeCountConnectedProductsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ConnectedProductWhereInput
  }

  /**
   * ProductVisualiserCountOutputType without action
   */
  export type ProductVisualiserCountOutputTypeCountVariantsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VariantWhereInput
  }

  /**
   * ProductVisualiserCountOutputType without action
   */
  export type ProductVisualiserCountOutputTypeCountCollectionVisualisersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CollectionVisualisersOnProductVisualisersWhereInput
  }


  /**
   * Count Type CollectionVisualiserCountOutputType
   */

  export type CollectionVisualiserCountOutputType = {
    productVisualisers: number
  }

  export type CollectionVisualiserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    productVisualisers?: boolean | CollectionVisualiserCountOutputTypeCountProductVisualisersArgs
  }

  // Custom InputTypes
  /**
   * CollectionVisualiserCountOutputType without action
   */
  export type CollectionVisualiserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionVisualiserCountOutputType
     */
    select?: CollectionVisualiserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CollectionVisualiserCountOutputType without action
   */
  export type CollectionVisualiserCountOutputTypeCountProductVisualisersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CollectionVisualisersOnProductVisualisersWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Session
   */

  export type AggregateSession = {
    _count: SessionCountAggregateOutputType | null
    _avg: SessionAvgAggregateOutputType | null
    _sum: SessionSumAggregateOutputType | null
    _min: SessionMinAggregateOutputType | null
    _max: SessionMaxAggregateOutputType | null
  }

  export type SessionAvgAggregateOutputType = {
    userId: number | null
  }

  export type SessionSumAggregateOutputType = {
    userId: bigint | null
  }

  export type SessionMinAggregateOutputType = {
    id: string | null
    shop: string | null
    state: string | null
    isOnline: boolean | null
    scope: string | null
    expires: Date | null
    accessToken: string | null
    userId: bigint | null
    firstName: string | null
    lastName: string | null
    email: string | null
    accountOwner: boolean | null
    locale: string | null
    collaborator: boolean | null
    emailVerified: boolean | null
  }

  export type SessionMaxAggregateOutputType = {
    id: string | null
    shop: string | null
    state: string | null
    isOnline: boolean | null
    scope: string | null
    expires: Date | null
    accessToken: string | null
    userId: bigint | null
    firstName: string | null
    lastName: string | null
    email: string | null
    accountOwner: boolean | null
    locale: string | null
    collaborator: boolean | null
    emailVerified: boolean | null
  }

  export type SessionCountAggregateOutputType = {
    id: number
    shop: number
    state: number
    isOnline: number
    scope: number
    expires: number
    accessToken: number
    userId: number
    firstName: number
    lastName: number
    email: number
    accountOwner: number
    locale: number
    collaborator: number
    emailVerified: number
    _all: number
  }


  export type SessionAvgAggregateInputType = {
    userId?: true
  }

  export type SessionSumAggregateInputType = {
    userId?: true
  }

  export type SessionMinAggregateInputType = {
    id?: true
    shop?: true
    state?: true
    isOnline?: true
    scope?: true
    expires?: true
    accessToken?: true
    userId?: true
    firstName?: true
    lastName?: true
    email?: true
    accountOwner?: true
    locale?: true
    collaborator?: true
    emailVerified?: true
  }

  export type SessionMaxAggregateInputType = {
    id?: true
    shop?: true
    state?: true
    isOnline?: true
    scope?: true
    expires?: true
    accessToken?: true
    userId?: true
    firstName?: true
    lastName?: true
    email?: true
    accountOwner?: true
    locale?: true
    collaborator?: true
    emailVerified?: true
  }

  export type SessionCountAggregateInputType = {
    id?: true
    shop?: true
    state?: true
    isOnline?: true
    scope?: true
    expires?: true
    accessToken?: true
    userId?: true
    firstName?: true
    lastName?: true
    email?: true
    accountOwner?: true
    locale?: true
    collaborator?: true
    emailVerified?: true
    _all?: true
  }

  export type SessionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Session to aggregate.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Sessions
    **/
    _count?: true | SessionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SessionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SessionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SessionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SessionMaxAggregateInputType
  }

  export type GetSessionAggregateType<T extends SessionAggregateArgs> = {
        [P in keyof T & keyof AggregateSession]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSession[P]>
      : GetScalarType<T[P], AggregateSession[P]>
  }




  export type SessionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SessionWhereInput
    orderBy?: SessionOrderByWithAggregationInput | SessionOrderByWithAggregationInput[]
    by: SessionScalarFieldEnum[] | SessionScalarFieldEnum
    having?: SessionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SessionCountAggregateInputType | true
    _avg?: SessionAvgAggregateInputType
    _sum?: SessionSumAggregateInputType
    _min?: SessionMinAggregateInputType
    _max?: SessionMaxAggregateInputType
  }

  export type SessionGroupByOutputType = {
    id: string
    shop: string
    state: string
    isOnline: boolean
    scope: string | null
    expires: Date | null
    accessToken: string
    userId: bigint | null
    firstName: string | null
    lastName: string | null
    email: string | null
    accountOwner: boolean
    locale: string | null
    collaborator: boolean | null
    emailVerified: boolean | null
    _count: SessionCountAggregateOutputType | null
    _avg: SessionAvgAggregateOutputType | null
    _sum: SessionSumAggregateOutputType | null
    _min: SessionMinAggregateOutputType | null
    _max: SessionMaxAggregateOutputType | null
  }

  type GetSessionGroupByPayload<T extends SessionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SessionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SessionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SessionGroupByOutputType[P]>
            : GetScalarType<T[P], SessionGroupByOutputType[P]>
        }
      >
    >


  export type SessionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shop?: boolean
    state?: boolean
    isOnline?: boolean
    scope?: boolean
    expires?: boolean
    accessToken?: boolean
    userId?: boolean
    firstName?: boolean
    lastName?: boolean
    email?: boolean
    accountOwner?: boolean
    locale?: boolean
    collaborator?: boolean
    emailVerified?: boolean
  }, ExtArgs["result"]["session"]>

  export type SessionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shop?: boolean
    state?: boolean
    isOnline?: boolean
    scope?: boolean
    expires?: boolean
    accessToken?: boolean
    userId?: boolean
    firstName?: boolean
    lastName?: boolean
    email?: boolean
    accountOwner?: boolean
    locale?: boolean
    collaborator?: boolean
    emailVerified?: boolean
  }, ExtArgs["result"]["session"]>

  export type SessionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shop?: boolean
    state?: boolean
    isOnline?: boolean
    scope?: boolean
    expires?: boolean
    accessToken?: boolean
    userId?: boolean
    firstName?: boolean
    lastName?: boolean
    email?: boolean
    accountOwner?: boolean
    locale?: boolean
    collaborator?: boolean
    emailVerified?: boolean
  }, ExtArgs["result"]["session"]>

  export type SessionSelectScalar = {
    id?: boolean
    shop?: boolean
    state?: boolean
    isOnline?: boolean
    scope?: boolean
    expires?: boolean
    accessToken?: boolean
    userId?: boolean
    firstName?: boolean
    lastName?: boolean
    email?: boolean
    accountOwner?: boolean
    locale?: boolean
    collaborator?: boolean
    emailVerified?: boolean
  }

  export type SessionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "shop" | "state" | "isOnline" | "scope" | "expires" | "accessToken" | "userId" | "firstName" | "lastName" | "email" | "accountOwner" | "locale" | "collaborator" | "emailVerified", ExtArgs["result"]["session"]>

  export type $SessionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Session"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      shop: string
      state: string
      isOnline: boolean
      scope: string | null
      expires: Date | null
      accessToken: string
      userId: bigint | null
      firstName: string | null
      lastName: string | null
      email: string | null
      accountOwner: boolean
      locale: string | null
      collaborator: boolean | null
      emailVerified: boolean | null
    }, ExtArgs["result"]["session"]>
    composites: {}
  }

  type SessionGetPayload<S extends boolean | null | undefined | SessionDefaultArgs> = $Result.GetResult<Prisma.$SessionPayload, S>

  type SessionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SessionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SessionCountAggregateInputType | true
    }

  export interface SessionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Session'], meta: { name: 'Session' } }
    /**
     * Find zero or one Session that matches the filter.
     * @param {SessionFindUniqueArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SessionFindUniqueArgs>(args: SelectSubset<T, SessionFindUniqueArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Session that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SessionFindUniqueOrThrowArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SessionFindUniqueOrThrowArgs>(args: SelectSubset<T, SessionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Session that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindFirstArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SessionFindFirstArgs>(args?: SelectSubset<T, SessionFindFirstArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Session that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindFirstOrThrowArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SessionFindFirstOrThrowArgs>(args?: SelectSubset<T, SessionFindFirstOrThrowArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Sessions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Sessions
     * const sessions = await prisma.session.findMany()
     * 
     * // Get first 10 Sessions
     * const sessions = await prisma.session.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const sessionWithIdOnly = await prisma.session.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SessionFindManyArgs>(args?: SelectSubset<T, SessionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Session.
     * @param {SessionCreateArgs} args - Arguments to create a Session.
     * @example
     * // Create one Session
     * const Session = await prisma.session.create({
     *   data: {
     *     // ... data to create a Session
     *   }
     * })
     * 
     */
    create<T extends SessionCreateArgs>(args: SelectSubset<T, SessionCreateArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Sessions.
     * @param {SessionCreateManyArgs} args - Arguments to create many Sessions.
     * @example
     * // Create many Sessions
     * const session = await prisma.session.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SessionCreateManyArgs>(args?: SelectSubset<T, SessionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Sessions and returns the data saved in the database.
     * @param {SessionCreateManyAndReturnArgs} args - Arguments to create many Sessions.
     * @example
     * // Create many Sessions
     * const session = await prisma.session.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Sessions and only return the `id`
     * const sessionWithIdOnly = await prisma.session.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SessionCreateManyAndReturnArgs>(args?: SelectSubset<T, SessionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Session.
     * @param {SessionDeleteArgs} args - Arguments to delete one Session.
     * @example
     * // Delete one Session
     * const Session = await prisma.session.delete({
     *   where: {
     *     // ... filter to delete one Session
     *   }
     * })
     * 
     */
    delete<T extends SessionDeleteArgs>(args: SelectSubset<T, SessionDeleteArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Session.
     * @param {SessionUpdateArgs} args - Arguments to update one Session.
     * @example
     * // Update one Session
     * const session = await prisma.session.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SessionUpdateArgs>(args: SelectSubset<T, SessionUpdateArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Sessions.
     * @param {SessionDeleteManyArgs} args - Arguments to filter Sessions to delete.
     * @example
     * // Delete a few Sessions
     * const { count } = await prisma.session.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SessionDeleteManyArgs>(args?: SelectSubset<T, SessionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Sessions
     * const session = await prisma.session.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SessionUpdateManyArgs>(args: SelectSubset<T, SessionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sessions and returns the data updated in the database.
     * @param {SessionUpdateManyAndReturnArgs} args - Arguments to update many Sessions.
     * @example
     * // Update many Sessions
     * const session = await prisma.session.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Sessions and only return the `id`
     * const sessionWithIdOnly = await prisma.session.updateManyAndReturn({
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
    updateManyAndReturn<T extends SessionUpdateManyAndReturnArgs>(args: SelectSubset<T, SessionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Session.
     * @param {SessionUpsertArgs} args - Arguments to update or create a Session.
     * @example
     * // Update or create a Session
     * const session = await prisma.session.upsert({
     *   create: {
     *     // ... data to create a Session
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Session we want to update
     *   }
     * })
     */
    upsert<T extends SessionUpsertArgs>(args: SelectSubset<T, SessionUpsertArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Sessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionCountArgs} args - Arguments to filter Sessions to count.
     * @example
     * // Count the number of Sessions
     * const count = await prisma.session.count({
     *   where: {
     *     // ... the filter for the Sessions we want to count
     *   }
     * })
    **/
    count<T extends SessionCountArgs>(
      args?: Subset<T, SessionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SessionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Session.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends SessionAggregateArgs>(args: Subset<T, SessionAggregateArgs>): Prisma.PrismaPromise<GetSessionAggregateType<T>>

    /**
     * Group by Session.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionGroupByArgs} args - Group by arguments.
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
      T extends SessionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SessionGroupByArgs['orderBy'] }
        : { orderBy?: SessionGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, SessionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSessionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Session model
   */
  readonly fields: SessionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Session.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SessionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the Session model
   */
  interface SessionFieldRefs {
    readonly id: FieldRef<"Session", 'String'>
    readonly shop: FieldRef<"Session", 'String'>
    readonly state: FieldRef<"Session", 'String'>
    readonly isOnline: FieldRef<"Session", 'Boolean'>
    readonly scope: FieldRef<"Session", 'String'>
    readonly expires: FieldRef<"Session", 'DateTime'>
    readonly accessToken: FieldRef<"Session", 'String'>
    readonly userId: FieldRef<"Session", 'BigInt'>
    readonly firstName: FieldRef<"Session", 'String'>
    readonly lastName: FieldRef<"Session", 'String'>
    readonly email: FieldRef<"Session", 'String'>
    readonly accountOwner: FieldRef<"Session", 'Boolean'>
    readonly locale: FieldRef<"Session", 'String'>
    readonly collaborator: FieldRef<"Session", 'Boolean'>
    readonly emailVerified: FieldRef<"Session", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * Session findUnique
   */
  export type SessionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session findUniqueOrThrow
   */
  export type SessionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session findFirst
   */
  export type SessionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sessions.
     */
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session findFirstOrThrow
   */
  export type SessionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sessions.
     */
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session findMany
   */
  export type SessionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Filter, which Sessions to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session create
   */
  export type SessionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * The data needed to create a Session.
     */
    data: XOR<SessionCreateInput, SessionUncheckedCreateInput>
  }

  /**
   * Session createMany
   */
  export type SessionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Sessions.
     */
    data: SessionCreateManyInput | SessionCreateManyInput[]
  }

  /**
   * Session createManyAndReturn
   */
  export type SessionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * The data used to create many Sessions.
     */
    data: SessionCreateManyInput | SessionCreateManyInput[]
  }

  /**
   * Session update
   */
  export type SessionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * The data needed to update a Session.
     */
    data: XOR<SessionUpdateInput, SessionUncheckedUpdateInput>
    /**
     * Choose, which Session to update.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session updateMany
   */
  export type SessionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Sessions.
     */
    data: XOR<SessionUpdateManyMutationInput, SessionUncheckedUpdateManyInput>
    /**
     * Filter which Sessions to update
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to update.
     */
    limit?: number
  }

  /**
   * Session updateManyAndReturn
   */
  export type SessionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * The data used to update Sessions.
     */
    data: XOR<SessionUpdateManyMutationInput, SessionUncheckedUpdateManyInput>
    /**
     * Filter which Sessions to update
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to update.
     */
    limit?: number
  }

  /**
   * Session upsert
   */
  export type SessionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * The filter to search for the Session to update in case it exists.
     */
    where: SessionWhereUniqueInput
    /**
     * In case the Session found by the `where` argument doesn't exist, create a new Session with this data.
     */
    create: XOR<SessionCreateInput, SessionUncheckedCreateInput>
    /**
     * In case the Session was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SessionUpdateInput, SessionUncheckedUpdateInput>
  }

  /**
   * Session delete
   */
  export type SessionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Filter which Session to delete.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session deleteMany
   */
  export type SessionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Sessions to delete
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to delete.
     */
    limit?: number
  }

  /**
   * Session without action
   */
  export type SessionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
  }


  /**
   * Model ProductVisualiser
   */

  export type AggregateProductVisualiser = {
    _count: ProductVisualiserCountAggregateOutputType | null
    _avg: ProductVisualiserAvgAggregateOutputType | null
    _sum: ProductVisualiserSumAggregateOutputType | null
    _min: ProductVisualiserMinAggregateOutputType | null
    _max: ProductVisualiserMaxAggregateOutputType | null
  }

  export type ProductVisualiserAvgAggregateOutputType = {
    id: number | null
  }

  export type ProductVisualiserSumAggregateOutputType = {
    id: number | null
  }

  export type ProductVisualiserMinAggregateOutputType = {
    id: number | null
    name: string | null
    metricUnit: string | null
    imperialUnit: string | null
    status: string | null
    thumbnail: string | null
    createdAt: Date | null
  }

  export type ProductVisualiserMaxAggregateOutputType = {
    id: number | null
    name: string | null
    metricUnit: string | null
    imperialUnit: string | null
    status: string | null
    thumbnail: string | null
    createdAt: Date | null
  }

  export type ProductVisualiserCountAggregateOutputType = {
    id: number
    name: number
    metricUnit: number
    imperialUnit: number
    status: number
    thumbnail: number
    createdAt: number
    _all: number
  }


  export type ProductVisualiserAvgAggregateInputType = {
    id?: true
  }

  export type ProductVisualiserSumAggregateInputType = {
    id?: true
  }

  export type ProductVisualiserMinAggregateInputType = {
    id?: true
    name?: true
    metricUnit?: true
    imperialUnit?: true
    status?: true
    thumbnail?: true
    createdAt?: true
  }

  export type ProductVisualiserMaxAggregateInputType = {
    id?: true
    name?: true
    metricUnit?: true
    imperialUnit?: true
    status?: true
    thumbnail?: true
    createdAt?: true
  }

  export type ProductVisualiserCountAggregateInputType = {
    id?: true
    name?: true
    metricUnit?: true
    imperialUnit?: true
    status?: true
    thumbnail?: true
    createdAt?: true
    _all?: true
  }

  export type ProductVisualiserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProductVisualiser to aggregate.
     */
    where?: ProductVisualiserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductVisualisers to fetch.
     */
    orderBy?: ProductVisualiserOrderByWithRelationInput | ProductVisualiserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProductVisualiserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductVisualisers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductVisualisers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProductVisualisers
    **/
    _count?: true | ProductVisualiserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProductVisualiserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProductVisualiserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProductVisualiserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProductVisualiserMaxAggregateInputType
  }

  export type GetProductVisualiserAggregateType<T extends ProductVisualiserAggregateArgs> = {
        [P in keyof T & keyof AggregateProductVisualiser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProductVisualiser[P]>
      : GetScalarType<T[P], AggregateProductVisualiser[P]>
  }




  export type ProductVisualiserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductVisualiserWhereInput
    orderBy?: ProductVisualiserOrderByWithAggregationInput | ProductVisualiserOrderByWithAggregationInput[]
    by: ProductVisualiserScalarFieldEnum[] | ProductVisualiserScalarFieldEnum
    having?: ProductVisualiserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProductVisualiserCountAggregateInputType | true
    _avg?: ProductVisualiserAvgAggregateInputType
    _sum?: ProductVisualiserSumAggregateInputType
    _min?: ProductVisualiserMinAggregateInputType
    _max?: ProductVisualiserMaxAggregateInputType
  }

  export type ProductVisualiserGroupByOutputType = {
    id: number
    name: string
    metricUnit: string
    imperialUnit: string
    status: string
    thumbnail: string
    createdAt: Date
    _count: ProductVisualiserCountAggregateOutputType | null
    _avg: ProductVisualiserAvgAggregateOutputType | null
    _sum: ProductVisualiserSumAggregateOutputType | null
    _min: ProductVisualiserMinAggregateOutputType | null
    _max: ProductVisualiserMaxAggregateOutputType | null
  }

  type GetProductVisualiserGroupByPayload<T extends ProductVisualiserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProductVisualiserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProductVisualiserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProductVisualiserGroupByOutputType[P]>
            : GetScalarType<T[P], ProductVisualiserGroupByOutputType[P]>
        }
      >
    >


  export type ProductVisualiserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    metricUnit?: boolean
    imperialUnit?: boolean
    status?: boolean
    thumbnail?: boolean
    createdAt?: boolean
    connectedProducts?: boolean | ProductVisualiser$connectedProductsArgs<ExtArgs>
    variants?: boolean | ProductVisualiser$variantsArgs<ExtArgs>
    collectionVisualisers?: boolean | ProductVisualiser$collectionVisualisersArgs<ExtArgs>
    _count?: boolean | ProductVisualiserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["productVisualiser"]>

  export type ProductVisualiserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    metricUnit?: boolean
    imperialUnit?: boolean
    status?: boolean
    thumbnail?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["productVisualiser"]>

  export type ProductVisualiserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    metricUnit?: boolean
    imperialUnit?: boolean
    status?: boolean
    thumbnail?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["productVisualiser"]>

  export type ProductVisualiserSelectScalar = {
    id?: boolean
    name?: boolean
    metricUnit?: boolean
    imperialUnit?: boolean
    status?: boolean
    thumbnail?: boolean
    createdAt?: boolean
  }

  export type ProductVisualiserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "metricUnit" | "imperialUnit" | "status" | "thumbnail" | "createdAt", ExtArgs["result"]["productVisualiser"]>
  export type ProductVisualiserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    connectedProducts?: boolean | ProductVisualiser$connectedProductsArgs<ExtArgs>
    variants?: boolean | ProductVisualiser$variantsArgs<ExtArgs>
    collectionVisualisers?: boolean | ProductVisualiser$collectionVisualisersArgs<ExtArgs>
    _count?: boolean | ProductVisualiserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ProductVisualiserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ProductVisualiserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ProductVisualiserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProductVisualiser"
    objects: {
      connectedProducts: Prisma.$ConnectedProductPayload<ExtArgs>[]
      variants: Prisma.$VariantPayload<ExtArgs>[]
      collectionVisualisers: Prisma.$CollectionVisualisersOnProductVisualisersPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      metricUnit: string
      imperialUnit: string
      status: string
      thumbnail: string
      createdAt: Date
    }, ExtArgs["result"]["productVisualiser"]>
    composites: {}
  }

  type ProductVisualiserGetPayload<S extends boolean | null | undefined | ProductVisualiserDefaultArgs> = $Result.GetResult<Prisma.$ProductVisualiserPayload, S>

  type ProductVisualiserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProductVisualiserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProductVisualiserCountAggregateInputType | true
    }

  export interface ProductVisualiserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProductVisualiser'], meta: { name: 'ProductVisualiser' } }
    /**
     * Find zero or one ProductVisualiser that matches the filter.
     * @param {ProductVisualiserFindUniqueArgs} args - Arguments to find a ProductVisualiser
     * @example
     * // Get one ProductVisualiser
     * const productVisualiser = await prisma.productVisualiser.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProductVisualiserFindUniqueArgs>(args: SelectSubset<T, ProductVisualiserFindUniqueArgs<ExtArgs>>): Prisma__ProductVisualiserClient<$Result.GetResult<Prisma.$ProductVisualiserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ProductVisualiser that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProductVisualiserFindUniqueOrThrowArgs} args - Arguments to find a ProductVisualiser
     * @example
     * // Get one ProductVisualiser
     * const productVisualiser = await prisma.productVisualiser.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProductVisualiserFindUniqueOrThrowArgs>(args: SelectSubset<T, ProductVisualiserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProductVisualiserClient<$Result.GetResult<Prisma.$ProductVisualiserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProductVisualiser that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductVisualiserFindFirstArgs} args - Arguments to find a ProductVisualiser
     * @example
     * // Get one ProductVisualiser
     * const productVisualiser = await prisma.productVisualiser.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProductVisualiserFindFirstArgs>(args?: SelectSubset<T, ProductVisualiserFindFirstArgs<ExtArgs>>): Prisma__ProductVisualiserClient<$Result.GetResult<Prisma.$ProductVisualiserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProductVisualiser that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductVisualiserFindFirstOrThrowArgs} args - Arguments to find a ProductVisualiser
     * @example
     * // Get one ProductVisualiser
     * const productVisualiser = await prisma.productVisualiser.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProductVisualiserFindFirstOrThrowArgs>(args?: SelectSubset<T, ProductVisualiserFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProductVisualiserClient<$Result.GetResult<Prisma.$ProductVisualiserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ProductVisualisers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductVisualiserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProductVisualisers
     * const productVisualisers = await prisma.productVisualiser.findMany()
     * 
     * // Get first 10 ProductVisualisers
     * const productVisualisers = await prisma.productVisualiser.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const productVisualiserWithIdOnly = await prisma.productVisualiser.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProductVisualiserFindManyArgs>(args?: SelectSubset<T, ProductVisualiserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductVisualiserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ProductVisualiser.
     * @param {ProductVisualiserCreateArgs} args - Arguments to create a ProductVisualiser.
     * @example
     * // Create one ProductVisualiser
     * const ProductVisualiser = await prisma.productVisualiser.create({
     *   data: {
     *     // ... data to create a ProductVisualiser
     *   }
     * })
     * 
     */
    create<T extends ProductVisualiserCreateArgs>(args: SelectSubset<T, ProductVisualiserCreateArgs<ExtArgs>>): Prisma__ProductVisualiserClient<$Result.GetResult<Prisma.$ProductVisualiserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ProductVisualisers.
     * @param {ProductVisualiserCreateManyArgs} args - Arguments to create many ProductVisualisers.
     * @example
     * // Create many ProductVisualisers
     * const productVisualiser = await prisma.productVisualiser.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProductVisualiserCreateManyArgs>(args?: SelectSubset<T, ProductVisualiserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProductVisualisers and returns the data saved in the database.
     * @param {ProductVisualiserCreateManyAndReturnArgs} args - Arguments to create many ProductVisualisers.
     * @example
     * // Create many ProductVisualisers
     * const productVisualiser = await prisma.productVisualiser.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProductVisualisers and only return the `id`
     * const productVisualiserWithIdOnly = await prisma.productVisualiser.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProductVisualiserCreateManyAndReturnArgs>(args?: SelectSubset<T, ProductVisualiserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductVisualiserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ProductVisualiser.
     * @param {ProductVisualiserDeleteArgs} args - Arguments to delete one ProductVisualiser.
     * @example
     * // Delete one ProductVisualiser
     * const ProductVisualiser = await prisma.productVisualiser.delete({
     *   where: {
     *     // ... filter to delete one ProductVisualiser
     *   }
     * })
     * 
     */
    delete<T extends ProductVisualiserDeleteArgs>(args: SelectSubset<T, ProductVisualiserDeleteArgs<ExtArgs>>): Prisma__ProductVisualiserClient<$Result.GetResult<Prisma.$ProductVisualiserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ProductVisualiser.
     * @param {ProductVisualiserUpdateArgs} args - Arguments to update one ProductVisualiser.
     * @example
     * // Update one ProductVisualiser
     * const productVisualiser = await prisma.productVisualiser.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProductVisualiserUpdateArgs>(args: SelectSubset<T, ProductVisualiserUpdateArgs<ExtArgs>>): Prisma__ProductVisualiserClient<$Result.GetResult<Prisma.$ProductVisualiserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ProductVisualisers.
     * @param {ProductVisualiserDeleteManyArgs} args - Arguments to filter ProductVisualisers to delete.
     * @example
     * // Delete a few ProductVisualisers
     * const { count } = await prisma.productVisualiser.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProductVisualiserDeleteManyArgs>(args?: SelectSubset<T, ProductVisualiserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProductVisualisers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductVisualiserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProductVisualisers
     * const productVisualiser = await prisma.productVisualiser.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProductVisualiserUpdateManyArgs>(args: SelectSubset<T, ProductVisualiserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProductVisualisers and returns the data updated in the database.
     * @param {ProductVisualiserUpdateManyAndReturnArgs} args - Arguments to update many ProductVisualisers.
     * @example
     * // Update many ProductVisualisers
     * const productVisualiser = await prisma.productVisualiser.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ProductVisualisers and only return the `id`
     * const productVisualiserWithIdOnly = await prisma.productVisualiser.updateManyAndReturn({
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
    updateManyAndReturn<T extends ProductVisualiserUpdateManyAndReturnArgs>(args: SelectSubset<T, ProductVisualiserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductVisualiserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ProductVisualiser.
     * @param {ProductVisualiserUpsertArgs} args - Arguments to update or create a ProductVisualiser.
     * @example
     * // Update or create a ProductVisualiser
     * const productVisualiser = await prisma.productVisualiser.upsert({
     *   create: {
     *     // ... data to create a ProductVisualiser
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProductVisualiser we want to update
     *   }
     * })
     */
    upsert<T extends ProductVisualiserUpsertArgs>(args: SelectSubset<T, ProductVisualiserUpsertArgs<ExtArgs>>): Prisma__ProductVisualiserClient<$Result.GetResult<Prisma.$ProductVisualiserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ProductVisualisers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductVisualiserCountArgs} args - Arguments to filter ProductVisualisers to count.
     * @example
     * // Count the number of ProductVisualisers
     * const count = await prisma.productVisualiser.count({
     *   where: {
     *     // ... the filter for the ProductVisualisers we want to count
     *   }
     * })
    **/
    count<T extends ProductVisualiserCountArgs>(
      args?: Subset<T, ProductVisualiserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProductVisualiserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProductVisualiser.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductVisualiserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ProductVisualiserAggregateArgs>(args: Subset<T, ProductVisualiserAggregateArgs>): Prisma.PrismaPromise<GetProductVisualiserAggregateType<T>>

    /**
     * Group by ProductVisualiser.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductVisualiserGroupByArgs} args - Group by arguments.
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
      T extends ProductVisualiserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProductVisualiserGroupByArgs['orderBy'] }
        : { orderBy?: ProductVisualiserGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ProductVisualiserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProductVisualiserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProductVisualiser model
   */
  readonly fields: ProductVisualiserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProductVisualiser.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProductVisualiserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    connectedProducts<T extends ProductVisualiser$connectedProductsArgs<ExtArgs> = {}>(args?: Subset<T, ProductVisualiser$connectedProductsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConnectedProductPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    variants<T extends ProductVisualiser$variantsArgs<ExtArgs> = {}>(args?: Subset<T, ProductVisualiser$variantsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VariantPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    collectionVisualisers<T extends ProductVisualiser$collectionVisualisersArgs<ExtArgs> = {}>(args?: Subset<T, ProductVisualiser$collectionVisualisersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CollectionVisualisersOnProductVisualisersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the ProductVisualiser model
   */
  interface ProductVisualiserFieldRefs {
    readonly id: FieldRef<"ProductVisualiser", 'Int'>
    readonly name: FieldRef<"ProductVisualiser", 'String'>
    readonly metricUnit: FieldRef<"ProductVisualiser", 'String'>
    readonly imperialUnit: FieldRef<"ProductVisualiser", 'String'>
    readonly status: FieldRef<"ProductVisualiser", 'String'>
    readonly thumbnail: FieldRef<"ProductVisualiser", 'String'>
    readonly createdAt: FieldRef<"ProductVisualiser", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ProductVisualiser findUnique
   */
  export type ProductVisualiserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVisualiser
     */
    select?: ProductVisualiserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVisualiser
     */
    omit?: ProductVisualiserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVisualiserInclude<ExtArgs> | null
    /**
     * Filter, which ProductVisualiser to fetch.
     */
    where: ProductVisualiserWhereUniqueInput
  }

  /**
   * ProductVisualiser findUniqueOrThrow
   */
  export type ProductVisualiserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVisualiser
     */
    select?: ProductVisualiserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVisualiser
     */
    omit?: ProductVisualiserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVisualiserInclude<ExtArgs> | null
    /**
     * Filter, which ProductVisualiser to fetch.
     */
    where: ProductVisualiserWhereUniqueInput
  }

  /**
   * ProductVisualiser findFirst
   */
  export type ProductVisualiserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVisualiser
     */
    select?: ProductVisualiserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVisualiser
     */
    omit?: ProductVisualiserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVisualiserInclude<ExtArgs> | null
    /**
     * Filter, which ProductVisualiser to fetch.
     */
    where?: ProductVisualiserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductVisualisers to fetch.
     */
    orderBy?: ProductVisualiserOrderByWithRelationInput | ProductVisualiserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProductVisualisers.
     */
    cursor?: ProductVisualiserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductVisualisers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductVisualisers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProductVisualisers.
     */
    distinct?: ProductVisualiserScalarFieldEnum | ProductVisualiserScalarFieldEnum[]
  }

  /**
   * ProductVisualiser findFirstOrThrow
   */
  export type ProductVisualiserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVisualiser
     */
    select?: ProductVisualiserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVisualiser
     */
    omit?: ProductVisualiserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVisualiserInclude<ExtArgs> | null
    /**
     * Filter, which ProductVisualiser to fetch.
     */
    where?: ProductVisualiserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductVisualisers to fetch.
     */
    orderBy?: ProductVisualiserOrderByWithRelationInput | ProductVisualiserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProductVisualisers.
     */
    cursor?: ProductVisualiserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductVisualisers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductVisualisers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProductVisualisers.
     */
    distinct?: ProductVisualiserScalarFieldEnum | ProductVisualiserScalarFieldEnum[]
  }

  /**
   * ProductVisualiser findMany
   */
  export type ProductVisualiserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVisualiser
     */
    select?: ProductVisualiserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVisualiser
     */
    omit?: ProductVisualiserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVisualiserInclude<ExtArgs> | null
    /**
     * Filter, which ProductVisualisers to fetch.
     */
    where?: ProductVisualiserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductVisualisers to fetch.
     */
    orderBy?: ProductVisualiserOrderByWithRelationInput | ProductVisualiserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProductVisualisers.
     */
    cursor?: ProductVisualiserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductVisualisers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductVisualisers.
     */
    skip?: number
    distinct?: ProductVisualiserScalarFieldEnum | ProductVisualiserScalarFieldEnum[]
  }

  /**
   * ProductVisualiser create
   */
  export type ProductVisualiserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVisualiser
     */
    select?: ProductVisualiserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVisualiser
     */
    omit?: ProductVisualiserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVisualiserInclude<ExtArgs> | null
    /**
     * The data needed to create a ProductVisualiser.
     */
    data: XOR<ProductVisualiserCreateInput, ProductVisualiserUncheckedCreateInput>
  }

  /**
   * ProductVisualiser createMany
   */
  export type ProductVisualiserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProductVisualisers.
     */
    data: ProductVisualiserCreateManyInput | ProductVisualiserCreateManyInput[]
  }

  /**
   * ProductVisualiser createManyAndReturn
   */
  export type ProductVisualiserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVisualiser
     */
    select?: ProductVisualiserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVisualiser
     */
    omit?: ProductVisualiserOmit<ExtArgs> | null
    /**
     * The data used to create many ProductVisualisers.
     */
    data: ProductVisualiserCreateManyInput | ProductVisualiserCreateManyInput[]
  }

  /**
   * ProductVisualiser update
   */
  export type ProductVisualiserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVisualiser
     */
    select?: ProductVisualiserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVisualiser
     */
    omit?: ProductVisualiserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVisualiserInclude<ExtArgs> | null
    /**
     * The data needed to update a ProductVisualiser.
     */
    data: XOR<ProductVisualiserUpdateInput, ProductVisualiserUncheckedUpdateInput>
    /**
     * Choose, which ProductVisualiser to update.
     */
    where: ProductVisualiserWhereUniqueInput
  }

  /**
   * ProductVisualiser updateMany
   */
  export type ProductVisualiserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProductVisualisers.
     */
    data: XOR<ProductVisualiserUpdateManyMutationInput, ProductVisualiserUncheckedUpdateManyInput>
    /**
     * Filter which ProductVisualisers to update
     */
    where?: ProductVisualiserWhereInput
    /**
     * Limit how many ProductVisualisers to update.
     */
    limit?: number
  }

  /**
   * ProductVisualiser updateManyAndReturn
   */
  export type ProductVisualiserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVisualiser
     */
    select?: ProductVisualiserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVisualiser
     */
    omit?: ProductVisualiserOmit<ExtArgs> | null
    /**
     * The data used to update ProductVisualisers.
     */
    data: XOR<ProductVisualiserUpdateManyMutationInput, ProductVisualiserUncheckedUpdateManyInput>
    /**
     * Filter which ProductVisualisers to update
     */
    where?: ProductVisualiserWhereInput
    /**
     * Limit how many ProductVisualisers to update.
     */
    limit?: number
  }

  /**
   * ProductVisualiser upsert
   */
  export type ProductVisualiserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVisualiser
     */
    select?: ProductVisualiserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVisualiser
     */
    omit?: ProductVisualiserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVisualiserInclude<ExtArgs> | null
    /**
     * The filter to search for the ProductVisualiser to update in case it exists.
     */
    where: ProductVisualiserWhereUniqueInput
    /**
     * In case the ProductVisualiser found by the `where` argument doesn't exist, create a new ProductVisualiser with this data.
     */
    create: XOR<ProductVisualiserCreateInput, ProductVisualiserUncheckedCreateInput>
    /**
     * In case the ProductVisualiser was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProductVisualiserUpdateInput, ProductVisualiserUncheckedUpdateInput>
  }

  /**
   * ProductVisualiser delete
   */
  export type ProductVisualiserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVisualiser
     */
    select?: ProductVisualiserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVisualiser
     */
    omit?: ProductVisualiserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVisualiserInclude<ExtArgs> | null
    /**
     * Filter which ProductVisualiser to delete.
     */
    where: ProductVisualiserWhereUniqueInput
  }

  /**
   * ProductVisualiser deleteMany
   */
  export type ProductVisualiserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProductVisualisers to delete
     */
    where?: ProductVisualiserWhereInput
    /**
     * Limit how many ProductVisualisers to delete.
     */
    limit?: number
  }

  /**
   * ProductVisualiser.connectedProducts
   */
  export type ProductVisualiser$connectedProductsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectedProduct
     */
    select?: ConnectedProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConnectedProduct
     */
    omit?: ConnectedProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConnectedProductInclude<ExtArgs> | null
    where?: ConnectedProductWhereInput
    orderBy?: ConnectedProductOrderByWithRelationInput | ConnectedProductOrderByWithRelationInput[]
    cursor?: ConnectedProductWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ConnectedProductScalarFieldEnum | ConnectedProductScalarFieldEnum[]
  }

  /**
   * ProductVisualiser.variants
   */
  export type ProductVisualiser$variantsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Variant
     */
    select?: VariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Variant
     */
    omit?: VariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VariantInclude<ExtArgs> | null
    where?: VariantWhereInput
    orderBy?: VariantOrderByWithRelationInput | VariantOrderByWithRelationInput[]
    cursor?: VariantWhereUniqueInput
    take?: number
    skip?: number
    distinct?: VariantScalarFieldEnum | VariantScalarFieldEnum[]
  }

  /**
   * ProductVisualiser.collectionVisualisers
   */
  export type ProductVisualiser$collectionVisualisersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionVisualisersOnProductVisualisers
     */
    select?: CollectionVisualisersOnProductVisualisersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollectionVisualisersOnProductVisualisers
     */
    omit?: CollectionVisualisersOnProductVisualisersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionVisualisersOnProductVisualisersInclude<ExtArgs> | null
    where?: CollectionVisualisersOnProductVisualisersWhereInput
    orderBy?: CollectionVisualisersOnProductVisualisersOrderByWithRelationInput | CollectionVisualisersOnProductVisualisersOrderByWithRelationInput[]
    cursor?: CollectionVisualisersOnProductVisualisersWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CollectionVisualisersOnProductVisualisersScalarFieldEnum | CollectionVisualisersOnProductVisualisersScalarFieldEnum[]
  }

  /**
   * ProductVisualiser without action
   */
  export type ProductVisualiserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVisualiser
     */
    select?: ProductVisualiserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVisualiser
     */
    omit?: ProductVisualiserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVisualiserInclude<ExtArgs> | null
  }


  /**
   * Model Variant
   */

  export type AggregateVariant = {
    _count: VariantCountAggregateOutputType | null
    _avg: VariantAvgAggregateOutputType | null
    _sum: VariantSumAggregateOutputType | null
    _min: VariantMinAggregateOutputType | null
    _max: VariantMaxAggregateOutputType | null
  }

  export type VariantAvgAggregateOutputType = {
    id: number | null
    productVisualiserId: number | null
  }

  export type VariantSumAggregateOutputType = {
    id: number | null
    productVisualiserId: number | null
  }

  export type VariantMinAggregateOutputType = {
    id: number | null
    name: string | null
    productVisualiserId: number | null
    iconUrl: string | null
    iconColour: string | null
    glbFile: string | null
    usdzFile: string | null
    createdAt: Date | null
  }

  export type VariantMaxAggregateOutputType = {
    id: number | null
    name: string | null
    productVisualiserId: number | null
    iconUrl: string | null
    iconColour: string | null
    glbFile: string | null
    usdzFile: string | null
    createdAt: Date | null
  }

  export type VariantCountAggregateOutputType = {
    id: number
    name: number
    productVisualiserId: number
    iconUrl: number
    iconColour: number
    glbFile: number
    usdzFile: number
    createdAt: number
    _all: number
  }


  export type VariantAvgAggregateInputType = {
    id?: true
    productVisualiserId?: true
  }

  export type VariantSumAggregateInputType = {
    id?: true
    productVisualiserId?: true
  }

  export type VariantMinAggregateInputType = {
    id?: true
    name?: true
    productVisualiserId?: true
    iconUrl?: true
    iconColour?: true
    glbFile?: true
    usdzFile?: true
    createdAt?: true
  }

  export type VariantMaxAggregateInputType = {
    id?: true
    name?: true
    productVisualiserId?: true
    iconUrl?: true
    iconColour?: true
    glbFile?: true
    usdzFile?: true
    createdAt?: true
  }

  export type VariantCountAggregateInputType = {
    id?: true
    name?: true
    productVisualiserId?: true
    iconUrl?: true
    iconColour?: true
    glbFile?: true
    usdzFile?: true
    createdAt?: true
    _all?: true
  }

  export type VariantAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Variant to aggregate.
     */
    where?: VariantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Variants to fetch.
     */
    orderBy?: VariantOrderByWithRelationInput | VariantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VariantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Variants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Variants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Variants
    **/
    _count?: true | VariantCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: VariantAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: VariantSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VariantMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VariantMaxAggregateInputType
  }

  export type GetVariantAggregateType<T extends VariantAggregateArgs> = {
        [P in keyof T & keyof AggregateVariant]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVariant[P]>
      : GetScalarType<T[P], AggregateVariant[P]>
  }




  export type VariantGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VariantWhereInput
    orderBy?: VariantOrderByWithAggregationInput | VariantOrderByWithAggregationInput[]
    by: VariantScalarFieldEnum[] | VariantScalarFieldEnum
    having?: VariantScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VariantCountAggregateInputType | true
    _avg?: VariantAvgAggregateInputType
    _sum?: VariantSumAggregateInputType
    _min?: VariantMinAggregateInputType
    _max?: VariantMaxAggregateInputType
  }

  export type VariantGroupByOutputType = {
    id: number
    name: string
    productVisualiserId: number
    iconUrl: string | null
    iconColour: string | null
    glbFile: string
    usdzFile: string
    createdAt: Date
    _count: VariantCountAggregateOutputType | null
    _avg: VariantAvgAggregateOutputType | null
    _sum: VariantSumAggregateOutputType | null
    _min: VariantMinAggregateOutputType | null
    _max: VariantMaxAggregateOutputType | null
  }

  type GetVariantGroupByPayload<T extends VariantGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VariantGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VariantGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VariantGroupByOutputType[P]>
            : GetScalarType<T[P], VariantGroupByOutputType[P]>
        }
      >
    >


  export type VariantSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    productVisualiserId?: boolean
    iconUrl?: boolean
    iconColour?: boolean
    glbFile?: boolean
    usdzFile?: boolean
    createdAt?: boolean
    productVisualiser?: boolean | ProductVisualiserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["variant"]>

  export type VariantSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    productVisualiserId?: boolean
    iconUrl?: boolean
    iconColour?: boolean
    glbFile?: boolean
    usdzFile?: boolean
    createdAt?: boolean
    productVisualiser?: boolean | ProductVisualiserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["variant"]>

  export type VariantSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    productVisualiserId?: boolean
    iconUrl?: boolean
    iconColour?: boolean
    glbFile?: boolean
    usdzFile?: boolean
    createdAt?: boolean
    productVisualiser?: boolean | ProductVisualiserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["variant"]>

  export type VariantSelectScalar = {
    id?: boolean
    name?: boolean
    productVisualiserId?: boolean
    iconUrl?: boolean
    iconColour?: boolean
    glbFile?: boolean
    usdzFile?: boolean
    createdAt?: boolean
  }

  export type VariantOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "productVisualiserId" | "iconUrl" | "iconColour" | "glbFile" | "usdzFile" | "createdAt", ExtArgs["result"]["variant"]>
  export type VariantInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    productVisualiser?: boolean | ProductVisualiserDefaultArgs<ExtArgs>
  }
  export type VariantIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    productVisualiser?: boolean | ProductVisualiserDefaultArgs<ExtArgs>
  }
  export type VariantIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    productVisualiser?: boolean | ProductVisualiserDefaultArgs<ExtArgs>
  }

  export type $VariantPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Variant"
    objects: {
      productVisualiser: Prisma.$ProductVisualiserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      productVisualiserId: number
      iconUrl: string | null
      iconColour: string | null
      glbFile: string
      usdzFile: string
      createdAt: Date
    }, ExtArgs["result"]["variant"]>
    composites: {}
  }

  type VariantGetPayload<S extends boolean | null | undefined | VariantDefaultArgs> = $Result.GetResult<Prisma.$VariantPayload, S>

  type VariantCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<VariantFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: VariantCountAggregateInputType | true
    }

  export interface VariantDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Variant'], meta: { name: 'Variant' } }
    /**
     * Find zero or one Variant that matches the filter.
     * @param {VariantFindUniqueArgs} args - Arguments to find a Variant
     * @example
     * // Get one Variant
     * const variant = await prisma.variant.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VariantFindUniqueArgs>(args: SelectSubset<T, VariantFindUniqueArgs<ExtArgs>>): Prisma__VariantClient<$Result.GetResult<Prisma.$VariantPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Variant that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {VariantFindUniqueOrThrowArgs} args - Arguments to find a Variant
     * @example
     * // Get one Variant
     * const variant = await prisma.variant.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VariantFindUniqueOrThrowArgs>(args: SelectSubset<T, VariantFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VariantClient<$Result.GetResult<Prisma.$VariantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Variant that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VariantFindFirstArgs} args - Arguments to find a Variant
     * @example
     * // Get one Variant
     * const variant = await prisma.variant.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VariantFindFirstArgs>(args?: SelectSubset<T, VariantFindFirstArgs<ExtArgs>>): Prisma__VariantClient<$Result.GetResult<Prisma.$VariantPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Variant that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VariantFindFirstOrThrowArgs} args - Arguments to find a Variant
     * @example
     * // Get one Variant
     * const variant = await prisma.variant.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VariantFindFirstOrThrowArgs>(args?: SelectSubset<T, VariantFindFirstOrThrowArgs<ExtArgs>>): Prisma__VariantClient<$Result.GetResult<Prisma.$VariantPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Variants that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VariantFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Variants
     * const variants = await prisma.variant.findMany()
     * 
     * // Get first 10 Variants
     * const variants = await prisma.variant.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const variantWithIdOnly = await prisma.variant.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VariantFindManyArgs>(args?: SelectSubset<T, VariantFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VariantPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Variant.
     * @param {VariantCreateArgs} args - Arguments to create a Variant.
     * @example
     * // Create one Variant
     * const Variant = await prisma.variant.create({
     *   data: {
     *     // ... data to create a Variant
     *   }
     * })
     * 
     */
    create<T extends VariantCreateArgs>(args: SelectSubset<T, VariantCreateArgs<ExtArgs>>): Prisma__VariantClient<$Result.GetResult<Prisma.$VariantPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Variants.
     * @param {VariantCreateManyArgs} args - Arguments to create many Variants.
     * @example
     * // Create many Variants
     * const variant = await prisma.variant.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VariantCreateManyArgs>(args?: SelectSubset<T, VariantCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Variants and returns the data saved in the database.
     * @param {VariantCreateManyAndReturnArgs} args - Arguments to create many Variants.
     * @example
     * // Create many Variants
     * const variant = await prisma.variant.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Variants and only return the `id`
     * const variantWithIdOnly = await prisma.variant.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VariantCreateManyAndReturnArgs>(args?: SelectSubset<T, VariantCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VariantPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Variant.
     * @param {VariantDeleteArgs} args - Arguments to delete one Variant.
     * @example
     * // Delete one Variant
     * const Variant = await prisma.variant.delete({
     *   where: {
     *     // ... filter to delete one Variant
     *   }
     * })
     * 
     */
    delete<T extends VariantDeleteArgs>(args: SelectSubset<T, VariantDeleteArgs<ExtArgs>>): Prisma__VariantClient<$Result.GetResult<Prisma.$VariantPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Variant.
     * @param {VariantUpdateArgs} args - Arguments to update one Variant.
     * @example
     * // Update one Variant
     * const variant = await prisma.variant.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VariantUpdateArgs>(args: SelectSubset<T, VariantUpdateArgs<ExtArgs>>): Prisma__VariantClient<$Result.GetResult<Prisma.$VariantPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Variants.
     * @param {VariantDeleteManyArgs} args - Arguments to filter Variants to delete.
     * @example
     * // Delete a few Variants
     * const { count } = await prisma.variant.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VariantDeleteManyArgs>(args?: SelectSubset<T, VariantDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Variants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VariantUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Variants
     * const variant = await prisma.variant.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VariantUpdateManyArgs>(args: SelectSubset<T, VariantUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Variants and returns the data updated in the database.
     * @param {VariantUpdateManyAndReturnArgs} args - Arguments to update many Variants.
     * @example
     * // Update many Variants
     * const variant = await prisma.variant.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Variants and only return the `id`
     * const variantWithIdOnly = await prisma.variant.updateManyAndReturn({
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
    updateManyAndReturn<T extends VariantUpdateManyAndReturnArgs>(args: SelectSubset<T, VariantUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VariantPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Variant.
     * @param {VariantUpsertArgs} args - Arguments to update or create a Variant.
     * @example
     * // Update or create a Variant
     * const variant = await prisma.variant.upsert({
     *   create: {
     *     // ... data to create a Variant
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Variant we want to update
     *   }
     * })
     */
    upsert<T extends VariantUpsertArgs>(args: SelectSubset<T, VariantUpsertArgs<ExtArgs>>): Prisma__VariantClient<$Result.GetResult<Prisma.$VariantPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Variants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VariantCountArgs} args - Arguments to filter Variants to count.
     * @example
     * // Count the number of Variants
     * const count = await prisma.variant.count({
     *   where: {
     *     // ... the filter for the Variants we want to count
     *   }
     * })
    **/
    count<T extends VariantCountArgs>(
      args?: Subset<T, VariantCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VariantCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Variant.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VariantAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends VariantAggregateArgs>(args: Subset<T, VariantAggregateArgs>): Prisma.PrismaPromise<GetVariantAggregateType<T>>

    /**
     * Group by Variant.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VariantGroupByArgs} args - Group by arguments.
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
      T extends VariantGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VariantGroupByArgs['orderBy'] }
        : { orderBy?: VariantGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, VariantGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVariantGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Variant model
   */
  readonly fields: VariantFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Variant.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VariantClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    productVisualiser<T extends ProductVisualiserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductVisualiserDefaultArgs<ExtArgs>>): Prisma__ProductVisualiserClient<$Result.GetResult<Prisma.$ProductVisualiserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the Variant model
   */
  interface VariantFieldRefs {
    readonly id: FieldRef<"Variant", 'Int'>
    readonly name: FieldRef<"Variant", 'String'>
    readonly productVisualiserId: FieldRef<"Variant", 'Int'>
    readonly iconUrl: FieldRef<"Variant", 'String'>
    readonly iconColour: FieldRef<"Variant", 'String'>
    readonly glbFile: FieldRef<"Variant", 'String'>
    readonly usdzFile: FieldRef<"Variant", 'String'>
    readonly createdAt: FieldRef<"Variant", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Variant findUnique
   */
  export type VariantFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Variant
     */
    select?: VariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Variant
     */
    omit?: VariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VariantInclude<ExtArgs> | null
    /**
     * Filter, which Variant to fetch.
     */
    where: VariantWhereUniqueInput
  }

  /**
   * Variant findUniqueOrThrow
   */
  export type VariantFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Variant
     */
    select?: VariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Variant
     */
    omit?: VariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VariantInclude<ExtArgs> | null
    /**
     * Filter, which Variant to fetch.
     */
    where: VariantWhereUniqueInput
  }

  /**
   * Variant findFirst
   */
  export type VariantFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Variant
     */
    select?: VariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Variant
     */
    omit?: VariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VariantInclude<ExtArgs> | null
    /**
     * Filter, which Variant to fetch.
     */
    where?: VariantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Variants to fetch.
     */
    orderBy?: VariantOrderByWithRelationInput | VariantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Variants.
     */
    cursor?: VariantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Variants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Variants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Variants.
     */
    distinct?: VariantScalarFieldEnum | VariantScalarFieldEnum[]
  }

  /**
   * Variant findFirstOrThrow
   */
  export type VariantFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Variant
     */
    select?: VariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Variant
     */
    omit?: VariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VariantInclude<ExtArgs> | null
    /**
     * Filter, which Variant to fetch.
     */
    where?: VariantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Variants to fetch.
     */
    orderBy?: VariantOrderByWithRelationInput | VariantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Variants.
     */
    cursor?: VariantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Variants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Variants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Variants.
     */
    distinct?: VariantScalarFieldEnum | VariantScalarFieldEnum[]
  }

  /**
   * Variant findMany
   */
  export type VariantFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Variant
     */
    select?: VariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Variant
     */
    omit?: VariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VariantInclude<ExtArgs> | null
    /**
     * Filter, which Variants to fetch.
     */
    where?: VariantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Variants to fetch.
     */
    orderBy?: VariantOrderByWithRelationInput | VariantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Variants.
     */
    cursor?: VariantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Variants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Variants.
     */
    skip?: number
    distinct?: VariantScalarFieldEnum | VariantScalarFieldEnum[]
  }

  /**
   * Variant create
   */
  export type VariantCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Variant
     */
    select?: VariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Variant
     */
    omit?: VariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VariantInclude<ExtArgs> | null
    /**
     * The data needed to create a Variant.
     */
    data: XOR<VariantCreateInput, VariantUncheckedCreateInput>
  }

  /**
   * Variant createMany
   */
  export type VariantCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Variants.
     */
    data: VariantCreateManyInput | VariantCreateManyInput[]
  }

  /**
   * Variant createManyAndReturn
   */
  export type VariantCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Variant
     */
    select?: VariantSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Variant
     */
    omit?: VariantOmit<ExtArgs> | null
    /**
     * The data used to create many Variants.
     */
    data: VariantCreateManyInput | VariantCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VariantIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Variant update
   */
  export type VariantUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Variant
     */
    select?: VariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Variant
     */
    omit?: VariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VariantInclude<ExtArgs> | null
    /**
     * The data needed to update a Variant.
     */
    data: XOR<VariantUpdateInput, VariantUncheckedUpdateInput>
    /**
     * Choose, which Variant to update.
     */
    where: VariantWhereUniqueInput
  }

  /**
   * Variant updateMany
   */
  export type VariantUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Variants.
     */
    data: XOR<VariantUpdateManyMutationInput, VariantUncheckedUpdateManyInput>
    /**
     * Filter which Variants to update
     */
    where?: VariantWhereInput
    /**
     * Limit how many Variants to update.
     */
    limit?: number
  }

  /**
   * Variant updateManyAndReturn
   */
  export type VariantUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Variant
     */
    select?: VariantSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Variant
     */
    omit?: VariantOmit<ExtArgs> | null
    /**
     * The data used to update Variants.
     */
    data: XOR<VariantUpdateManyMutationInput, VariantUncheckedUpdateManyInput>
    /**
     * Filter which Variants to update
     */
    where?: VariantWhereInput
    /**
     * Limit how many Variants to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VariantIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Variant upsert
   */
  export type VariantUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Variant
     */
    select?: VariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Variant
     */
    omit?: VariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VariantInclude<ExtArgs> | null
    /**
     * The filter to search for the Variant to update in case it exists.
     */
    where: VariantWhereUniqueInput
    /**
     * In case the Variant found by the `where` argument doesn't exist, create a new Variant with this data.
     */
    create: XOR<VariantCreateInput, VariantUncheckedCreateInput>
    /**
     * In case the Variant was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VariantUpdateInput, VariantUncheckedUpdateInput>
  }

  /**
   * Variant delete
   */
  export type VariantDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Variant
     */
    select?: VariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Variant
     */
    omit?: VariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VariantInclude<ExtArgs> | null
    /**
     * Filter which Variant to delete.
     */
    where: VariantWhereUniqueInput
  }

  /**
   * Variant deleteMany
   */
  export type VariantDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Variants to delete
     */
    where?: VariantWhereInput
    /**
     * Limit how many Variants to delete.
     */
    limit?: number
  }

  /**
   * Variant without action
   */
  export type VariantDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Variant
     */
    select?: VariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Variant
     */
    omit?: VariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VariantInclude<ExtArgs> | null
  }


  /**
   * Model ConnectedProduct
   */

  export type AggregateConnectedProduct = {
    _count: ConnectedProductCountAggregateOutputType | null
    _avg: ConnectedProductAvgAggregateOutputType | null
    _sum: ConnectedProductSumAggregateOutputType | null
    _min: ConnectedProductMinAggregateOutputType | null
    _max: ConnectedProductMaxAggregateOutputType | null
  }

  export type ConnectedProductAvgAggregateOutputType = {
    productVisualiserId: number | null
  }

  export type ConnectedProductSumAggregateOutputType = {
    productVisualiserId: number | null
  }

  export type ConnectedProductMinAggregateOutputType = {
    id: string | null
    productVisualiserId: number | null
  }

  export type ConnectedProductMaxAggregateOutputType = {
    id: string | null
    productVisualiserId: number | null
  }

  export type ConnectedProductCountAggregateOutputType = {
    id: number
    productVisualiserId: number
    _all: number
  }


  export type ConnectedProductAvgAggregateInputType = {
    productVisualiserId?: true
  }

  export type ConnectedProductSumAggregateInputType = {
    productVisualiserId?: true
  }

  export type ConnectedProductMinAggregateInputType = {
    id?: true
    productVisualiserId?: true
  }

  export type ConnectedProductMaxAggregateInputType = {
    id?: true
    productVisualiserId?: true
  }

  export type ConnectedProductCountAggregateInputType = {
    id?: true
    productVisualiserId?: true
    _all?: true
  }

  export type ConnectedProductAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ConnectedProduct to aggregate.
     */
    where?: ConnectedProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ConnectedProducts to fetch.
     */
    orderBy?: ConnectedProductOrderByWithRelationInput | ConnectedProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ConnectedProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ConnectedProducts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ConnectedProducts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ConnectedProducts
    **/
    _count?: true | ConnectedProductCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ConnectedProductAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ConnectedProductSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ConnectedProductMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ConnectedProductMaxAggregateInputType
  }

  export type GetConnectedProductAggregateType<T extends ConnectedProductAggregateArgs> = {
        [P in keyof T & keyof AggregateConnectedProduct]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateConnectedProduct[P]>
      : GetScalarType<T[P], AggregateConnectedProduct[P]>
  }




  export type ConnectedProductGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ConnectedProductWhereInput
    orderBy?: ConnectedProductOrderByWithAggregationInput | ConnectedProductOrderByWithAggregationInput[]
    by: ConnectedProductScalarFieldEnum[] | ConnectedProductScalarFieldEnum
    having?: ConnectedProductScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ConnectedProductCountAggregateInputType | true
    _avg?: ConnectedProductAvgAggregateInputType
    _sum?: ConnectedProductSumAggregateInputType
    _min?: ConnectedProductMinAggregateInputType
    _max?: ConnectedProductMaxAggregateInputType
  }

  export type ConnectedProductGroupByOutputType = {
    id: string
    productVisualiserId: number
    _count: ConnectedProductCountAggregateOutputType | null
    _avg: ConnectedProductAvgAggregateOutputType | null
    _sum: ConnectedProductSumAggregateOutputType | null
    _min: ConnectedProductMinAggregateOutputType | null
    _max: ConnectedProductMaxAggregateOutputType | null
  }

  type GetConnectedProductGroupByPayload<T extends ConnectedProductGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ConnectedProductGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ConnectedProductGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ConnectedProductGroupByOutputType[P]>
            : GetScalarType<T[P], ConnectedProductGroupByOutputType[P]>
        }
      >
    >


  export type ConnectedProductSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productVisualiserId?: boolean
    productVisualiser?: boolean | ProductVisualiserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["connectedProduct"]>

  export type ConnectedProductSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productVisualiserId?: boolean
    productVisualiser?: boolean | ProductVisualiserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["connectedProduct"]>

  export type ConnectedProductSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productVisualiserId?: boolean
    productVisualiser?: boolean | ProductVisualiserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["connectedProduct"]>

  export type ConnectedProductSelectScalar = {
    id?: boolean
    productVisualiserId?: boolean
  }

  export type ConnectedProductOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "productVisualiserId", ExtArgs["result"]["connectedProduct"]>
  export type ConnectedProductInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    productVisualiser?: boolean | ProductVisualiserDefaultArgs<ExtArgs>
  }
  export type ConnectedProductIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    productVisualiser?: boolean | ProductVisualiserDefaultArgs<ExtArgs>
  }
  export type ConnectedProductIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    productVisualiser?: boolean | ProductVisualiserDefaultArgs<ExtArgs>
  }

  export type $ConnectedProductPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ConnectedProduct"
    objects: {
      productVisualiser: Prisma.$ProductVisualiserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      productVisualiserId: number
    }, ExtArgs["result"]["connectedProduct"]>
    composites: {}
  }

  type ConnectedProductGetPayload<S extends boolean | null | undefined | ConnectedProductDefaultArgs> = $Result.GetResult<Prisma.$ConnectedProductPayload, S>

  type ConnectedProductCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ConnectedProductFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ConnectedProductCountAggregateInputType | true
    }

  export interface ConnectedProductDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ConnectedProduct'], meta: { name: 'ConnectedProduct' } }
    /**
     * Find zero or one ConnectedProduct that matches the filter.
     * @param {ConnectedProductFindUniqueArgs} args - Arguments to find a ConnectedProduct
     * @example
     * // Get one ConnectedProduct
     * const connectedProduct = await prisma.connectedProduct.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ConnectedProductFindUniqueArgs>(args: SelectSubset<T, ConnectedProductFindUniqueArgs<ExtArgs>>): Prisma__ConnectedProductClient<$Result.GetResult<Prisma.$ConnectedProductPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ConnectedProduct that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ConnectedProductFindUniqueOrThrowArgs} args - Arguments to find a ConnectedProduct
     * @example
     * // Get one ConnectedProduct
     * const connectedProduct = await prisma.connectedProduct.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ConnectedProductFindUniqueOrThrowArgs>(args: SelectSubset<T, ConnectedProductFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ConnectedProductClient<$Result.GetResult<Prisma.$ConnectedProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ConnectedProduct that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConnectedProductFindFirstArgs} args - Arguments to find a ConnectedProduct
     * @example
     * // Get one ConnectedProduct
     * const connectedProduct = await prisma.connectedProduct.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ConnectedProductFindFirstArgs>(args?: SelectSubset<T, ConnectedProductFindFirstArgs<ExtArgs>>): Prisma__ConnectedProductClient<$Result.GetResult<Prisma.$ConnectedProductPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ConnectedProduct that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConnectedProductFindFirstOrThrowArgs} args - Arguments to find a ConnectedProduct
     * @example
     * // Get one ConnectedProduct
     * const connectedProduct = await prisma.connectedProduct.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ConnectedProductFindFirstOrThrowArgs>(args?: SelectSubset<T, ConnectedProductFindFirstOrThrowArgs<ExtArgs>>): Prisma__ConnectedProductClient<$Result.GetResult<Prisma.$ConnectedProductPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ConnectedProducts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConnectedProductFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ConnectedProducts
     * const connectedProducts = await prisma.connectedProduct.findMany()
     * 
     * // Get first 10 ConnectedProducts
     * const connectedProducts = await prisma.connectedProduct.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const connectedProductWithIdOnly = await prisma.connectedProduct.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ConnectedProductFindManyArgs>(args?: SelectSubset<T, ConnectedProductFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConnectedProductPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ConnectedProduct.
     * @param {ConnectedProductCreateArgs} args - Arguments to create a ConnectedProduct.
     * @example
     * // Create one ConnectedProduct
     * const ConnectedProduct = await prisma.connectedProduct.create({
     *   data: {
     *     // ... data to create a ConnectedProduct
     *   }
     * })
     * 
     */
    create<T extends ConnectedProductCreateArgs>(args: SelectSubset<T, ConnectedProductCreateArgs<ExtArgs>>): Prisma__ConnectedProductClient<$Result.GetResult<Prisma.$ConnectedProductPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ConnectedProducts.
     * @param {ConnectedProductCreateManyArgs} args - Arguments to create many ConnectedProducts.
     * @example
     * // Create many ConnectedProducts
     * const connectedProduct = await prisma.connectedProduct.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ConnectedProductCreateManyArgs>(args?: SelectSubset<T, ConnectedProductCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ConnectedProducts and returns the data saved in the database.
     * @param {ConnectedProductCreateManyAndReturnArgs} args - Arguments to create many ConnectedProducts.
     * @example
     * // Create many ConnectedProducts
     * const connectedProduct = await prisma.connectedProduct.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ConnectedProducts and only return the `id`
     * const connectedProductWithIdOnly = await prisma.connectedProduct.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ConnectedProductCreateManyAndReturnArgs>(args?: SelectSubset<T, ConnectedProductCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConnectedProductPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ConnectedProduct.
     * @param {ConnectedProductDeleteArgs} args - Arguments to delete one ConnectedProduct.
     * @example
     * // Delete one ConnectedProduct
     * const ConnectedProduct = await prisma.connectedProduct.delete({
     *   where: {
     *     // ... filter to delete one ConnectedProduct
     *   }
     * })
     * 
     */
    delete<T extends ConnectedProductDeleteArgs>(args: SelectSubset<T, ConnectedProductDeleteArgs<ExtArgs>>): Prisma__ConnectedProductClient<$Result.GetResult<Prisma.$ConnectedProductPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ConnectedProduct.
     * @param {ConnectedProductUpdateArgs} args - Arguments to update one ConnectedProduct.
     * @example
     * // Update one ConnectedProduct
     * const connectedProduct = await prisma.connectedProduct.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ConnectedProductUpdateArgs>(args: SelectSubset<T, ConnectedProductUpdateArgs<ExtArgs>>): Prisma__ConnectedProductClient<$Result.GetResult<Prisma.$ConnectedProductPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ConnectedProducts.
     * @param {ConnectedProductDeleteManyArgs} args - Arguments to filter ConnectedProducts to delete.
     * @example
     * // Delete a few ConnectedProducts
     * const { count } = await prisma.connectedProduct.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ConnectedProductDeleteManyArgs>(args?: SelectSubset<T, ConnectedProductDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ConnectedProducts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConnectedProductUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ConnectedProducts
     * const connectedProduct = await prisma.connectedProduct.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ConnectedProductUpdateManyArgs>(args: SelectSubset<T, ConnectedProductUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ConnectedProducts and returns the data updated in the database.
     * @param {ConnectedProductUpdateManyAndReturnArgs} args - Arguments to update many ConnectedProducts.
     * @example
     * // Update many ConnectedProducts
     * const connectedProduct = await prisma.connectedProduct.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ConnectedProducts and only return the `id`
     * const connectedProductWithIdOnly = await prisma.connectedProduct.updateManyAndReturn({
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
    updateManyAndReturn<T extends ConnectedProductUpdateManyAndReturnArgs>(args: SelectSubset<T, ConnectedProductUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConnectedProductPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ConnectedProduct.
     * @param {ConnectedProductUpsertArgs} args - Arguments to update or create a ConnectedProduct.
     * @example
     * // Update or create a ConnectedProduct
     * const connectedProduct = await prisma.connectedProduct.upsert({
     *   create: {
     *     // ... data to create a ConnectedProduct
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ConnectedProduct we want to update
     *   }
     * })
     */
    upsert<T extends ConnectedProductUpsertArgs>(args: SelectSubset<T, ConnectedProductUpsertArgs<ExtArgs>>): Prisma__ConnectedProductClient<$Result.GetResult<Prisma.$ConnectedProductPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ConnectedProducts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConnectedProductCountArgs} args - Arguments to filter ConnectedProducts to count.
     * @example
     * // Count the number of ConnectedProducts
     * const count = await prisma.connectedProduct.count({
     *   where: {
     *     // ... the filter for the ConnectedProducts we want to count
     *   }
     * })
    **/
    count<T extends ConnectedProductCountArgs>(
      args?: Subset<T, ConnectedProductCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ConnectedProductCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ConnectedProduct.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConnectedProductAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ConnectedProductAggregateArgs>(args: Subset<T, ConnectedProductAggregateArgs>): Prisma.PrismaPromise<GetConnectedProductAggregateType<T>>

    /**
     * Group by ConnectedProduct.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConnectedProductGroupByArgs} args - Group by arguments.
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
      T extends ConnectedProductGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ConnectedProductGroupByArgs['orderBy'] }
        : { orderBy?: ConnectedProductGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ConnectedProductGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetConnectedProductGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ConnectedProduct model
   */
  readonly fields: ConnectedProductFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ConnectedProduct.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ConnectedProductClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    productVisualiser<T extends ProductVisualiserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductVisualiserDefaultArgs<ExtArgs>>): Prisma__ProductVisualiserClient<$Result.GetResult<Prisma.$ProductVisualiserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the ConnectedProduct model
   */
  interface ConnectedProductFieldRefs {
    readonly id: FieldRef<"ConnectedProduct", 'String'>
    readonly productVisualiserId: FieldRef<"ConnectedProduct", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * ConnectedProduct findUnique
   */
  export type ConnectedProductFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectedProduct
     */
    select?: ConnectedProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConnectedProduct
     */
    omit?: ConnectedProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConnectedProductInclude<ExtArgs> | null
    /**
     * Filter, which ConnectedProduct to fetch.
     */
    where: ConnectedProductWhereUniqueInput
  }

  /**
   * ConnectedProduct findUniqueOrThrow
   */
  export type ConnectedProductFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectedProduct
     */
    select?: ConnectedProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConnectedProduct
     */
    omit?: ConnectedProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConnectedProductInclude<ExtArgs> | null
    /**
     * Filter, which ConnectedProduct to fetch.
     */
    where: ConnectedProductWhereUniqueInput
  }

  /**
   * ConnectedProduct findFirst
   */
  export type ConnectedProductFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectedProduct
     */
    select?: ConnectedProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConnectedProduct
     */
    omit?: ConnectedProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConnectedProductInclude<ExtArgs> | null
    /**
     * Filter, which ConnectedProduct to fetch.
     */
    where?: ConnectedProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ConnectedProducts to fetch.
     */
    orderBy?: ConnectedProductOrderByWithRelationInput | ConnectedProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ConnectedProducts.
     */
    cursor?: ConnectedProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ConnectedProducts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ConnectedProducts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ConnectedProducts.
     */
    distinct?: ConnectedProductScalarFieldEnum | ConnectedProductScalarFieldEnum[]
  }

  /**
   * ConnectedProduct findFirstOrThrow
   */
  export type ConnectedProductFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectedProduct
     */
    select?: ConnectedProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConnectedProduct
     */
    omit?: ConnectedProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConnectedProductInclude<ExtArgs> | null
    /**
     * Filter, which ConnectedProduct to fetch.
     */
    where?: ConnectedProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ConnectedProducts to fetch.
     */
    orderBy?: ConnectedProductOrderByWithRelationInput | ConnectedProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ConnectedProducts.
     */
    cursor?: ConnectedProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ConnectedProducts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ConnectedProducts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ConnectedProducts.
     */
    distinct?: ConnectedProductScalarFieldEnum | ConnectedProductScalarFieldEnum[]
  }

  /**
   * ConnectedProduct findMany
   */
  export type ConnectedProductFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectedProduct
     */
    select?: ConnectedProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConnectedProduct
     */
    omit?: ConnectedProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConnectedProductInclude<ExtArgs> | null
    /**
     * Filter, which ConnectedProducts to fetch.
     */
    where?: ConnectedProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ConnectedProducts to fetch.
     */
    orderBy?: ConnectedProductOrderByWithRelationInput | ConnectedProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ConnectedProducts.
     */
    cursor?: ConnectedProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ConnectedProducts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ConnectedProducts.
     */
    skip?: number
    distinct?: ConnectedProductScalarFieldEnum | ConnectedProductScalarFieldEnum[]
  }

  /**
   * ConnectedProduct create
   */
  export type ConnectedProductCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectedProduct
     */
    select?: ConnectedProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConnectedProduct
     */
    omit?: ConnectedProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConnectedProductInclude<ExtArgs> | null
    /**
     * The data needed to create a ConnectedProduct.
     */
    data: XOR<ConnectedProductCreateInput, ConnectedProductUncheckedCreateInput>
  }

  /**
   * ConnectedProduct createMany
   */
  export type ConnectedProductCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ConnectedProducts.
     */
    data: ConnectedProductCreateManyInput | ConnectedProductCreateManyInput[]
  }

  /**
   * ConnectedProduct createManyAndReturn
   */
  export type ConnectedProductCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectedProduct
     */
    select?: ConnectedProductSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ConnectedProduct
     */
    omit?: ConnectedProductOmit<ExtArgs> | null
    /**
     * The data used to create many ConnectedProducts.
     */
    data: ConnectedProductCreateManyInput | ConnectedProductCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConnectedProductIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ConnectedProduct update
   */
  export type ConnectedProductUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectedProduct
     */
    select?: ConnectedProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConnectedProduct
     */
    omit?: ConnectedProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConnectedProductInclude<ExtArgs> | null
    /**
     * The data needed to update a ConnectedProduct.
     */
    data: XOR<ConnectedProductUpdateInput, ConnectedProductUncheckedUpdateInput>
    /**
     * Choose, which ConnectedProduct to update.
     */
    where: ConnectedProductWhereUniqueInput
  }

  /**
   * ConnectedProduct updateMany
   */
  export type ConnectedProductUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ConnectedProducts.
     */
    data: XOR<ConnectedProductUpdateManyMutationInput, ConnectedProductUncheckedUpdateManyInput>
    /**
     * Filter which ConnectedProducts to update
     */
    where?: ConnectedProductWhereInput
    /**
     * Limit how many ConnectedProducts to update.
     */
    limit?: number
  }

  /**
   * ConnectedProduct updateManyAndReturn
   */
  export type ConnectedProductUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectedProduct
     */
    select?: ConnectedProductSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ConnectedProduct
     */
    omit?: ConnectedProductOmit<ExtArgs> | null
    /**
     * The data used to update ConnectedProducts.
     */
    data: XOR<ConnectedProductUpdateManyMutationInput, ConnectedProductUncheckedUpdateManyInput>
    /**
     * Filter which ConnectedProducts to update
     */
    where?: ConnectedProductWhereInput
    /**
     * Limit how many ConnectedProducts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConnectedProductIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ConnectedProduct upsert
   */
  export type ConnectedProductUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectedProduct
     */
    select?: ConnectedProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConnectedProduct
     */
    omit?: ConnectedProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConnectedProductInclude<ExtArgs> | null
    /**
     * The filter to search for the ConnectedProduct to update in case it exists.
     */
    where: ConnectedProductWhereUniqueInput
    /**
     * In case the ConnectedProduct found by the `where` argument doesn't exist, create a new ConnectedProduct with this data.
     */
    create: XOR<ConnectedProductCreateInput, ConnectedProductUncheckedCreateInput>
    /**
     * In case the ConnectedProduct was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ConnectedProductUpdateInput, ConnectedProductUncheckedUpdateInput>
  }

  /**
   * ConnectedProduct delete
   */
  export type ConnectedProductDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectedProduct
     */
    select?: ConnectedProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConnectedProduct
     */
    omit?: ConnectedProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConnectedProductInclude<ExtArgs> | null
    /**
     * Filter which ConnectedProduct to delete.
     */
    where: ConnectedProductWhereUniqueInput
  }

  /**
   * ConnectedProduct deleteMany
   */
  export type ConnectedProductDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ConnectedProducts to delete
     */
    where?: ConnectedProductWhereInput
    /**
     * Limit how many ConnectedProducts to delete.
     */
    limit?: number
  }

  /**
   * ConnectedProduct without action
   */
  export type ConnectedProductDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectedProduct
     */
    select?: ConnectedProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConnectedProduct
     */
    omit?: ConnectedProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConnectedProductInclude<ExtArgs> | null
  }


  /**
   * Model CollectionVisualiser
   */

  export type AggregateCollectionVisualiser = {
    _count: CollectionVisualiserCountAggregateOutputType | null
    _avg: CollectionVisualiserAvgAggregateOutputType | null
    _sum: CollectionVisualiserSumAggregateOutputType | null
    _min: CollectionVisualiserMinAggregateOutputType | null
    _max: CollectionVisualiserMaxAggregateOutputType | null
  }

  export type CollectionVisualiserAvgAggregateOutputType = {
    id: number | null
  }

  export type CollectionVisualiserSumAggregateOutputType = {
    id: number | null
  }

  export type CollectionVisualiserMinAggregateOutputType = {
    id: number | null
    name: string | null
    status: string | null
  }

  export type CollectionVisualiserMaxAggregateOutputType = {
    id: number | null
    name: string | null
    status: string | null
  }

  export type CollectionVisualiserCountAggregateOutputType = {
    id: number
    name: number
    status: number
    _all: number
  }


  export type CollectionVisualiserAvgAggregateInputType = {
    id?: true
  }

  export type CollectionVisualiserSumAggregateInputType = {
    id?: true
  }

  export type CollectionVisualiserMinAggregateInputType = {
    id?: true
    name?: true
    status?: true
  }

  export type CollectionVisualiserMaxAggregateInputType = {
    id?: true
    name?: true
    status?: true
  }

  export type CollectionVisualiserCountAggregateInputType = {
    id?: true
    name?: true
    status?: true
    _all?: true
  }

  export type CollectionVisualiserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CollectionVisualiser to aggregate.
     */
    where?: CollectionVisualiserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CollectionVisualisers to fetch.
     */
    orderBy?: CollectionVisualiserOrderByWithRelationInput | CollectionVisualiserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CollectionVisualiserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CollectionVisualisers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CollectionVisualisers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CollectionVisualisers
    **/
    _count?: true | CollectionVisualiserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CollectionVisualiserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CollectionVisualiserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CollectionVisualiserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CollectionVisualiserMaxAggregateInputType
  }

  export type GetCollectionVisualiserAggregateType<T extends CollectionVisualiserAggregateArgs> = {
        [P in keyof T & keyof AggregateCollectionVisualiser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCollectionVisualiser[P]>
      : GetScalarType<T[P], AggregateCollectionVisualiser[P]>
  }




  export type CollectionVisualiserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CollectionVisualiserWhereInput
    orderBy?: CollectionVisualiserOrderByWithAggregationInput | CollectionVisualiserOrderByWithAggregationInput[]
    by: CollectionVisualiserScalarFieldEnum[] | CollectionVisualiserScalarFieldEnum
    having?: CollectionVisualiserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CollectionVisualiserCountAggregateInputType | true
    _avg?: CollectionVisualiserAvgAggregateInputType
    _sum?: CollectionVisualiserSumAggregateInputType
    _min?: CollectionVisualiserMinAggregateInputType
    _max?: CollectionVisualiserMaxAggregateInputType
  }

  export type CollectionVisualiserGroupByOutputType = {
    id: number
    name: string
    status: string
    _count: CollectionVisualiserCountAggregateOutputType | null
    _avg: CollectionVisualiserAvgAggregateOutputType | null
    _sum: CollectionVisualiserSumAggregateOutputType | null
    _min: CollectionVisualiserMinAggregateOutputType | null
    _max: CollectionVisualiserMaxAggregateOutputType | null
  }

  type GetCollectionVisualiserGroupByPayload<T extends CollectionVisualiserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CollectionVisualiserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CollectionVisualiserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CollectionVisualiserGroupByOutputType[P]>
            : GetScalarType<T[P], CollectionVisualiserGroupByOutputType[P]>
        }
      >
    >


  export type CollectionVisualiserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    status?: boolean
    productVisualisers?: boolean | CollectionVisualiser$productVisualisersArgs<ExtArgs>
    _count?: boolean | CollectionVisualiserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["collectionVisualiser"]>

  export type CollectionVisualiserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    status?: boolean
  }, ExtArgs["result"]["collectionVisualiser"]>

  export type CollectionVisualiserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    status?: boolean
  }, ExtArgs["result"]["collectionVisualiser"]>

  export type CollectionVisualiserSelectScalar = {
    id?: boolean
    name?: boolean
    status?: boolean
  }

  export type CollectionVisualiserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "status", ExtArgs["result"]["collectionVisualiser"]>
  export type CollectionVisualiserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    productVisualisers?: boolean | CollectionVisualiser$productVisualisersArgs<ExtArgs>
    _count?: boolean | CollectionVisualiserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CollectionVisualiserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type CollectionVisualiserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $CollectionVisualiserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CollectionVisualiser"
    objects: {
      productVisualisers: Prisma.$CollectionVisualisersOnProductVisualisersPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      status: string
    }, ExtArgs["result"]["collectionVisualiser"]>
    composites: {}
  }

  type CollectionVisualiserGetPayload<S extends boolean | null | undefined | CollectionVisualiserDefaultArgs> = $Result.GetResult<Prisma.$CollectionVisualiserPayload, S>

  type CollectionVisualiserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CollectionVisualiserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CollectionVisualiserCountAggregateInputType | true
    }

  export interface CollectionVisualiserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CollectionVisualiser'], meta: { name: 'CollectionVisualiser' } }
    /**
     * Find zero or one CollectionVisualiser that matches the filter.
     * @param {CollectionVisualiserFindUniqueArgs} args - Arguments to find a CollectionVisualiser
     * @example
     * // Get one CollectionVisualiser
     * const collectionVisualiser = await prisma.collectionVisualiser.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CollectionVisualiserFindUniqueArgs>(args: SelectSubset<T, CollectionVisualiserFindUniqueArgs<ExtArgs>>): Prisma__CollectionVisualiserClient<$Result.GetResult<Prisma.$CollectionVisualiserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CollectionVisualiser that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CollectionVisualiserFindUniqueOrThrowArgs} args - Arguments to find a CollectionVisualiser
     * @example
     * // Get one CollectionVisualiser
     * const collectionVisualiser = await prisma.collectionVisualiser.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CollectionVisualiserFindUniqueOrThrowArgs>(args: SelectSubset<T, CollectionVisualiserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CollectionVisualiserClient<$Result.GetResult<Prisma.$CollectionVisualiserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CollectionVisualiser that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollectionVisualiserFindFirstArgs} args - Arguments to find a CollectionVisualiser
     * @example
     * // Get one CollectionVisualiser
     * const collectionVisualiser = await prisma.collectionVisualiser.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CollectionVisualiserFindFirstArgs>(args?: SelectSubset<T, CollectionVisualiserFindFirstArgs<ExtArgs>>): Prisma__CollectionVisualiserClient<$Result.GetResult<Prisma.$CollectionVisualiserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CollectionVisualiser that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollectionVisualiserFindFirstOrThrowArgs} args - Arguments to find a CollectionVisualiser
     * @example
     * // Get one CollectionVisualiser
     * const collectionVisualiser = await prisma.collectionVisualiser.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CollectionVisualiserFindFirstOrThrowArgs>(args?: SelectSubset<T, CollectionVisualiserFindFirstOrThrowArgs<ExtArgs>>): Prisma__CollectionVisualiserClient<$Result.GetResult<Prisma.$CollectionVisualiserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CollectionVisualisers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollectionVisualiserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CollectionVisualisers
     * const collectionVisualisers = await prisma.collectionVisualiser.findMany()
     * 
     * // Get first 10 CollectionVisualisers
     * const collectionVisualisers = await prisma.collectionVisualiser.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const collectionVisualiserWithIdOnly = await prisma.collectionVisualiser.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CollectionVisualiserFindManyArgs>(args?: SelectSubset<T, CollectionVisualiserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CollectionVisualiserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CollectionVisualiser.
     * @param {CollectionVisualiserCreateArgs} args - Arguments to create a CollectionVisualiser.
     * @example
     * // Create one CollectionVisualiser
     * const CollectionVisualiser = await prisma.collectionVisualiser.create({
     *   data: {
     *     // ... data to create a CollectionVisualiser
     *   }
     * })
     * 
     */
    create<T extends CollectionVisualiserCreateArgs>(args: SelectSubset<T, CollectionVisualiserCreateArgs<ExtArgs>>): Prisma__CollectionVisualiserClient<$Result.GetResult<Prisma.$CollectionVisualiserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CollectionVisualisers.
     * @param {CollectionVisualiserCreateManyArgs} args - Arguments to create many CollectionVisualisers.
     * @example
     * // Create many CollectionVisualisers
     * const collectionVisualiser = await prisma.collectionVisualiser.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CollectionVisualiserCreateManyArgs>(args?: SelectSubset<T, CollectionVisualiserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CollectionVisualisers and returns the data saved in the database.
     * @param {CollectionVisualiserCreateManyAndReturnArgs} args - Arguments to create many CollectionVisualisers.
     * @example
     * // Create many CollectionVisualisers
     * const collectionVisualiser = await prisma.collectionVisualiser.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CollectionVisualisers and only return the `id`
     * const collectionVisualiserWithIdOnly = await prisma.collectionVisualiser.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CollectionVisualiserCreateManyAndReturnArgs>(args?: SelectSubset<T, CollectionVisualiserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CollectionVisualiserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CollectionVisualiser.
     * @param {CollectionVisualiserDeleteArgs} args - Arguments to delete one CollectionVisualiser.
     * @example
     * // Delete one CollectionVisualiser
     * const CollectionVisualiser = await prisma.collectionVisualiser.delete({
     *   where: {
     *     // ... filter to delete one CollectionVisualiser
     *   }
     * })
     * 
     */
    delete<T extends CollectionVisualiserDeleteArgs>(args: SelectSubset<T, CollectionVisualiserDeleteArgs<ExtArgs>>): Prisma__CollectionVisualiserClient<$Result.GetResult<Prisma.$CollectionVisualiserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CollectionVisualiser.
     * @param {CollectionVisualiserUpdateArgs} args - Arguments to update one CollectionVisualiser.
     * @example
     * // Update one CollectionVisualiser
     * const collectionVisualiser = await prisma.collectionVisualiser.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CollectionVisualiserUpdateArgs>(args: SelectSubset<T, CollectionVisualiserUpdateArgs<ExtArgs>>): Prisma__CollectionVisualiserClient<$Result.GetResult<Prisma.$CollectionVisualiserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CollectionVisualisers.
     * @param {CollectionVisualiserDeleteManyArgs} args - Arguments to filter CollectionVisualisers to delete.
     * @example
     * // Delete a few CollectionVisualisers
     * const { count } = await prisma.collectionVisualiser.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CollectionVisualiserDeleteManyArgs>(args?: SelectSubset<T, CollectionVisualiserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CollectionVisualisers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollectionVisualiserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CollectionVisualisers
     * const collectionVisualiser = await prisma.collectionVisualiser.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CollectionVisualiserUpdateManyArgs>(args: SelectSubset<T, CollectionVisualiserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CollectionVisualisers and returns the data updated in the database.
     * @param {CollectionVisualiserUpdateManyAndReturnArgs} args - Arguments to update many CollectionVisualisers.
     * @example
     * // Update many CollectionVisualisers
     * const collectionVisualiser = await prisma.collectionVisualiser.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CollectionVisualisers and only return the `id`
     * const collectionVisualiserWithIdOnly = await prisma.collectionVisualiser.updateManyAndReturn({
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
    updateManyAndReturn<T extends CollectionVisualiserUpdateManyAndReturnArgs>(args: SelectSubset<T, CollectionVisualiserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CollectionVisualiserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CollectionVisualiser.
     * @param {CollectionVisualiserUpsertArgs} args - Arguments to update or create a CollectionVisualiser.
     * @example
     * // Update or create a CollectionVisualiser
     * const collectionVisualiser = await prisma.collectionVisualiser.upsert({
     *   create: {
     *     // ... data to create a CollectionVisualiser
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CollectionVisualiser we want to update
     *   }
     * })
     */
    upsert<T extends CollectionVisualiserUpsertArgs>(args: SelectSubset<T, CollectionVisualiserUpsertArgs<ExtArgs>>): Prisma__CollectionVisualiserClient<$Result.GetResult<Prisma.$CollectionVisualiserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CollectionVisualisers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollectionVisualiserCountArgs} args - Arguments to filter CollectionVisualisers to count.
     * @example
     * // Count the number of CollectionVisualisers
     * const count = await prisma.collectionVisualiser.count({
     *   where: {
     *     // ... the filter for the CollectionVisualisers we want to count
     *   }
     * })
    **/
    count<T extends CollectionVisualiserCountArgs>(
      args?: Subset<T, CollectionVisualiserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CollectionVisualiserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CollectionVisualiser.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollectionVisualiserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CollectionVisualiserAggregateArgs>(args: Subset<T, CollectionVisualiserAggregateArgs>): Prisma.PrismaPromise<GetCollectionVisualiserAggregateType<T>>

    /**
     * Group by CollectionVisualiser.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollectionVisualiserGroupByArgs} args - Group by arguments.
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
      T extends CollectionVisualiserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CollectionVisualiserGroupByArgs['orderBy'] }
        : { orderBy?: CollectionVisualiserGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, CollectionVisualiserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCollectionVisualiserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CollectionVisualiser model
   */
  readonly fields: CollectionVisualiserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CollectionVisualiser.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CollectionVisualiserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    productVisualisers<T extends CollectionVisualiser$productVisualisersArgs<ExtArgs> = {}>(args?: Subset<T, CollectionVisualiser$productVisualisersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CollectionVisualisersOnProductVisualisersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the CollectionVisualiser model
   */
  interface CollectionVisualiserFieldRefs {
    readonly id: FieldRef<"CollectionVisualiser", 'Int'>
    readonly name: FieldRef<"CollectionVisualiser", 'String'>
    readonly status: FieldRef<"CollectionVisualiser", 'String'>
  }
    

  // Custom InputTypes
  /**
   * CollectionVisualiser findUnique
   */
  export type CollectionVisualiserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionVisualiser
     */
    select?: CollectionVisualiserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollectionVisualiser
     */
    omit?: CollectionVisualiserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionVisualiserInclude<ExtArgs> | null
    /**
     * Filter, which CollectionVisualiser to fetch.
     */
    where: CollectionVisualiserWhereUniqueInput
  }

  /**
   * CollectionVisualiser findUniqueOrThrow
   */
  export type CollectionVisualiserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionVisualiser
     */
    select?: CollectionVisualiserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollectionVisualiser
     */
    omit?: CollectionVisualiserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionVisualiserInclude<ExtArgs> | null
    /**
     * Filter, which CollectionVisualiser to fetch.
     */
    where: CollectionVisualiserWhereUniqueInput
  }

  /**
   * CollectionVisualiser findFirst
   */
  export type CollectionVisualiserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionVisualiser
     */
    select?: CollectionVisualiserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollectionVisualiser
     */
    omit?: CollectionVisualiserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionVisualiserInclude<ExtArgs> | null
    /**
     * Filter, which CollectionVisualiser to fetch.
     */
    where?: CollectionVisualiserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CollectionVisualisers to fetch.
     */
    orderBy?: CollectionVisualiserOrderByWithRelationInput | CollectionVisualiserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CollectionVisualisers.
     */
    cursor?: CollectionVisualiserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CollectionVisualisers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CollectionVisualisers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CollectionVisualisers.
     */
    distinct?: CollectionVisualiserScalarFieldEnum | CollectionVisualiserScalarFieldEnum[]
  }

  /**
   * CollectionVisualiser findFirstOrThrow
   */
  export type CollectionVisualiserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionVisualiser
     */
    select?: CollectionVisualiserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollectionVisualiser
     */
    omit?: CollectionVisualiserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionVisualiserInclude<ExtArgs> | null
    /**
     * Filter, which CollectionVisualiser to fetch.
     */
    where?: CollectionVisualiserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CollectionVisualisers to fetch.
     */
    orderBy?: CollectionVisualiserOrderByWithRelationInput | CollectionVisualiserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CollectionVisualisers.
     */
    cursor?: CollectionVisualiserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CollectionVisualisers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CollectionVisualisers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CollectionVisualisers.
     */
    distinct?: CollectionVisualiserScalarFieldEnum | CollectionVisualiserScalarFieldEnum[]
  }

  /**
   * CollectionVisualiser findMany
   */
  export type CollectionVisualiserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionVisualiser
     */
    select?: CollectionVisualiserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollectionVisualiser
     */
    omit?: CollectionVisualiserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionVisualiserInclude<ExtArgs> | null
    /**
     * Filter, which CollectionVisualisers to fetch.
     */
    where?: CollectionVisualiserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CollectionVisualisers to fetch.
     */
    orderBy?: CollectionVisualiserOrderByWithRelationInput | CollectionVisualiserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CollectionVisualisers.
     */
    cursor?: CollectionVisualiserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CollectionVisualisers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CollectionVisualisers.
     */
    skip?: number
    distinct?: CollectionVisualiserScalarFieldEnum | CollectionVisualiserScalarFieldEnum[]
  }

  /**
   * CollectionVisualiser create
   */
  export type CollectionVisualiserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionVisualiser
     */
    select?: CollectionVisualiserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollectionVisualiser
     */
    omit?: CollectionVisualiserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionVisualiserInclude<ExtArgs> | null
    /**
     * The data needed to create a CollectionVisualiser.
     */
    data: XOR<CollectionVisualiserCreateInput, CollectionVisualiserUncheckedCreateInput>
  }

  /**
   * CollectionVisualiser createMany
   */
  export type CollectionVisualiserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CollectionVisualisers.
     */
    data: CollectionVisualiserCreateManyInput | CollectionVisualiserCreateManyInput[]
  }

  /**
   * CollectionVisualiser createManyAndReturn
   */
  export type CollectionVisualiserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionVisualiser
     */
    select?: CollectionVisualiserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CollectionVisualiser
     */
    omit?: CollectionVisualiserOmit<ExtArgs> | null
    /**
     * The data used to create many CollectionVisualisers.
     */
    data: CollectionVisualiserCreateManyInput | CollectionVisualiserCreateManyInput[]
  }

  /**
   * CollectionVisualiser update
   */
  export type CollectionVisualiserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionVisualiser
     */
    select?: CollectionVisualiserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollectionVisualiser
     */
    omit?: CollectionVisualiserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionVisualiserInclude<ExtArgs> | null
    /**
     * The data needed to update a CollectionVisualiser.
     */
    data: XOR<CollectionVisualiserUpdateInput, CollectionVisualiserUncheckedUpdateInput>
    /**
     * Choose, which CollectionVisualiser to update.
     */
    where: CollectionVisualiserWhereUniqueInput
  }

  /**
   * CollectionVisualiser updateMany
   */
  export type CollectionVisualiserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CollectionVisualisers.
     */
    data: XOR<CollectionVisualiserUpdateManyMutationInput, CollectionVisualiserUncheckedUpdateManyInput>
    /**
     * Filter which CollectionVisualisers to update
     */
    where?: CollectionVisualiserWhereInput
    /**
     * Limit how many CollectionVisualisers to update.
     */
    limit?: number
  }

  /**
   * CollectionVisualiser updateManyAndReturn
   */
  export type CollectionVisualiserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionVisualiser
     */
    select?: CollectionVisualiserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CollectionVisualiser
     */
    omit?: CollectionVisualiserOmit<ExtArgs> | null
    /**
     * The data used to update CollectionVisualisers.
     */
    data: XOR<CollectionVisualiserUpdateManyMutationInput, CollectionVisualiserUncheckedUpdateManyInput>
    /**
     * Filter which CollectionVisualisers to update
     */
    where?: CollectionVisualiserWhereInput
    /**
     * Limit how many CollectionVisualisers to update.
     */
    limit?: number
  }

  /**
   * CollectionVisualiser upsert
   */
  export type CollectionVisualiserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionVisualiser
     */
    select?: CollectionVisualiserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollectionVisualiser
     */
    omit?: CollectionVisualiserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionVisualiserInclude<ExtArgs> | null
    /**
     * The filter to search for the CollectionVisualiser to update in case it exists.
     */
    where: CollectionVisualiserWhereUniqueInput
    /**
     * In case the CollectionVisualiser found by the `where` argument doesn't exist, create a new CollectionVisualiser with this data.
     */
    create: XOR<CollectionVisualiserCreateInput, CollectionVisualiserUncheckedCreateInput>
    /**
     * In case the CollectionVisualiser was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CollectionVisualiserUpdateInput, CollectionVisualiserUncheckedUpdateInput>
  }

  /**
   * CollectionVisualiser delete
   */
  export type CollectionVisualiserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionVisualiser
     */
    select?: CollectionVisualiserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollectionVisualiser
     */
    omit?: CollectionVisualiserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionVisualiserInclude<ExtArgs> | null
    /**
     * Filter which CollectionVisualiser to delete.
     */
    where: CollectionVisualiserWhereUniqueInput
  }

  /**
   * CollectionVisualiser deleteMany
   */
  export type CollectionVisualiserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CollectionVisualisers to delete
     */
    where?: CollectionVisualiserWhereInput
    /**
     * Limit how many CollectionVisualisers to delete.
     */
    limit?: number
  }

  /**
   * CollectionVisualiser.productVisualisers
   */
  export type CollectionVisualiser$productVisualisersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionVisualisersOnProductVisualisers
     */
    select?: CollectionVisualisersOnProductVisualisersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollectionVisualisersOnProductVisualisers
     */
    omit?: CollectionVisualisersOnProductVisualisersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionVisualisersOnProductVisualisersInclude<ExtArgs> | null
    where?: CollectionVisualisersOnProductVisualisersWhereInput
    orderBy?: CollectionVisualisersOnProductVisualisersOrderByWithRelationInput | CollectionVisualisersOnProductVisualisersOrderByWithRelationInput[]
    cursor?: CollectionVisualisersOnProductVisualisersWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CollectionVisualisersOnProductVisualisersScalarFieldEnum | CollectionVisualisersOnProductVisualisersScalarFieldEnum[]
  }

  /**
   * CollectionVisualiser without action
   */
  export type CollectionVisualiserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionVisualiser
     */
    select?: CollectionVisualiserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollectionVisualiser
     */
    omit?: CollectionVisualiserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionVisualiserInclude<ExtArgs> | null
  }


  /**
   * Model CollectionVisualisersOnProductVisualisers
   */

  export type AggregateCollectionVisualisersOnProductVisualisers = {
    _count: CollectionVisualisersOnProductVisualisersCountAggregateOutputType | null
    _avg: CollectionVisualisersOnProductVisualisersAvgAggregateOutputType | null
    _sum: CollectionVisualisersOnProductVisualisersSumAggregateOutputType | null
    _min: CollectionVisualisersOnProductVisualisersMinAggregateOutputType | null
    _max: CollectionVisualisersOnProductVisualisersMaxAggregateOutputType | null
  }

  export type CollectionVisualisersOnProductVisualisersAvgAggregateOutputType = {
    productVisualiserId: number | null
    collectionVisualiserId: number | null
  }

  export type CollectionVisualisersOnProductVisualisersSumAggregateOutputType = {
    productVisualiserId: number | null
    collectionVisualiserId: number | null
  }

  export type CollectionVisualisersOnProductVisualisersMinAggregateOutputType = {
    productVisualiserId: number | null
    collectionVisualiserId: number | null
  }

  export type CollectionVisualisersOnProductVisualisersMaxAggregateOutputType = {
    productVisualiserId: number | null
    collectionVisualiserId: number | null
  }

  export type CollectionVisualisersOnProductVisualisersCountAggregateOutputType = {
    productVisualiserId: number
    collectionVisualiserId: number
    _all: number
  }


  export type CollectionVisualisersOnProductVisualisersAvgAggregateInputType = {
    productVisualiserId?: true
    collectionVisualiserId?: true
  }

  export type CollectionVisualisersOnProductVisualisersSumAggregateInputType = {
    productVisualiserId?: true
    collectionVisualiserId?: true
  }

  export type CollectionVisualisersOnProductVisualisersMinAggregateInputType = {
    productVisualiserId?: true
    collectionVisualiserId?: true
  }

  export type CollectionVisualisersOnProductVisualisersMaxAggregateInputType = {
    productVisualiserId?: true
    collectionVisualiserId?: true
  }

  export type CollectionVisualisersOnProductVisualisersCountAggregateInputType = {
    productVisualiserId?: true
    collectionVisualiserId?: true
    _all?: true
  }

  export type CollectionVisualisersOnProductVisualisersAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CollectionVisualisersOnProductVisualisers to aggregate.
     */
    where?: CollectionVisualisersOnProductVisualisersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CollectionVisualisersOnProductVisualisers to fetch.
     */
    orderBy?: CollectionVisualisersOnProductVisualisersOrderByWithRelationInput | CollectionVisualisersOnProductVisualisersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CollectionVisualisersOnProductVisualisersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CollectionVisualisersOnProductVisualisers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CollectionVisualisersOnProductVisualisers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CollectionVisualisersOnProductVisualisers
    **/
    _count?: true | CollectionVisualisersOnProductVisualisersCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CollectionVisualisersOnProductVisualisersAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CollectionVisualisersOnProductVisualisersSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CollectionVisualisersOnProductVisualisersMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CollectionVisualisersOnProductVisualisersMaxAggregateInputType
  }

  export type GetCollectionVisualisersOnProductVisualisersAggregateType<T extends CollectionVisualisersOnProductVisualisersAggregateArgs> = {
        [P in keyof T & keyof AggregateCollectionVisualisersOnProductVisualisers]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCollectionVisualisersOnProductVisualisers[P]>
      : GetScalarType<T[P], AggregateCollectionVisualisersOnProductVisualisers[P]>
  }




  export type CollectionVisualisersOnProductVisualisersGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CollectionVisualisersOnProductVisualisersWhereInput
    orderBy?: CollectionVisualisersOnProductVisualisersOrderByWithAggregationInput | CollectionVisualisersOnProductVisualisersOrderByWithAggregationInput[]
    by: CollectionVisualisersOnProductVisualisersScalarFieldEnum[] | CollectionVisualisersOnProductVisualisersScalarFieldEnum
    having?: CollectionVisualisersOnProductVisualisersScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CollectionVisualisersOnProductVisualisersCountAggregateInputType | true
    _avg?: CollectionVisualisersOnProductVisualisersAvgAggregateInputType
    _sum?: CollectionVisualisersOnProductVisualisersSumAggregateInputType
    _min?: CollectionVisualisersOnProductVisualisersMinAggregateInputType
    _max?: CollectionVisualisersOnProductVisualisersMaxAggregateInputType
  }

  export type CollectionVisualisersOnProductVisualisersGroupByOutputType = {
    productVisualiserId: number
    collectionVisualiserId: number
    _count: CollectionVisualisersOnProductVisualisersCountAggregateOutputType | null
    _avg: CollectionVisualisersOnProductVisualisersAvgAggregateOutputType | null
    _sum: CollectionVisualisersOnProductVisualisersSumAggregateOutputType | null
    _min: CollectionVisualisersOnProductVisualisersMinAggregateOutputType | null
    _max: CollectionVisualisersOnProductVisualisersMaxAggregateOutputType | null
  }

  type GetCollectionVisualisersOnProductVisualisersGroupByPayload<T extends CollectionVisualisersOnProductVisualisersGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CollectionVisualisersOnProductVisualisersGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CollectionVisualisersOnProductVisualisersGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CollectionVisualisersOnProductVisualisersGroupByOutputType[P]>
            : GetScalarType<T[P], CollectionVisualisersOnProductVisualisersGroupByOutputType[P]>
        }
      >
    >


  export type CollectionVisualisersOnProductVisualisersSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    productVisualiserId?: boolean
    collectionVisualiserId?: boolean
    productVisualiser?: boolean | ProductVisualiserDefaultArgs<ExtArgs>
    collectionVisualiser?: boolean | CollectionVisualiserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["collectionVisualisersOnProductVisualisers"]>

  export type CollectionVisualisersOnProductVisualisersSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    productVisualiserId?: boolean
    collectionVisualiserId?: boolean
    productVisualiser?: boolean | ProductVisualiserDefaultArgs<ExtArgs>
    collectionVisualiser?: boolean | CollectionVisualiserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["collectionVisualisersOnProductVisualisers"]>

  export type CollectionVisualisersOnProductVisualisersSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    productVisualiserId?: boolean
    collectionVisualiserId?: boolean
    productVisualiser?: boolean | ProductVisualiserDefaultArgs<ExtArgs>
    collectionVisualiser?: boolean | CollectionVisualiserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["collectionVisualisersOnProductVisualisers"]>

  export type CollectionVisualisersOnProductVisualisersSelectScalar = {
    productVisualiserId?: boolean
    collectionVisualiserId?: boolean
  }

  export type CollectionVisualisersOnProductVisualisersOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"productVisualiserId" | "collectionVisualiserId", ExtArgs["result"]["collectionVisualisersOnProductVisualisers"]>
  export type CollectionVisualisersOnProductVisualisersInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    productVisualiser?: boolean | ProductVisualiserDefaultArgs<ExtArgs>
    collectionVisualiser?: boolean | CollectionVisualiserDefaultArgs<ExtArgs>
  }
  export type CollectionVisualisersOnProductVisualisersIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    productVisualiser?: boolean | ProductVisualiserDefaultArgs<ExtArgs>
    collectionVisualiser?: boolean | CollectionVisualiserDefaultArgs<ExtArgs>
  }
  export type CollectionVisualisersOnProductVisualisersIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    productVisualiser?: boolean | ProductVisualiserDefaultArgs<ExtArgs>
    collectionVisualiser?: boolean | CollectionVisualiserDefaultArgs<ExtArgs>
  }

  export type $CollectionVisualisersOnProductVisualisersPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CollectionVisualisersOnProductVisualisers"
    objects: {
      productVisualiser: Prisma.$ProductVisualiserPayload<ExtArgs>
      collectionVisualiser: Prisma.$CollectionVisualiserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      productVisualiserId: number
      collectionVisualiserId: number
    }, ExtArgs["result"]["collectionVisualisersOnProductVisualisers"]>
    composites: {}
  }

  type CollectionVisualisersOnProductVisualisersGetPayload<S extends boolean | null | undefined | CollectionVisualisersOnProductVisualisersDefaultArgs> = $Result.GetResult<Prisma.$CollectionVisualisersOnProductVisualisersPayload, S>

  type CollectionVisualisersOnProductVisualisersCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CollectionVisualisersOnProductVisualisersFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CollectionVisualisersOnProductVisualisersCountAggregateInputType | true
    }

  export interface CollectionVisualisersOnProductVisualisersDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CollectionVisualisersOnProductVisualisers'], meta: { name: 'CollectionVisualisersOnProductVisualisers' } }
    /**
     * Find zero or one CollectionVisualisersOnProductVisualisers that matches the filter.
     * @param {CollectionVisualisersOnProductVisualisersFindUniqueArgs} args - Arguments to find a CollectionVisualisersOnProductVisualisers
     * @example
     * // Get one CollectionVisualisersOnProductVisualisers
     * const collectionVisualisersOnProductVisualisers = await prisma.collectionVisualisersOnProductVisualisers.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CollectionVisualisersOnProductVisualisersFindUniqueArgs>(args: SelectSubset<T, CollectionVisualisersOnProductVisualisersFindUniqueArgs<ExtArgs>>): Prisma__CollectionVisualisersOnProductVisualisersClient<$Result.GetResult<Prisma.$CollectionVisualisersOnProductVisualisersPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CollectionVisualisersOnProductVisualisers that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CollectionVisualisersOnProductVisualisersFindUniqueOrThrowArgs} args - Arguments to find a CollectionVisualisersOnProductVisualisers
     * @example
     * // Get one CollectionVisualisersOnProductVisualisers
     * const collectionVisualisersOnProductVisualisers = await prisma.collectionVisualisersOnProductVisualisers.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CollectionVisualisersOnProductVisualisersFindUniqueOrThrowArgs>(args: SelectSubset<T, CollectionVisualisersOnProductVisualisersFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CollectionVisualisersOnProductVisualisersClient<$Result.GetResult<Prisma.$CollectionVisualisersOnProductVisualisersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CollectionVisualisersOnProductVisualisers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollectionVisualisersOnProductVisualisersFindFirstArgs} args - Arguments to find a CollectionVisualisersOnProductVisualisers
     * @example
     * // Get one CollectionVisualisersOnProductVisualisers
     * const collectionVisualisersOnProductVisualisers = await prisma.collectionVisualisersOnProductVisualisers.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CollectionVisualisersOnProductVisualisersFindFirstArgs>(args?: SelectSubset<T, CollectionVisualisersOnProductVisualisersFindFirstArgs<ExtArgs>>): Prisma__CollectionVisualisersOnProductVisualisersClient<$Result.GetResult<Prisma.$CollectionVisualisersOnProductVisualisersPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CollectionVisualisersOnProductVisualisers that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollectionVisualisersOnProductVisualisersFindFirstOrThrowArgs} args - Arguments to find a CollectionVisualisersOnProductVisualisers
     * @example
     * // Get one CollectionVisualisersOnProductVisualisers
     * const collectionVisualisersOnProductVisualisers = await prisma.collectionVisualisersOnProductVisualisers.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CollectionVisualisersOnProductVisualisersFindFirstOrThrowArgs>(args?: SelectSubset<T, CollectionVisualisersOnProductVisualisersFindFirstOrThrowArgs<ExtArgs>>): Prisma__CollectionVisualisersOnProductVisualisersClient<$Result.GetResult<Prisma.$CollectionVisualisersOnProductVisualisersPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CollectionVisualisersOnProductVisualisers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollectionVisualisersOnProductVisualisersFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CollectionVisualisersOnProductVisualisers
     * const collectionVisualisersOnProductVisualisers = await prisma.collectionVisualisersOnProductVisualisers.findMany()
     * 
     * // Get first 10 CollectionVisualisersOnProductVisualisers
     * const collectionVisualisersOnProductVisualisers = await prisma.collectionVisualisersOnProductVisualisers.findMany({ take: 10 })
     * 
     * // Only select the `productVisualiserId`
     * const collectionVisualisersOnProductVisualisersWithProductVisualiserIdOnly = await prisma.collectionVisualisersOnProductVisualisers.findMany({ select: { productVisualiserId: true } })
     * 
     */
    findMany<T extends CollectionVisualisersOnProductVisualisersFindManyArgs>(args?: SelectSubset<T, CollectionVisualisersOnProductVisualisersFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CollectionVisualisersOnProductVisualisersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CollectionVisualisersOnProductVisualisers.
     * @param {CollectionVisualisersOnProductVisualisersCreateArgs} args - Arguments to create a CollectionVisualisersOnProductVisualisers.
     * @example
     * // Create one CollectionVisualisersOnProductVisualisers
     * const CollectionVisualisersOnProductVisualisers = await prisma.collectionVisualisersOnProductVisualisers.create({
     *   data: {
     *     // ... data to create a CollectionVisualisersOnProductVisualisers
     *   }
     * })
     * 
     */
    create<T extends CollectionVisualisersOnProductVisualisersCreateArgs>(args: SelectSubset<T, CollectionVisualisersOnProductVisualisersCreateArgs<ExtArgs>>): Prisma__CollectionVisualisersOnProductVisualisersClient<$Result.GetResult<Prisma.$CollectionVisualisersOnProductVisualisersPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CollectionVisualisersOnProductVisualisers.
     * @param {CollectionVisualisersOnProductVisualisersCreateManyArgs} args - Arguments to create many CollectionVisualisersOnProductVisualisers.
     * @example
     * // Create many CollectionVisualisersOnProductVisualisers
     * const collectionVisualisersOnProductVisualisers = await prisma.collectionVisualisersOnProductVisualisers.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CollectionVisualisersOnProductVisualisersCreateManyArgs>(args?: SelectSubset<T, CollectionVisualisersOnProductVisualisersCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CollectionVisualisersOnProductVisualisers and returns the data saved in the database.
     * @param {CollectionVisualisersOnProductVisualisersCreateManyAndReturnArgs} args - Arguments to create many CollectionVisualisersOnProductVisualisers.
     * @example
     * // Create many CollectionVisualisersOnProductVisualisers
     * const collectionVisualisersOnProductVisualisers = await prisma.collectionVisualisersOnProductVisualisers.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CollectionVisualisersOnProductVisualisers and only return the `productVisualiserId`
     * const collectionVisualisersOnProductVisualisersWithProductVisualiserIdOnly = await prisma.collectionVisualisersOnProductVisualisers.createManyAndReturn({
     *   select: { productVisualiserId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CollectionVisualisersOnProductVisualisersCreateManyAndReturnArgs>(args?: SelectSubset<T, CollectionVisualisersOnProductVisualisersCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CollectionVisualisersOnProductVisualisersPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CollectionVisualisersOnProductVisualisers.
     * @param {CollectionVisualisersOnProductVisualisersDeleteArgs} args - Arguments to delete one CollectionVisualisersOnProductVisualisers.
     * @example
     * // Delete one CollectionVisualisersOnProductVisualisers
     * const CollectionVisualisersOnProductVisualisers = await prisma.collectionVisualisersOnProductVisualisers.delete({
     *   where: {
     *     // ... filter to delete one CollectionVisualisersOnProductVisualisers
     *   }
     * })
     * 
     */
    delete<T extends CollectionVisualisersOnProductVisualisersDeleteArgs>(args: SelectSubset<T, CollectionVisualisersOnProductVisualisersDeleteArgs<ExtArgs>>): Prisma__CollectionVisualisersOnProductVisualisersClient<$Result.GetResult<Prisma.$CollectionVisualisersOnProductVisualisersPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CollectionVisualisersOnProductVisualisers.
     * @param {CollectionVisualisersOnProductVisualisersUpdateArgs} args - Arguments to update one CollectionVisualisersOnProductVisualisers.
     * @example
     * // Update one CollectionVisualisersOnProductVisualisers
     * const collectionVisualisersOnProductVisualisers = await prisma.collectionVisualisersOnProductVisualisers.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CollectionVisualisersOnProductVisualisersUpdateArgs>(args: SelectSubset<T, CollectionVisualisersOnProductVisualisersUpdateArgs<ExtArgs>>): Prisma__CollectionVisualisersOnProductVisualisersClient<$Result.GetResult<Prisma.$CollectionVisualisersOnProductVisualisersPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CollectionVisualisersOnProductVisualisers.
     * @param {CollectionVisualisersOnProductVisualisersDeleteManyArgs} args - Arguments to filter CollectionVisualisersOnProductVisualisers to delete.
     * @example
     * // Delete a few CollectionVisualisersOnProductVisualisers
     * const { count } = await prisma.collectionVisualisersOnProductVisualisers.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CollectionVisualisersOnProductVisualisersDeleteManyArgs>(args?: SelectSubset<T, CollectionVisualisersOnProductVisualisersDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CollectionVisualisersOnProductVisualisers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollectionVisualisersOnProductVisualisersUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CollectionVisualisersOnProductVisualisers
     * const collectionVisualisersOnProductVisualisers = await prisma.collectionVisualisersOnProductVisualisers.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CollectionVisualisersOnProductVisualisersUpdateManyArgs>(args: SelectSubset<T, CollectionVisualisersOnProductVisualisersUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CollectionVisualisersOnProductVisualisers and returns the data updated in the database.
     * @param {CollectionVisualisersOnProductVisualisersUpdateManyAndReturnArgs} args - Arguments to update many CollectionVisualisersOnProductVisualisers.
     * @example
     * // Update many CollectionVisualisersOnProductVisualisers
     * const collectionVisualisersOnProductVisualisers = await prisma.collectionVisualisersOnProductVisualisers.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CollectionVisualisersOnProductVisualisers and only return the `productVisualiserId`
     * const collectionVisualisersOnProductVisualisersWithProductVisualiserIdOnly = await prisma.collectionVisualisersOnProductVisualisers.updateManyAndReturn({
     *   select: { productVisualiserId: true },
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
    updateManyAndReturn<T extends CollectionVisualisersOnProductVisualisersUpdateManyAndReturnArgs>(args: SelectSubset<T, CollectionVisualisersOnProductVisualisersUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CollectionVisualisersOnProductVisualisersPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CollectionVisualisersOnProductVisualisers.
     * @param {CollectionVisualisersOnProductVisualisersUpsertArgs} args - Arguments to update or create a CollectionVisualisersOnProductVisualisers.
     * @example
     * // Update or create a CollectionVisualisersOnProductVisualisers
     * const collectionVisualisersOnProductVisualisers = await prisma.collectionVisualisersOnProductVisualisers.upsert({
     *   create: {
     *     // ... data to create a CollectionVisualisersOnProductVisualisers
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CollectionVisualisersOnProductVisualisers we want to update
     *   }
     * })
     */
    upsert<T extends CollectionVisualisersOnProductVisualisersUpsertArgs>(args: SelectSubset<T, CollectionVisualisersOnProductVisualisersUpsertArgs<ExtArgs>>): Prisma__CollectionVisualisersOnProductVisualisersClient<$Result.GetResult<Prisma.$CollectionVisualisersOnProductVisualisersPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CollectionVisualisersOnProductVisualisers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollectionVisualisersOnProductVisualisersCountArgs} args - Arguments to filter CollectionVisualisersOnProductVisualisers to count.
     * @example
     * // Count the number of CollectionVisualisersOnProductVisualisers
     * const count = await prisma.collectionVisualisersOnProductVisualisers.count({
     *   where: {
     *     // ... the filter for the CollectionVisualisersOnProductVisualisers we want to count
     *   }
     * })
    **/
    count<T extends CollectionVisualisersOnProductVisualisersCountArgs>(
      args?: Subset<T, CollectionVisualisersOnProductVisualisersCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CollectionVisualisersOnProductVisualisersCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CollectionVisualisersOnProductVisualisers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollectionVisualisersOnProductVisualisersAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CollectionVisualisersOnProductVisualisersAggregateArgs>(args: Subset<T, CollectionVisualisersOnProductVisualisersAggregateArgs>): Prisma.PrismaPromise<GetCollectionVisualisersOnProductVisualisersAggregateType<T>>

    /**
     * Group by CollectionVisualisersOnProductVisualisers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollectionVisualisersOnProductVisualisersGroupByArgs} args - Group by arguments.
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
      T extends CollectionVisualisersOnProductVisualisersGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CollectionVisualisersOnProductVisualisersGroupByArgs['orderBy'] }
        : { orderBy?: CollectionVisualisersOnProductVisualisersGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, CollectionVisualisersOnProductVisualisersGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCollectionVisualisersOnProductVisualisersGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CollectionVisualisersOnProductVisualisers model
   */
  readonly fields: CollectionVisualisersOnProductVisualisersFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CollectionVisualisersOnProductVisualisers.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CollectionVisualisersOnProductVisualisersClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    productVisualiser<T extends ProductVisualiserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductVisualiserDefaultArgs<ExtArgs>>): Prisma__ProductVisualiserClient<$Result.GetResult<Prisma.$ProductVisualiserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    collectionVisualiser<T extends CollectionVisualiserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CollectionVisualiserDefaultArgs<ExtArgs>>): Prisma__CollectionVisualiserClient<$Result.GetResult<Prisma.$CollectionVisualiserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the CollectionVisualisersOnProductVisualisers model
   */
  interface CollectionVisualisersOnProductVisualisersFieldRefs {
    readonly productVisualiserId: FieldRef<"CollectionVisualisersOnProductVisualisers", 'Int'>
    readonly collectionVisualiserId: FieldRef<"CollectionVisualisersOnProductVisualisers", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * CollectionVisualisersOnProductVisualisers findUnique
   */
  export type CollectionVisualisersOnProductVisualisersFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionVisualisersOnProductVisualisers
     */
    select?: CollectionVisualisersOnProductVisualisersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollectionVisualisersOnProductVisualisers
     */
    omit?: CollectionVisualisersOnProductVisualisersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionVisualisersOnProductVisualisersInclude<ExtArgs> | null
    /**
     * Filter, which CollectionVisualisersOnProductVisualisers to fetch.
     */
    where: CollectionVisualisersOnProductVisualisersWhereUniqueInput
  }

  /**
   * CollectionVisualisersOnProductVisualisers findUniqueOrThrow
   */
  export type CollectionVisualisersOnProductVisualisersFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionVisualisersOnProductVisualisers
     */
    select?: CollectionVisualisersOnProductVisualisersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollectionVisualisersOnProductVisualisers
     */
    omit?: CollectionVisualisersOnProductVisualisersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionVisualisersOnProductVisualisersInclude<ExtArgs> | null
    /**
     * Filter, which CollectionVisualisersOnProductVisualisers to fetch.
     */
    where: CollectionVisualisersOnProductVisualisersWhereUniqueInput
  }

  /**
   * CollectionVisualisersOnProductVisualisers findFirst
   */
  export type CollectionVisualisersOnProductVisualisersFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionVisualisersOnProductVisualisers
     */
    select?: CollectionVisualisersOnProductVisualisersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollectionVisualisersOnProductVisualisers
     */
    omit?: CollectionVisualisersOnProductVisualisersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionVisualisersOnProductVisualisersInclude<ExtArgs> | null
    /**
     * Filter, which CollectionVisualisersOnProductVisualisers to fetch.
     */
    where?: CollectionVisualisersOnProductVisualisersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CollectionVisualisersOnProductVisualisers to fetch.
     */
    orderBy?: CollectionVisualisersOnProductVisualisersOrderByWithRelationInput | CollectionVisualisersOnProductVisualisersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CollectionVisualisersOnProductVisualisers.
     */
    cursor?: CollectionVisualisersOnProductVisualisersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CollectionVisualisersOnProductVisualisers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CollectionVisualisersOnProductVisualisers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CollectionVisualisersOnProductVisualisers.
     */
    distinct?: CollectionVisualisersOnProductVisualisersScalarFieldEnum | CollectionVisualisersOnProductVisualisersScalarFieldEnum[]
  }

  /**
   * CollectionVisualisersOnProductVisualisers findFirstOrThrow
   */
  export type CollectionVisualisersOnProductVisualisersFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionVisualisersOnProductVisualisers
     */
    select?: CollectionVisualisersOnProductVisualisersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollectionVisualisersOnProductVisualisers
     */
    omit?: CollectionVisualisersOnProductVisualisersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionVisualisersOnProductVisualisersInclude<ExtArgs> | null
    /**
     * Filter, which CollectionVisualisersOnProductVisualisers to fetch.
     */
    where?: CollectionVisualisersOnProductVisualisersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CollectionVisualisersOnProductVisualisers to fetch.
     */
    orderBy?: CollectionVisualisersOnProductVisualisersOrderByWithRelationInput | CollectionVisualisersOnProductVisualisersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CollectionVisualisersOnProductVisualisers.
     */
    cursor?: CollectionVisualisersOnProductVisualisersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CollectionVisualisersOnProductVisualisers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CollectionVisualisersOnProductVisualisers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CollectionVisualisersOnProductVisualisers.
     */
    distinct?: CollectionVisualisersOnProductVisualisersScalarFieldEnum | CollectionVisualisersOnProductVisualisersScalarFieldEnum[]
  }

  /**
   * CollectionVisualisersOnProductVisualisers findMany
   */
  export type CollectionVisualisersOnProductVisualisersFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionVisualisersOnProductVisualisers
     */
    select?: CollectionVisualisersOnProductVisualisersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollectionVisualisersOnProductVisualisers
     */
    omit?: CollectionVisualisersOnProductVisualisersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionVisualisersOnProductVisualisersInclude<ExtArgs> | null
    /**
     * Filter, which CollectionVisualisersOnProductVisualisers to fetch.
     */
    where?: CollectionVisualisersOnProductVisualisersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CollectionVisualisersOnProductVisualisers to fetch.
     */
    orderBy?: CollectionVisualisersOnProductVisualisersOrderByWithRelationInput | CollectionVisualisersOnProductVisualisersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CollectionVisualisersOnProductVisualisers.
     */
    cursor?: CollectionVisualisersOnProductVisualisersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CollectionVisualisersOnProductVisualisers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CollectionVisualisersOnProductVisualisers.
     */
    skip?: number
    distinct?: CollectionVisualisersOnProductVisualisersScalarFieldEnum | CollectionVisualisersOnProductVisualisersScalarFieldEnum[]
  }

  /**
   * CollectionVisualisersOnProductVisualisers create
   */
  export type CollectionVisualisersOnProductVisualisersCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionVisualisersOnProductVisualisers
     */
    select?: CollectionVisualisersOnProductVisualisersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollectionVisualisersOnProductVisualisers
     */
    omit?: CollectionVisualisersOnProductVisualisersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionVisualisersOnProductVisualisersInclude<ExtArgs> | null
    /**
     * The data needed to create a CollectionVisualisersOnProductVisualisers.
     */
    data: XOR<CollectionVisualisersOnProductVisualisersCreateInput, CollectionVisualisersOnProductVisualisersUncheckedCreateInput>
  }

  /**
   * CollectionVisualisersOnProductVisualisers createMany
   */
  export type CollectionVisualisersOnProductVisualisersCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CollectionVisualisersOnProductVisualisers.
     */
    data: CollectionVisualisersOnProductVisualisersCreateManyInput | CollectionVisualisersOnProductVisualisersCreateManyInput[]
  }

  /**
   * CollectionVisualisersOnProductVisualisers createManyAndReturn
   */
  export type CollectionVisualisersOnProductVisualisersCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionVisualisersOnProductVisualisers
     */
    select?: CollectionVisualisersOnProductVisualisersSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CollectionVisualisersOnProductVisualisers
     */
    omit?: CollectionVisualisersOnProductVisualisersOmit<ExtArgs> | null
    /**
     * The data used to create many CollectionVisualisersOnProductVisualisers.
     */
    data: CollectionVisualisersOnProductVisualisersCreateManyInput | CollectionVisualisersOnProductVisualisersCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionVisualisersOnProductVisualisersIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CollectionVisualisersOnProductVisualisers update
   */
  export type CollectionVisualisersOnProductVisualisersUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionVisualisersOnProductVisualisers
     */
    select?: CollectionVisualisersOnProductVisualisersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollectionVisualisersOnProductVisualisers
     */
    omit?: CollectionVisualisersOnProductVisualisersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionVisualisersOnProductVisualisersInclude<ExtArgs> | null
    /**
     * The data needed to update a CollectionVisualisersOnProductVisualisers.
     */
    data: XOR<CollectionVisualisersOnProductVisualisersUpdateInput, CollectionVisualisersOnProductVisualisersUncheckedUpdateInput>
    /**
     * Choose, which CollectionVisualisersOnProductVisualisers to update.
     */
    where: CollectionVisualisersOnProductVisualisersWhereUniqueInput
  }

  /**
   * CollectionVisualisersOnProductVisualisers updateMany
   */
  export type CollectionVisualisersOnProductVisualisersUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CollectionVisualisersOnProductVisualisers.
     */
    data: XOR<CollectionVisualisersOnProductVisualisersUpdateManyMutationInput, CollectionVisualisersOnProductVisualisersUncheckedUpdateManyInput>
    /**
     * Filter which CollectionVisualisersOnProductVisualisers to update
     */
    where?: CollectionVisualisersOnProductVisualisersWhereInput
    /**
     * Limit how many CollectionVisualisersOnProductVisualisers to update.
     */
    limit?: number
  }

  /**
   * CollectionVisualisersOnProductVisualisers updateManyAndReturn
   */
  export type CollectionVisualisersOnProductVisualisersUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionVisualisersOnProductVisualisers
     */
    select?: CollectionVisualisersOnProductVisualisersSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CollectionVisualisersOnProductVisualisers
     */
    omit?: CollectionVisualisersOnProductVisualisersOmit<ExtArgs> | null
    /**
     * The data used to update CollectionVisualisersOnProductVisualisers.
     */
    data: XOR<CollectionVisualisersOnProductVisualisersUpdateManyMutationInput, CollectionVisualisersOnProductVisualisersUncheckedUpdateManyInput>
    /**
     * Filter which CollectionVisualisersOnProductVisualisers to update
     */
    where?: CollectionVisualisersOnProductVisualisersWhereInput
    /**
     * Limit how many CollectionVisualisersOnProductVisualisers to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionVisualisersOnProductVisualisersIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * CollectionVisualisersOnProductVisualisers upsert
   */
  export type CollectionVisualisersOnProductVisualisersUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionVisualisersOnProductVisualisers
     */
    select?: CollectionVisualisersOnProductVisualisersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollectionVisualisersOnProductVisualisers
     */
    omit?: CollectionVisualisersOnProductVisualisersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionVisualisersOnProductVisualisersInclude<ExtArgs> | null
    /**
     * The filter to search for the CollectionVisualisersOnProductVisualisers to update in case it exists.
     */
    where: CollectionVisualisersOnProductVisualisersWhereUniqueInput
    /**
     * In case the CollectionVisualisersOnProductVisualisers found by the `where` argument doesn't exist, create a new CollectionVisualisersOnProductVisualisers with this data.
     */
    create: XOR<CollectionVisualisersOnProductVisualisersCreateInput, CollectionVisualisersOnProductVisualisersUncheckedCreateInput>
    /**
     * In case the CollectionVisualisersOnProductVisualisers was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CollectionVisualisersOnProductVisualisersUpdateInput, CollectionVisualisersOnProductVisualisersUncheckedUpdateInput>
  }

  /**
   * CollectionVisualisersOnProductVisualisers delete
   */
  export type CollectionVisualisersOnProductVisualisersDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionVisualisersOnProductVisualisers
     */
    select?: CollectionVisualisersOnProductVisualisersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollectionVisualisersOnProductVisualisers
     */
    omit?: CollectionVisualisersOnProductVisualisersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionVisualisersOnProductVisualisersInclude<ExtArgs> | null
    /**
     * Filter which CollectionVisualisersOnProductVisualisers to delete.
     */
    where: CollectionVisualisersOnProductVisualisersWhereUniqueInput
  }

  /**
   * CollectionVisualisersOnProductVisualisers deleteMany
   */
  export type CollectionVisualisersOnProductVisualisersDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CollectionVisualisersOnProductVisualisers to delete
     */
    where?: CollectionVisualisersOnProductVisualisersWhereInput
    /**
     * Limit how many CollectionVisualisersOnProductVisualisers to delete.
     */
    limit?: number
  }

  /**
   * CollectionVisualisersOnProductVisualisers without action
   */
  export type CollectionVisualisersOnProductVisualisersDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionVisualisersOnProductVisualisers
     */
    select?: CollectionVisualisersOnProductVisualisersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CollectionVisualisersOnProductVisualisers
     */
    omit?: CollectionVisualisersOnProductVisualisersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionVisualisersOnProductVisualisersInclude<ExtArgs> | null
  }


  /**
   * Model GeneralSettings
   */

  export type AggregateGeneralSettings = {
    _count: GeneralSettingsCountAggregateOutputType | null
    _avg: GeneralSettingsAvgAggregateOutputType | null
    _sum: GeneralSettingsSumAggregateOutputType | null
    _min: GeneralSettingsMinAggregateOutputType | null
    _max: GeneralSettingsMaxAggregateOutputType | null
  }

  export type GeneralSettingsAvgAggregateOutputType = {
    id: number | null
    decimalUnit: number | null
  }

  export type GeneralSettingsSumAggregateOutputType = {
    id: number | null
    decimalUnit: number | null
  }

  export type GeneralSettingsMinAggregateOutputType = {
    id: number | null
    metricUnit: string | null
    imperialUnit: string | null
    decimalUnit: number | null
    buttonBgColor: string | null
    buttonTextColour: string | null
    displayBranding: boolean | null
  }

  export type GeneralSettingsMaxAggregateOutputType = {
    id: number | null
    metricUnit: string | null
    imperialUnit: string | null
    decimalUnit: number | null
    buttonBgColor: string | null
    buttonTextColour: string | null
    displayBranding: boolean | null
  }

  export type GeneralSettingsCountAggregateOutputType = {
    id: number
    metricUnit: number
    imperialUnit: number
    decimalUnit: number
    buttonBgColor: number
    buttonTextColour: number
    displayBranding: number
    _all: number
  }


  export type GeneralSettingsAvgAggregateInputType = {
    id?: true
    decimalUnit?: true
  }

  export type GeneralSettingsSumAggregateInputType = {
    id?: true
    decimalUnit?: true
  }

  export type GeneralSettingsMinAggregateInputType = {
    id?: true
    metricUnit?: true
    imperialUnit?: true
    decimalUnit?: true
    buttonBgColor?: true
    buttonTextColour?: true
    displayBranding?: true
  }

  export type GeneralSettingsMaxAggregateInputType = {
    id?: true
    metricUnit?: true
    imperialUnit?: true
    decimalUnit?: true
    buttonBgColor?: true
    buttonTextColour?: true
    displayBranding?: true
  }

  export type GeneralSettingsCountAggregateInputType = {
    id?: true
    metricUnit?: true
    imperialUnit?: true
    decimalUnit?: true
    buttonBgColor?: true
    buttonTextColour?: true
    displayBranding?: true
    _all?: true
  }

  export type GeneralSettingsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GeneralSettings to aggregate.
     */
    where?: GeneralSettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GeneralSettings to fetch.
     */
    orderBy?: GeneralSettingsOrderByWithRelationInput | GeneralSettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: GeneralSettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GeneralSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GeneralSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned GeneralSettings
    **/
    _count?: true | GeneralSettingsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: GeneralSettingsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: GeneralSettingsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: GeneralSettingsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: GeneralSettingsMaxAggregateInputType
  }

  export type GetGeneralSettingsAggregateType<T extends GeneralSettingsAggregateArgs> = {
        [P in keyof T & keyof AggregateGeneralSettings]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateGeneralSettings[P]>
      : GetScalarType<T[P], AggregateGeneralSettings[P]>
  }




  export type GeneralSettingsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GeneralSettingsWhereInput
    orderBy?: GeneralSettingsOrderByWithAggregationInput | GeneralSettingsOrderByWithAggregationInput[]
    by: GeneralSettingsScalarFieldEnum[] | GeneralSettingsScalarFieldEnum
    having?: GeneralSettingsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: GeneralSettingsCountAggregateInputType | true
    _avg?: GeneralSettingsAvgAggregateInputType
    _sum?: GeneralSettingsSumAggregateInputType
    _min?: GeneralSettingsMinAggregateInputType
    _max?: GeneralSettingsMaxAggregateInputType
  }

  export type GeneralSettingsGroupByOutputType = {
    id: number
    metricUnit: string
    imperialUnit: string
    decimalUnit: number
    buttonBgColor: string
    buttonTextColour: string
    displayBranding: boolean
    _count: GeneralSettingsCountAggregateOutputType | null
    _avg: GeneralSettingsAvgAggregateOutputType | null
    _sum: GeneralSettingsSumAggregateOutputType | null
    _min: GeneralSettingsMinAggregateOutputType | null
    _max: GeneralSettingsMaxAggregateOutputType | null
  }

  type GetGeneralSettingsGroupByPayload<T extends GeneralSettingsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<GeneralSettingsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof GeneralSettingsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], GeneralSettingsGroupByOutputType[P]>
            : GetScalarType<T[P], GeneralSettingsGroupByOutputType[P]>
        }
      >
    >


  export type GeneralSettingsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    metricUnit?: boolean
    imperialUnit?: boolean
    decimalUnit?: boolean
    buttonBgColor?: boolean
    buttonTextColour?: boolean
    displayBranding?: boolean
  }, ExtArgs["result"]["generalSettings"]>

  export type GeneralSettingsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    metricUnit?: boolean
    imperialUnit?: boolean
    decimalUnit?: boolean
    buttonBgColor?: boolean
    buttonTextColour?: boolean
    displayBranding?: boolean
  }, ExtArgs["result"]["generalSettings"]>

  export type GeneralSettingsSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    metricUnit?: boolean
    imperialUnit?: boolean
    decimalUnit?: boolean
    buttonBgColor?: boolean
    buttonTextColour?: boolean
    displayBranding?: boolean
  }, ExtArgs["result"]["generalSettings"]>

  export type GeneralSettingsSelectScalar = {
    id?: boolean
    metricUnit?: boolean
    imperialUnit?: boolean
    decimalUnit?: boolean
    buttonBgColor?: boolean
    buttonTextColour?: boolean
    displayBranding?: boolean
  }

  export type GeneralSettingsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "metricUnit" | "imperialUnit" | "decimalUnit" | "buttonBgColor" | "buttonTextColour" | "displayBranding", ExtArgs["result"]["generalSettings"]>

  export type $GeneralSettingsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "GeneralSettings"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      metricUnit: string
      imperialUnit: string
      decimalUnit: number
      buttonBgColor: string
      buttonTextColour: string
      displayBranding: boolean
    }, ExtArgs["result"]["generalSettings"]>
    composites: {}
  }

  type GeneralSettingsGetPayload<S extends boolean | null | undefined | GeneralSettingsDefaultArgs> = $Result.GetResult<Prisma.$GeneralSettingsPayload, S>

  type GeneralSettingsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<GeneralSettingsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: GeneralSettingsCountAggregateInputType | true
    }

  export interface GeneralSettingsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['GeneralSettings'], meta: { name: 'GeneralSettings' } }
    /**
     * Find zero or one GeneralSettings that matches the filter.
     * @param {GeneralSettingsFindUniqueArgs} args - Arguments to find a GeneralSettings
     * @example
     * // Get one GeneralSettings
     * const generalSettings = await prisma.generalSettings.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends GeneralSettingsFindUniqueArgs>(args: SelectSubset<T, GeneralSettingsFindUniqueArgs<ExtArgs>>): Prisma__GeneralSettingsClient<$Result.GetResult<Prisma.$GeneralSettingsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one GeneralSettings that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {GeneralSettingsFindUniqueOrThrowArgs} args - Arguments to find a GeneralSettings
     * @example
     * // Get one GeneralSettings
     * const generalSettings = await prisma.generalSettings.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends GeneralSettingsFindUniqueOrThrowArgs>(args: SelectSubset<T, GeneralSettingsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__GeneralSettingsClient<$Result.GetResult<Prisma.$GeneralSettingsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GeneralSettings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GeneralSettingsFindFirstArgs} args - Arguments to find a GeneralSettings
     * @example
     * // Get one GeneralSettings
     * const generalSettings = await prisma.generalSettings.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends GeneralSettingsFindFirstArgs>(args?: SelectSubset<T, GeneralSettingsFindFirstArgs<ExtArgs>>): Prisma__GeneralSettingsClient<$Result.GetResult<Prisma.$GeneralSettingsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GeneralSettings that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GeneralSettingsFindFirstOrThrowArgs} args - Arguments to find a GeneralSettings
     * @example
     * // Get one GeneralSettings
     * const generalSettings = await prisma.generalSettings.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends GeneralSettingsFindFirstOrThrowArgs>(args?: SelectSubset<T, GeneralSettingsFindFirstOrThrowArgs<ExtArgs>>): Prisma__GeneralSettingsClient<$Result.GetResult<Prisma.$GeneralSettingsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more GeneralSettings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GeneralSettingsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all GeneralSettings
     * const generalSettings = await prisma.generalSettings.findMany()
     * 
     * // Get first 10 GeneralSettings
     * const generalSettings = await prisma.generalSettings.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const generalSettingsWithIdOnly = await prisma.generalSettings.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends GeneralSettingsFindManyArgs>(args?: SelectSubset<T, GeneralSettingsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GeneralSettingsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a GeneralSettings.
     * @param {GeneralSettingsCreateArgs} args - Arguments to create a GeneralSettings.
     * @example
     * // Create one GeneralSettings
     * const GeneralSettings = await prisma.generalSettings.create({
     *   data: {
     *     // ... data to create a GeneralSettings
     *   }
     * })
     * 
     */
    create<T extends GeneralSettingsCreateArgs>(args: SelectSubset<T, GeneralSettingsCreateArgs<ExtArgs>>): Prisma__GeneralSettingsClient<$Result.GetResult<Prisma.$GeneralSettingsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many GeneralSettings.
     * @param {GeneralSettingsCreateManyArgs} args - Arguments to create many GeneralSettings.
     * @example
     * // Create many GeneralSettings
     * const generalSettings = await prisma.generalSettings.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends GeneralSettingsCreateManyArgs>(args?: SelectSubset<T, GeneralSettingsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many GeneralSettings and returns the data saved in the database.
     * @param {GeneralSettingsCreateManyAndReturnArgs} args - Arguments to create many GeneralSettings.
     * @example
     * // Create many GeneralSettings
     * const generalSettings = await prisma.generalSettings.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many GeneralSettings and only return the `id`
     * const generalSettingsWithIdOnly = await prisma.generalSettings.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends GeneralSettingsCreateManyAndReturnArgs>(args?: SelectSubset<T, GeneralSettingsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GeneralSettingsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a GeneralSettings.
     * @param {GeneralSettingsDeleteArgs} args - Arguments to delete one GeneralSettings.
     * @example
     * // Delete one GeneralSettings
     * const GeneralSettings = await prisma.generalSettings.delete({
     *   where: {
     *     // ... filter to delete one GeneralSettings
     *   }
     * })
     * 
     */
    delete<T extends GeneralSettingsDeleteArgs>(args: SelectSubset<T, GeneralSettingsDeleteArgs<ExtArgs>>): Prisma__GeneralSettingsClient<$Result.GetResult<Prisma.$GeneralSettingsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one GeneralSettings.
     * @param {GeneralSettingsUpdateArgs} args - Arguments to update one GeneralSettings.
     * @example
     * // Update one GeneralSettings
     * const generalSettings = await prisma.generalSettings.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends GeneralSettingsUpdateArgs>(args: SelectSubset<T, GeneralSettingsUpdateArgs<ExtArgs>>): Prisma__GeneralSettingsClient<$Result.GetResult<Prisma.$GeneralSettingsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more GeneralSettings.
     * @param {GeneralSettingsDeleteManyArgs} args - Arguments to filter GeneralSettings to delete.
     * @example
     * // Delete a few GeneralSettings
     * const { count } = await prisma.generalSettings.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends GeneralSettingsDeleteManyArgs>(args?: SelectSubset<T, GeneralSettingsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GeneralSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GeneralSettingsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many GeneralSettings
     * const generalSettings = await prisma.generalSettings.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends GeneralSettingsUpdateManyArgs>(args: SelectSubset<T, GeneralSettingsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GeneralSettings and returns the data updated in the database.
     * @param {GeneralSettingsUpdateManyAndReturnArgs} args - Arguments to update many GeneralSettings.
     * @example
     * // Update many GeneralSettings
     * const generalSettings = await prisma.generalSettings.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more GeneralSettings and only return the `id`
     * const generalSettingsWithIdOnly = await prisma.generalSettings.updateManyAndReturn({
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
    updateManyAndReturn<T extends GeneralSettingsUpdateManyAndReturnArgs>(args: SelectSubset<T, GeneralSettingsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GeneralSettingsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one GeneralSettings.
     * @param {GeneralSettingsUpsertArgs} args - Arguments to update or create a GeneralSettings.
     * @example
     * // Update or create a GeneralSettings
     * const generalSettings = await prisma.generalSettings.upsert({
     *   create: {
     *     // ... data to create a GeneralSettings
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the GeneralSettings we want to update
     *   }
     * })
     */
    upsert<T extends GeneralSettingsUpsertArgs>(args: SelectSubset<T, GeneralSettingsUpsertArgs<ExtArgs>>): Prisma__GeneralSettingsClient<$Result.GetResult<Prisma.$GeneralSettingsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of GeneralSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GeneralSettingsCountArgs} args - Arguments to filter GeneralSettings to count.
     * @example
     * // Count the number of GeneralSettings
     * const count = await prisma.generalSettings.count({
     *   where: {
     *     // ... the filter for the GeneralSettings we want to count
     *   }
     * })
    **/
    count<T extends GeneralSettingsCountArgs>(
      args?: Subset<T, GeneralSettingsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], GeneralSettingsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a GeneralSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GeneralSettingsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends GeneralSettingsAggregateArgs>(args: Subset<T, GeneralSettingsAggregateArgs>): Prisma.PrismaPromise<GetGeneralSettingsAggregateType<T>>

    /**
     * Group by GeneralSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GeneralSettingsGroupByArgs} args - Group by arguments.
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
      T extends GeneralSettingsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: GeneralSettingsGroupByArgs['orderBy'] }
        : { orderBy?: GeneralSettingsGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, GeneralSettingsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGeneralSettingsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the GeneralSettings model
   */
  readonly fields: GeneralSettingsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for GeneralSettings.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__GeneralSettingsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the GeneralSettings model
   */
  interface GeneralSettingsFieldRefs {
    readonly id: FieldRef<"GeneralSettings", 'Int'>
    readonly metricUnit: FieldRef<"GeneralSettings", 'String'>
    readonly imperialUnit: FieldRef<"GeneralSettings", 'String'>
    readonly decimalUnit: FieldRef<"GeneralSettings", 'Int'>
    readonly buttonBgColor: FieldRef<"GeneralSettings", 'String'>
    readonly buttonTextColour: FieldRef<"GeneralSettings", 'String'>
    readonly displayBranding: FieldRef<"GeneralSettings", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * GeneralSettings findUnique
   */
  export type GeneralSettingsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralSettings
     */
    select?: GeneralSettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralSettings
     */
    omit?: GeneralSettingsOmit<ExtArgs> | null
    /**
     * Filter, which GeneralSettings to fetch.
     */
    where: GeneralSettingsWhereUniqueInput
  }

  /**
   * GeneralSettings findUniqueOrThrow
   */
  export type GeneralSettingsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralSettings
     */
    select?: GeneralSettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralSettings
     */
    omit?: GeneralSettingsOmit<ExtArgs> | null
    /**
     * Filter, which GeneralSettings to fetch.
     */
    where: GeneralSettingsWhereUniqueInput
  }

  /**
   * GeneralSettings findFirst
   */
  export type GeneralSettingsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralSettings
     */
    select?: GeneralSettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralSettings
     */
    omit?: GeneralSettingsOmit<ExtArgs> | null
    /**
     * Filter, which GeneralSettings to fetch.
     */
    where?: GeneralSettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GeneralSettings to fetch.
     */
    orderBy?: GeneralSettingsOrderByWithRelationInput | GeneralSettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GeneralSettings.
     */
    cursor?: GeneralSettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GeneralSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GeneralSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GeneralSettings.
     */
    distinct?: GeneralSettingsScalarFieldEnum | GeneralSettingsScalarFieldEnum[]
  }

  /**
   * GeneralSettings findFirstOrThrow
   */
  export type GeneralSettingsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralSettings
     */
    select?: GeneralSettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralSettings
     */
    omit?: GeneralSettingsOmit<ExtArgs> | null
    /**
     * Filter, which GeneralSettings to fetch.
     */
    where?: GeneralSettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GeneralSettings to fetch.
     */
    orderBy?: GeneralSettingsOrderByWithRelationInput | GeneralSettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GeneralSettings.
     */
    cursor?: GeneralSettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GeneralSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GeneralSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GeneralSettings.
     */
    distinct?: GeneralSettingsScalarFieldEnum | GeneralSettingsScalarFieldEnum[]
  }

  /**
   * GeneralSettings findMany
   */
  export type GeneralSettingsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralSettings
     */
    select?: GeneralSettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralSettings
     */
    omit?: GeneralSettingsOmit<ExtArgs> | null
    /**
     * Filter, which GeneralSettings to fetch.
     */
    where?: GeneralSettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GeneralSettings to fetch.
     */
    orderBy?: GeneralSettingsOrderByWithRelationInput | GeneralSettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing GeneralSettings.
     */
    cursor?: GeneralSettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GeneralSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GeneralSettings.
     */
    skip?: number
    distinct?: GeneralSettingsScalarFieldEnum | GeneralSettingsScalarFieldEnum[]
  }

  /**
   * GeneralSettings create
   */
  export type GeneralSettingsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralSettings
     */
    select?: GeneralSettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralSettings
     */
    omit?: GeneralSettingsOmit<ExtArgs> | null
    /**
     * The data needed to create a GeneralSettings.
     */
    data: XOR<GeneralSettingsCreateInput, GeneralSettingsUncheckedCreateInput>
  }

  /**
   * GeneralSettings createMany
   */
  export type GeneralSettingsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many GeneralSettings.
     */
    data: GeneralSettingsCreateManyInput | GeneralSettingsCreateManyInput[]
  }

  /**
   * GeneralSettings createManyAndReturn
   */
  export type GeneralSettingsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralSettings
     */
    select?: GeneralSettingsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralSettings
     */
    omit?: GeneralSettingsOmit<ExtArgs> | null
    /**
     * The data used to create many GeneralSettings.
     */
    data: GeneralSettingsCreateManyInput | GeneralSettingsCreateManyInput[]
  }

  /**
   * GeneralSettings update
   */
  export type GeneralSettingsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralSettings
     */
    select?: GeneralSettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralSettings
     */
    omit?: GeneralSettingsOmit<ExtArgs> | null
    /**
     * The data needed to update a GeneralSettings.
     */
    data: XOR<GeneralSettingsUpdateInput, GeneralSettingsUncheckedUpdateInput>
    /**
     * Choose, which GeneralSettings to update.
     */
    where: GeneralSettingsWhereUniqueInput
  }

  /**
   * GeneralSettings updateMany
   */
  export type GeneralSettingsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update GeneralSettings.
     */
    data: XOR<GeneralSettingsUpdateManyMutationInput, GeneralSettingsUncheckedUpdateManyInput>
    /**
     * Filter which GeneralSettings to update
     */
    where?: GeneralSettingsWhereInput
    /**
     * Limit how many GeneralSettings to update.
     */
    limit?: number
  }

  /**
   * GeneralSettings updateManyAndReturn
   */
  export type GeneralSettingsUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralSettings
     */
    select?: GeneralSettingsSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralSettings
     */
    omit?: GeneralSettingsOmit<ExtArgs> | null
    /**
     * The data used to update GeneralSettings.
     */
    data: XOR<GeneralSettingsUpdateManyMutationInput, GeneralSettingsUncheckedUpdateManyInput>
    /**
     * Filter which GeneralSettings to update
     */
    where?: GeneralSettingsWhereInput
    /**
     * Limit how many GeneralSettings to update.
     */
    limit?: number
  }

  /**
   * GeneralSettings upsert
   */
  export type GeneralSettingsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralSettings
     */
    select?: GeneralSettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralSettings
     */
    omit?: GeneralSettingsOmit<ExtArgs> | null
    /**
     * The filter to search for the GeneralSettings to update in case it exists.
     */
    where: GeneralSettingsWhereUniqueInput
    /**
     * In case the GeneralSettings found by the `where` argument doesn't exist, create a new GeneralSettings with this data.
     */
    create: XOR<GeneralSettingsCreateInput, GeneralSettingsUncheckedCreateInput>
    /**
     * In case the GeneralSettings was found with the provided `where` argument, update it with this data.
     */
    update: XOR<GeneralSettingsUpdateInput, GeneralSettingsUncheckedUpdateInput>
  }

  /**
   * GeneralSettings delete
   */
  export type GeneralSettingsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralSettings
     */
    select?: GeneralSettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralSettings
     */
    omit?: GeneralSettingsOmit<ExtArgs> | null
    /**
     * Filter which GeneralSettings to delete.
     */
    where: GeneralSettingsWhereUniqueInput
  }

  /**
   * GeneralSettings deleteMany
   */
  export type GeneralSettingsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GeneralSettings to delete
     */
    where?: GeneralSettingsWhereInput
    /**
     * Limit how many GeneralSettings to delete.
     */
    limit?: number
  }

  /**
   * GeneralSettings without action
   */
  export type GeneralSettingsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralSettings
     */
    select?: GeneralSettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralSettings
     */
    omit?: GeneralSettingsOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const SessionScalarFieldEnum: {
    id: 'id',
    shop: 'shop',
    state: 'state',
    isOnline: 'isOnline',
    scope: 'scope',
    expires: 'expires',
    accessToken: 'accessToken',
    userId: 'userId',
    firstName: 'firstName',
    lastName: 'lastName',
    email: 'email',
    accountOwner: 'accountOwner',
    locale: 'locale',
    collaborator: 'collaborator',
    emailVerified: 'emailVerified'
  };

  export type SessionScalarFieldEnum = (typeof SessionScalarFieldEnum)[keyof typeof SessionScalarFieldEnum]


  export const ProductVisualiserScalarFieldEnum: {
    id: 'id',
    name: 'name',
    metricUnit: 'metricUnit',
    imperialUnit: 'imperialUnit',
    status: 'status',
    thumbnail: 'thumbnail',
    createdAt: 'createdAt'
  };

  export type ProductVisualiserScalarFieldEnum = (typeof ProductVisualiserScalarFieldEnum)[keyof typeof ProductVisualiserScalarFieldEnum]


  export const VariantScalarFieldEnum: {
    id: 'id',
    name: 'name',
    productVisualiserId: 'productVisualiserId',
    iconUrl: 'iconUrl',
    iconColour: 'iconColour',
    glbFile: 'glbFile',
    usdzFile: 'usdzFile',
    createdAt: 'createdAt'
  };

  export type VariantScalarFieldEnum = (typeof VariantScalarFieldEnum)[keyof typeof VariantScalarFieldEnum]


  export const ConnectedProductScalarFieldEnum: {
    id: 'id',
    productVisualiserId: 'productVisualiserId'
  };

  export type ConnectedProductScalarFieldEnum = (typeof ConnectedProductScalarFieldEnum)[keyof typeof ConnectedProductScalarFieldEnum]


  export const CollectionVisualiserScalarFieldEnum: {
    id: 'id',
    name: 'name',
    status: 'status'
  };

  export type CollectionVisualiserScalarFieldEnum = (typeof CollectionVisualiserScalarFieldEnum)[keyof typeof CollectionVisualiserScalarFieldEnum]


  export const CollectionVisualisersOnProductVisualisersScalarFieldEnum: {
    productVisualiserId: 'productVisualiserId',
    collectionVisualiserId: 'collectionVisualiserId'
  };

  export type CollectionVisualisersOnProductVisualisersScalarFieldEnum = (typeof CollectionVisualisersOnProductVisualisersScalarFieldEnum)[keyof typeof CollectionVisualisersOnProductVisualisersScalarFieldEnum]


  export const GeneralSettingsScalarFieldEnum: {
    id: 'id',
    metricUnit: 'metricUnit',
    imperialUnit: 'imperialUnit',
    decimalUnit: 'decimalUnit',
    buttonBgColor: 'buttonBgColor',
    buttonTextColour: 'buttonTextColour',
    displayBranding: 'displayBranding'
  };

  export type GeneralSettingsScalarFieldEnum = (typeof GeneralSettingsScalarFieldEnum)[keyof typeof GeneralSettingsScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'BigInt'
   */
  export type BigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type SessionWhereInput = {
    AND?: SessionWhereInput | SessionWhereInput[]
    OR?: SessionWhereInput[]
    NOT?: SessionWhereInput | SessionWhereInput[]
    id?: StringFilter<"Session"> | string
    shop?: StringFilter<"Session"> | string
    state?: StringFilter<"Session"> | string
    isOnline?: BoolFilter<"Session"> | boolean
    scope?: StringNullableFilter<"Session"> | string | null
    expires?: DateTimeNullableFilter<"Session"> | Date | string | null
    accessToken?: StringFilter<"Session"> | string
    userId?: BigIntNullableFilter<"Session"> | bigint | number | null
    firstName?: StringNullableFilter<"Session"> | string | null
    lastName?: StringNullableFilter<"Session"> | string | null
    email?: StringNullableFilter<"Session"> | string | null
    accountOwner?: BoolFilter<"Session"> | boolean
    locale?: StringNullableFilter<"Session"> | string | null
    collaborator?: BoolNullableFilter<"Session"> | boolean | null
    emailVerified?: BoolNullableFilter<"Session"> | boolean | null
  }

  export type SessionOrderByWithRelationInput = {
    id?: SortOrder
    shop?: SortOrder
    state?: SortOrder
    isOnline?: SortOrder
    scope?: SortOrderInput | SortOrder
    expires?: SortOrderInput | SortOrder
    accessToken?: SortOrder
    userId?: SortOrderInput | SortOrder
    firstName?: SortOrderInput | SortOrder
    lastName?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    accountOwner?: SortOrder
    locale?: SortOrderInput | SortOrder
    collaborator?: SortOrderInput | SortOrder
    emailVerified?: SortOrderInput | SortOrder
  }

  export type SessionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SessionWhereInput | SessionWhereInput[]
    OR?: SessionWhereInput[]
    NOT?: SessionWhereInput | SessionWhereInput[]
    shop?: StringFilter<"Session"> | string
    state?: StringFilter<"Session"> | string
    isOnline?: BoolFilter<"Session"> | boolean
    scope?: StringNullableFilter<"Session"> | string | null
    expires?: DateTimeNullableFilter<"Session"> | Date | string | null
    accessToken?: StringFilter<"Session"> | string
    userId?: BigIntNullableFilter<"Session"> | bigint | number | null
    firstName?: StringNullableFilter<"Session"> | string | null
    lastName?: StringNullableFilter<"Session"> | string | null
    email?: StringNullableFilter<"Session"> | string | null
    accountOwner?: BoolFilter<"Session"> | boolean
    locale?: StringNullableFilter<"Session"> | string | null
    collaborator?: BoolNullableFilter<"Session"> | boolean | null
    emailVerified?: BoolNullableFilter<"Session"> | boolean | null
  }, "id">

  export type SessionOrderByWithAggregationInput = {
    id?: SortOrder
    shop?: SortOrder
    state?: SortOrder
    isOnline?: SortOrder
    scope?: SortOrderInput | SortOrder
    expires?: SortOrderInput | SortOrder
    accessToken?: SortOrder
    userId?: SortOrderInput | SortOrder
    firstName?: SortOrderInput | SortOrder
    lastName?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    accountOwner?: SortOrder
    locale?: SortOrderInput | SortOrder
    collaborator?: SortOrderInput | SortOrder
    emailVerified?: SortOrderInput | SortOrder
    _count?: SessionCountOrderByAggregateInput
    _avg?: SessionAvgOrderByAggregateInput
    _max?: SessionMaxOrderByAggregateInput
    _min?: SessionMinOrderByAggregateInput
    _sum?: SessionSumOrderByAggregateInput
  }

  export type SessionScalarWhereWithAggregatesInput = {
    AND?: SessionScalarWhereWithAggregatesInput | SessionScalarWhereWithAggregatesInput[]
    OR?: SessionScalarWhereWithAggregatesInput[]
    NOT?: SessionScalarWhereWithAggregatesInput | SessionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Session"> | string
    shop?: StringWithAggregatesFilter<"Session"> | string
    state?: StringWithAggregatesFilter<"Session"> | string
    isOnline?: BoolWithAggregatesFilter<"Session"> | boolean
    scope?: StringNullableWithAggregatesFilter<"Session"> | string | null
    expires?: DateTimeNullableWithAggregatesFilter<"Session"> | Date | string | null
    accessToken?: StringWithAggregatesFilter<"Session"> | string
    userId?: BigIntNullableWithAggregatesFilter<"Session"> | bigint | number | null
    firstName?: StringNullableWithAggregatesFilter<"Session"> | string | null
    lastName?: StringNullableWithAggregatesFilter<"Session"> | string | null
    email?: StringNullableWithAggregatesFilter<"Session"> | string | null
    accountOwner?: BoolWithAggregatesFilter<"Session"> | boolean
    locale?: StringNullableWithAggregatesFilter<"Session"> | string | null
    collaborator?: BoolNullableWithAggregatesFilter<"Session"> | boolean | null
    emailVerified?: BoolNullableWithAggregatesFilter<"Session"> | boolean | null
  }

  export type ProductVisualiserWhereInput = {
    AND?: ProductVisualiserWhereInput | ProductVisualiserWhereInput[]
    OR?: ProductVisualiserWhereInput[]
    NOT?: ProductVisualiserWhereInput | ProductVisualiserWhereInput[]
    id?: IntFilter<"ProductVisualiser"> | number
    name?: StringFilter<"ProductVisualiser"> | string
    metricUnit?: StringFilter<"ProductVisualiser"> | string
    imperialUnit?: StringFilter<"ProductVisualiser"> | string
    status?: StringFilter<"ProductVisualiser"> | string
    thumbnail?: StringFilter<"ProductVisualiser"> | string
    createdAt?: DateTimeFilter<"ProductVisualiser"> | Date | string
    connectedProducts?: ConnectedProductListRelationFilter
    variants?: VariantListRelationFilter
    collectionVisualisers?: CollectionVisualisersOnProductVisualisersListRelationFilter
  }

  export type ProductVisualiserOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    metricUnit?: SortOrder
    imperialUnit?: SortOrder
    status?: SortOrder
    thumbnail?: SortOrder
    createdAt?: SortOrder
    connectedProducts?: ConnectedProductOrderByRelationAggregateInput
    variants?: VariantOrderByRelationAggregateInput
    collectionVisualisers?: CollectionVisualisersOnProductVisualisersOrderByRelationAggregateInput
  }

  export type ProductVisualiserWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: ProductVisualiserWhereInput | ProductVisualiserWhereInput[]
    OR?: ProductVisualiserWhereInput[]
    NOT?: ProductVisualiserWhereInput | ProductVisualiserWhereInput[]
    name?: StringFilter<"ProductVisualiser"> | string
    metricUnit?: StringFilter<"ProductVisualiser"> | string
    imperialUnit?: StringFilter<"ProductVisualiser"> | string
    status?: StringFilter<"ProductVisualiser"> | string
    thumbnail?: StringFilter<"ProductVisualiser"> | string
    createdAt?: DateTimeFilter<"ProductVisualiser"> | Date | string
    connectedProducts?: ConnectedProductListRelationFilter
    variants?: VariantListRelationFilter
    collectionVisualisers?: CollectionVisualisersOnProductVisualisersListRelationFilter
  }, "id">

  export type ProductVisualiserOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    metricUnit?: SortOrder
    imperialUnit?: SortOrder
    status?: SortOrder
    thumbnail?: SortOrder
    createdAt?: SortOrder
    _count?: ProductVisualiserCountOrderByAggregateInput
    _avg?: ProductVisualiserAvgOrderByAggregateInput
    _max?: ProductVisualiserMaxOrderByAggregateInput
    _min?: ProductVisualiserMinOrderByAggregateInput
    _sum?: ProductVisualiserSumOrderByAggregateInput
  }

  export type ProductVisualiserScalarWhereWithAggregatesInput = {
    AND?: ProductVisualiserScalarWhereWithAggregatesInput | ProductVisualiserScalarWhereWithAggregatesInput[]
    OR?: ProductVisualiserScalarWhereWithAggregatesInput[]
    NOT?: ProductVisualiserScalarWhereWithAggregatesInput | ProductVisualiserScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"ProductVisualiser"> | number
    name?: StringWithAggregatesFilter<"ProductVisualiser"> | string
    metricUnit?: StringWithAggregatesFilter<"ProductVisualiser"> | string
    imperialUnit?: StringWithAggregatesFilter<"ProductVisualiser"> | string
    status?: StringWithAggregatesFilter<"ProductVisualiser"> | string
    thumbnail?: StringWithAggregatesFilter<"ProductVisualiser"> | string
    createdAt?: DateTimeWithAggregatesFilter<"ProductVisualiser"> | Date | string
  }

  export type VariantWhereInput = {
    AND?: VariantWhereInput | VariantWhereInput[]
    OR?: VariantWhereInput[]
    NOT?: VariantWhereInput | VariantWhereInput[]
    id?: IntFilter<"Variant"> | number
    name?: StringFilter<"Variant"> | string
    productVisualiserId?: IntFilter<"Variant"> | number
    iconUrl?: StringNullableFilter<"Variant"> | string | null
    iconColour?: StringNullableFilter<"Variant"> | string | null
    glbFile?: StringFilter<"Variant"> | string
    usdzFile?: StringFilter<"Variant"> | string
    createdAt?: DateTimeFilter<"Variant"> | Date | string
    productVisualiser?: XOR<ProductVisualiserScalarRelationFilter, ProductVisualiserWhereInput>
  }

  export type VariantOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    productVisualiserId?: SortOrder
    iconUrl?: SortOrderInput | SortOrder
    iconColour?: SortOrderInput | SortOrder
    glbFile?: SortOrder
    usdzFile?: SortOrder
    createdAt?: SortOrder
    productVisualiser?: ProductVisualiserOrderByWithRelationInput
  }

  export type VariantWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: VariantWhereInput | VariantWhereInput[]
    OR?: VariantWhereInput[]
    NOT?: VariantWhereInput | VariantWhereInput[]
    name?: StringFilter<"Variant"> | string
    productVisualiserId?: IntFilter<"Variant"> | number
    iconUrl?: StringNullableFilter<"Variant"> | string | null
    iconColour?: StringNullableFilter<"Variant"> | string | null
    glbFile?: StringFilter<"Variant"> | string
    usdzFile?: StringFilter<"Variant"> | string
    createdAt?: DateTimeFilter<"Variant"> | Date | string
    productVisualiser?: XOR<ProductVisualiserScalarRelationFilter, ProductVisualiserWhereInput>
  }, "id">

  export type VariantOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    productVisualiserId?: SortOrder
    iconUrl?: SortOrderInput | SortOrder
    iconColour?: SortOrderInput | SortOrder
    glbFile?: SortOrder
    usdzFile?: SortOrder
    createdAt?: SortOrder
    _count?: VariantCountOrderByAggregateInput
    _avg?: VariantAvgOrderByAggregateInput
    _max?: VariantMaxOrderByAggregateInput
    _min?: VariantMinOrderByAggregateInput
    _sum?: VariantSumOrderByAggregateInput
  }

  export type VariantScalarWhereWithAggregatesInput = {
    AND?: VariantScalarWhereWithAggregatesInput | VariantScalarWhereWithAggregatesInput[]
    OR?: VariantScalarWhereWithAggregatesInput[]
    NOT?: VariantScalarWhereWithAggregatesInput | VariantScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Variant"> | number
    name?: StringWithAggregatesFilter<"Variant"> | string
    productVisualiserId?: IntWithAggregatesFilter<"Variant"> | number
    iconUrl?: StringNullableWithAggregatesFilter<"Variant"> | string | null
    iconColour?: StringNullableWithAggregatesFilter<"Variant"> | string | null
    glbFile?: StringWithAggregatesFilter<"Variant"> | string
    usdzFile?: StringWithAggregatesFilter<"Variant"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Variant"> | Date | string
  }

  export type ConnectedProductWhereInput = {
    AND?: ConnectedProductWhereInput | ConnectedProductWhereInput[]
    OR?: ConnectedProductWhereInput[]
    NOT?: ConnectedProductWhereInput | ConnectedProductWhereInput[]
    id?: StringFilter<"ConnectedProduct"> | string
    productVisualiserId?: IntFilter<"ConnectedProduct"> | number
    productVisualiser?: XOR<ProductVisualiserScalarRelationFilter, ProductVisualiserWhereInput>
  }

  export type ConnectedProductOrderByWithRelationInput = {
    id?: SortOrder
    productVisualiserId?: SortOrder
    productVisualiser?: ProductVisualiserOrderByWithRelationInput
  }

  export type ConnectedProductWhereUniqueInput = Prisma.AtLeast<{
    id_productVisualiserId?: ConnectedProductIdProductVisualiserIdCompoundUniqueInput
    AND?: ConnectedProductWhereInput | ConnectedProductWhereInput[]
    OR?: ConnectedProductWhereInput[]
    NOT?: ConnectedProductWhereInput | ConnectedProductWhereInput[]
    id?: StringFilter<"ConnectedProduct"> | string
    productVisualiserId?: IntFilter<"ConnectedProduct"> | number
    productVisualiser?: XOR<ProductVisualiserScalarRelationFilter, ProductVisualiserWhereInput>
  }, "id_productVisualiserId">

  export type ConnectedProductOrderByWithAggregationInput = {
    id?: SortOrder
    productVisualiserId?: SortOrder
    _count?: ConnectedProductCountOrderByAggregateInput
    _avg?: ConnectedProductAvgOrderByAggregateInput
    _max?: ConnectedProductMaxOrderByAggregateInput
    _min?: ConnectedProductMinOrderByAggregateInput
    _sum?: ConnectedProductSumOrderByAggregateInput
  }

  export type ConnectedProductScalarWhereWithAggregatesInput = {
    AND?: ConnectedProductScalarWhereWithAggregatesInput | ConnectedProductScalarWhereWithAggregatesInput[]
    OR?: ConnectedProductScalarWhereWithAggregatesInput[]
    NOT?: ConnectedProductScalarWhereWithAggregatesInput | ConnectedProductScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ConnectedProduct"> | string
    productVisualiserId?: IntWithAggregatesFilter<"ConnectedProduct"> | number
  }

  export type CollectionVisualiserWhereInput = {
    AND?: CollectionVisualiserWhereInput | CollectionVisualiserWhereInput[]
    OR?: CollectionVisualiserWhereInput[]
    NOT?: CollectionVisualiserWhereInput | CollectionVisualiserWhereInput[]
    id?: IntFilter<"CollectionVisualiser"> | number
    name?: StringFilter<"CollectionVisualiser"> | string
    status?: StringFilter<"CollectionVisualiser"> | string
    productVisualisers?: CollectionVisualisersOnProductVisualisersListRelationFilter
  }

  export type CollectionVisualiserOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    status?: SortOrder
    productVisualisers?: CollectionVisualisersOnProductVisualisersOrderByRelationAggregateInput
  }

  export type CollectionVisualiserWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: CollectionVisualiserWhereInput | CollectionVisualiserWhereInput[]
    OR?: CollectionVisualiserWhereInput[]
    NOT?: CollectionVisualiserWhereInput | CollectionVisualiserWhereInput[]
    name?: StringFilter<"CollectionVisualiser"> | string
    status?: StringFilter<"CollectionVisualiser"> | string
    productVisualisers?: CollectionVisualisersOnProductVisualisersListRelationFilter
  }, "id">

  export type CollectionVisualiserOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    status?: SortOrder
    _count?: CollectionVisualiserCountOrderByAggregateInput
    _avg?: CollectionVisualiserAvgOrderByAggregateInput
    _max?: CollectionVisualiserMaxOrderByAggregateInput
    _min?: CollectionVisualiserMinOrderByAggregateInput
    _sum?: CollectionVisualiserSumOrderByAggregateInput
  }

  export type CollectionVisualiserScalarWhereWithAggregatesInput = {
    AND?: CollectionVisualiserScalarWhereWithAggregatesInput | CollectionVisualiserScalarWhereWithAggregatesInput[]
    OR?: CollectionVisualiserScalarWhereWithAggregatesInput[]
    NOT?: CollectionVisualiserScalarWhereWithAggregatesInput | CollectionVisualiserScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"CollectionVisualiser"> | number
    name?: StringWithAggregatesFilter<"CollectionVisualiser"> | string
    status?: StringWithAggregatesFilter<"CollectionVisualiser"> | string
  }

  export type CollectionVisualisersOnProductVisualisersWhereInput = {
    AND?: CollectionVisualisersOnProductVisualisersWhereInput | CollectionVisualisersOnProductVisualisersWhereInput[]
    OR?: CollectionVisualisersOnProductVisualisersWhereInput[]
    NOT?: CollectionVisualisersOnProductVisualisersWhereInput | CollectionVisualisersOnProductVisualisersWhereInput[]
    productVisualiserId?: IntFilter<"CollectionVisualisersOnProductVisualisers"> | number
    collectionVisualiserId?: IntFilter<"CollectionVisualisersOnProductVisualisers"> | number
    productVisualiser?: XOR<ProductVisualiserScalarRelationFilter, ProductVisualiserWhereInput>
    collectionVisualiser?: XOR<CollectionVisualiserScalarRelationFilter, CollectionVisualiserWhereInput>
  }

  export type CollectionVisualisersOnProductVisualisersOrderByWithRelationInput = {
    productVisualiserId?: SortOrder
    collectionVisualiserId?: SortOrder
    productVisualiser?: ProductVisualiserOrderByWithRelationInput
    collectionVisualiser?: CollectionVisualiserOrderByWithRelationInput
  }

  export type CollectionVisualisersOnProductVisualisersWhereUniqueInput = Prisma.AtLeast<{
    productVisualiserId_collectionVisualiserId?: CollectionVisualisersOnProductVisualisersProductVisualiserIdCollectionVisualiserIdCompoundUniqueInput
    AND?: CollectionVisualisersOnProductVisualisersWhereInput | CollectionVisualisersOnProductVisualisersWhereInput[]
    OR?: CollectionVisualisersOnProductVisualisersWhereInput[]
    NOT?: CollectionVisualisersOnProductVisualisersWhereInput | CollectionVisualisersOnProductVisualisersWhereInput[]
    productVisualiserId?: IntFilter<"CollectionVisualisersOnProductVisualisers"> | number
    collectionVisualiserId?: IntFilter<"CollectionVisualisersOnProductVisualisers"> | number
    productVisualiser?: XOR<ProductVisualiserScalarRelationFilter, ProductVisualiserWhereInput>
    collectionVisualiser?: XOR<CollectionVisualiserScalarRelationFilter, CollectionVisualiserWhereInput>
  }, "productVisualiserId_collectionVisualiserId">

  export type CollectionVisualisersOnProductVisualisersOrderByWithAggregationInput = {
    productVisualiserId?: SortOrder
    collectionVisualiserId?: SortOrder
    _count?: CollectionVisualisersOnProductVisualisersCountOrderByAggregateInput
    _avg?: CollectionVisualisersOnProductVisualisersAvgOrderByAggregateInput
    _max?: CollectionVisualisersOnProductVisualisersMaxOrderByAggregateInput
    _min?: CollectionVisualisersOnProductVisualisersMinOrderByAggregateInput
    _sum?: CollectionVisualisersOnProductVisualisersSumOrderByAggregateInput
  }

  export type CollectionVisualisersOnProductVisualisersScalarWhereWithAggregatesInput = {
    AND?: CollectionVisualisersOnProductVisualisersScalarWhereWithAggregatesInput | CollectionVisualisersOnProductVisualisersScalarWhereWithAggregatesInput[]
    OR?: CollectionVisualisersOnProductVisualisersScalarWhereWithAggregatesInput[]
    NOT?: CollectionVisualisersOnProductVisualisersScalarWhereWithAggregatesInput | CollectionVisualisersOnProductVisualisersScalarWhereWithAggregatesInput[]
    productVisualiserId?: IntWithAggregatesFilter<"CollectionVisualisersOnProductVisualisers"> | number
    collectionVisualiserId?: IntWithAggregatesFilter<"CollectionVisualisersOnProductVisualisers"> | number
  }

  export type GeneralSettingsWhereInput = {
    AND?: GeneralSettingsWhereInput | GeneralSettingsWhereInput[]
    OR?: GeneralSettingsWhereInput[]
    NOT?: GeneralSettingsWhereInput | GeneralSettingsWhereInput[]
    id?: IntFilter<"GeneralSettings"> | number
    metricUnit?: StringFilter<"GeneralSettings"> | string
    imperialUnit?: StringFilter<"GeneralSettings"> | string
    decimalUnit?: IntFilter<"GeneralSettings"> | number
    buttonBgColor?: StringFilter<"GeneralSettings"> | string
    buttonTextColour?: StringFilter<"GeneralSettings"> | string
    displayBranding?: BoolFilter<"GeneralSettings"> | boolean
  }

  export type GeneralSettingsOrderByWithRelationInput = {
    id?: SortOrder
    metricUnit?: SortOrder
    imperialUnit?: SortOrder
    decimalUnit?: SortOrder
    buttonBgColor?: SortOrder
    buttonTextColour?: SortOrder
    displayBranding?: SortOrder
  }

  export type GeneralSettingsWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: GeneralSettingsWhereInput | GeneralSettingsWhereInput[]
    OR?: GeneralSettingsWhereInput[]
    NOT?: GeneralSettingsWhereInput | GeneralSettingsWhereInput[]
    metricUnit?: StringFilter<"GeneralSettings"> | string
    imperialUnit?: StringFilter<"GeneralSettings"> | string
    decimalUnit?: IntFilter<"GeneralSettings"> | number
    buttonBgColor?: StringFilter<"GeneralSettings"> | string
    buttonTextColour?: StringFilter<"GeneralSettings"> | string
    displayBranding?: BoolFilter<"GeneralSettings"> | boolean
  }, "id">

  export type GeneralSettingsOrderByWithAggregationInput = {
    id?: SortOrder
    metricUnit?: SortOrder
    imperialUnit?: SortOrder
    decimalUnit?: SortOrder
    buttonBgColor?: SortOrder
    buttonTextColour?: SortOrder
    displayBranding?: SortOrder
    _count?: GeneralSettingsCountOrderByAggregateInput
    _avg?: GeneralSettingsAvgOrderByAggregateInput
    _max?: GeneralSettingsMaxOrderByAggregateInput
    _min?: GeneralSettingsMinOrderByAggregateInput
    _sum?: GeneralSettingsSumOrderByAggregateInput
  }

  export type GeneralSettingsScalarWhereWithAggregatesInput = {
    AND?: GeneralSettingsScalarWhereWithAggregatesInput | GeneralSettingsScalarWhereWithAggregatesInput[]
    OR?: GeneralSettingsScalarWhereWithAggregatesInput[]
    NOT?: GeneralSettingsScalarWhereWithAggregatesInput | GeneralSettingsScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"GeneralSettings"> | number
    metricUnit?: StringWithAggregatesFilter<"GeneralSettings"> | string
    imperialUnit?: StringWithAggregatesFilter<"GeneralSettings"> | string
    decimalUnit?: IntWithAggregatesFilter<"GeneralSettings"> | number
    buttonBgColor?: StringWithAggregatesFilter<"GeneralSettings"> | string
    buttonTextColour?: StringWithAggregatesFilter<"GeneralSettings"> | string
    displayBranding?: BoolWithAggregatesFilter<"GeneralSettings"> | boolean
  }

  export type SessionCreateInput = {
    id: string
    shop: string
    state: string
    isOnline?: boolean
    scope?: string | null
    expires?: Date | string | null
    accessToken: string
    userId?: bigint | number | null
    firstName?: string | null
    lastName?: string | null
    email?: string | null
    accountOwner?: boolean
    locale?: string | null
    collaborator?: boolean | null
    emailVerified?: boolean | null
  }

  export type SessionUncheckedCreateInput = {
    id: string
    shop: string
    state: string
    isOnline?: boolean
    scope?: string | null
    expires?: Date | string | null
    accessToken: string
    userId?: bigint | number | null
    firstName?: string | null
    lastName?: string | null
    email?: string | null
    accountOwner?: boolean
    locale?: string | null
    collaborator?: boolean | null
    emailVerified?: boolean | null
  }

  export type SessionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    shop?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    isOnline?: BoolFieldUpdateOperationsInput | boolean
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    expires?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accessToken?: StringFieldUpdateOperationsInput | string
    userId?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    accountOwner?: BoolFieldUpdateOperationsInput | boolean
    locale?: NullableStringFieldUpdateOperationsInput | string | null
    collaborator?: NullableBoolFieldUpdateOperationsInput | boolean | null
    emailVerified?: NullableBoolFieldUpdateOperationsInput | boolean | null
  }

  export type SessionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    shop?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    isOnline?: BoolFieldUpdateOperationsInput | boolean
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    expires?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accessToken?: StringFieldUpdateOperationsInput | string
    userId?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    accountOwner?: BoolFieldUpdateOperationsInput | boolean
    locale?: NullableStringFieldUpdateOperationsInput | string | null
    collaborator?: NullableBoolFieldUpdateOperationsInput | boolean | null
    emailVerified?: NullableBoolFieldUpdateOperationsInput | boolean | null
  }

  export type SessionCreateManyInput = {
    id: string
    shop: string
    state: string
    isOnline?: boolean
    scope?: string | null
    expires?: Date | string | null
    accessToken: string
    userId?: bigint | number | null
    firstName?: string | null
    lastName?: string | null
    email?: string | null
    accountOwner?: boolean
    locale?: string | null
    collaborator?: boolean | null
    emailVerified?: boolean | null
  }

  export type SessionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    shop?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    isOnline?: BoolFieldUpdateOperationsInput | boolean
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    expires?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accessToken?: StringFieldUpdateOperationsInput | string
    userId?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    accountOwner?: BoolFieldUpdateOperationsInput | boolean
    locale?: NullableStringFieldUpdateOperationsInput | string | null
    collaborator?: NullableBoolFieldUpdateOperationsInput | boolean | null
    emailVerified?: NullableBoolFieldUpdateOperationsInput | boolean | null
  }

  export type SessionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    shop?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    isOnline?: BoolFieldUpdateOperationsInput | boolean
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    expires?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accessToken?: StringFieldUpdateOperationsInput | string
    userId?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    accountOwner?: BoolFieldUpdateOperationsInput | boolean
    locale?: NullableStringFieldUpdateOperationsInput | string | null
    collaborator?: NullableBoolFieldUpdateOperationsInput | boolean | null
    emailVerified?: NullableBoolFieldUpdateOperationsInput | boolean | null
  }

  export type ProductVisualiserCreateInput = {
    name: string
    metricUnit: string
    imperialUnit: string
    status: string
    thumbnail: string
    createdAt?: Date | string
    connectedProducts?: ConnectedProductCreateNestedManyWithoutProductVisualiserInput
    variants?: VariantCreateNestedManyWithoutProductVisualiserInput
    collectionVisualisers?: CollectionVisualisersOnProductVisualisersCreateNestedManyWithoutProductVisualiserInput
  }

  export type ProductVisualiserUncheckedCreateInput = {
    id?: number
    name: string
    metricUnit: string
    imperialUnit: string
    status: string
    thumbnail: string
    createdAt?: Date | string
    connectedProducts?: ConnectedProductUncheckedCreateNestedManyWithoutProductVisualiserInput
    variants?: VariantUncheckedCreateNestedManyWithoutProductVisualiserInput
    collectionVisualisers?: CollectionVisualisersOnProductVisualisersUncheckedCreateNestedManyWithoutProductVisualiserInput
  }

  export type ProductVisualiserUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    metricUnit?: StringFieldUpdateOperationsInput | string
    imperialUnit?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    thumbnail?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    connectedProducts?: ConnectedProductUpdateManyWithoutProductVisualiserNestedInput
    variants?: VariantUpdateManyWithoutProductVisualiserNestedInput
    collectionVisualisers?: CollectionVisualisersOnProductVisualisersUpdateManyWithoutProductVisualiserNestedInput
  }

  export type ProductVisualiserUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    metricUnit?: StringFieldUpdateOperationsInput | string
    imperialUnit?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    thumbnail?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    connectedProducts?: ConnectedProductUncheckedUpdateManyWithoutProductVisualiserNestedInput
    variants?: VariantUncheckedUpdateManyWithoutProductVisualiserNestedInput
    collectionVisualisers?: CollectionVisualisersOnProductVisualisersUncheckedUpdateManyWithoutProductVisualiserNestedInput
  }

  export type ProductVisualiserCreateManyInput = {
    id?: number
    name: string
    metricUnit: string
    imperialUnit: string
    status: string
    thumbnail: string
    createdAt?: Date | string
  }

  export type ProductVisualiserUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    metricUnit?: StringFieldUpdateOperationsInput | string
    imperialUnit?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    thumbnail?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductVisualiserUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    metricUnit?: StringFieldUpdateOperationsInput | string
    imperialUnit?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    thumbnail?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VariantCreateInput = {
    name: string
    iconUrl?: string | null
    iconColour?: string | null
    glbFile: string
    usdzFile: string
    createdAt?: Date | string
    productVisualiser: ProductVisualiserCreateNestedOneWithoutVariantsInput
  }

  export type VariantUncheckedCreateInput = {
    id?: number
    name: string
    productVisualiserId: number
    iconUrl?: string | null
    iconColour?: string | null
    glbFile: string
    usdzFile: string
    createdAt?: Date | string
  }

  export type VariantUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    iconUrl?: NullableStringFieldUpdateOperationsInput | string | null
    iconColour?: NullableStringFieldUpdateOperationsInput | string | null
    glbFile?: StringFieldUpdateOperationsInput | string
    usdzFile?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    productVisualiser?: ProductVisualiserUpdateOneRequiredWithoutVariantsNestedInput
  }

  export type VariantUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    productVisualiserId?: IntFieldUpdateOperationsInput | number
    iconUrl?: NullableStringFieldUpdateOperationsInput | string | null
    iconColour?: NullableStringFieldUpdateOperationsInput | string | null
    glbFile?: StringFieldUpdateOperationsInput | string
    usdzFile?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VariantCreateManyInput = {
    id?: number
    name: string
    productVisualiserId: number
    iconUrl?: string | null
    iconColour?: string | null
    glbFile: string
    usdzFile: string
    createdAt?: Date | string
  }

  export type VariantUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    iconUrl?: NullableStringFieldUpdateOperationsInput | string | null
    iconColour?: NullableStringFieldUpdateOperationsInput | string | null
    glbFile?: StringFieldUpdateOperationsInput | string
    usdzFile?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VariantUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    productVisualiserId?: IntFieldUpdateOperationsInput | number
    iconUrl?: NullableStringFieldUpdateOperationsInput | string | null
    iconColour?: NullableStringFieldUpdateOperationsInput | string | null
    glbFile?: StringFieldUpdateOperationsInput | string
    usdzFile?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ConnectedProductCreateInput = {
    id: string
    productVisualiser: ProductVisualiserCreateNestedOneWithoutConnectedProductsInput
  }

  export type ConnectedProductUncheckedCreateInput = {
    id: string
    productVisualiserId: number
  }

  export type ConnectedProductUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    productVisualiser?: ProductVisualiserUpdateOneRequiredWithoutConnectedProductsNestedInput
  }

  export type ConnectedProductUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    productVisualiserId?: IntFieldUpdateOperationsInput | number
  }

  export type ConnectedProductCreateManyInput = {
    id: string
    productVisualiserId: number
  }

  export type ConnectedProductUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
  }

  export type ConnectedProductUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    productVisualiserId?: IntFieldUpdateOperationsInput | number
  }

  export type CollectionVisualiserCreateInput = {
    name: string
    status: string
    productVisualisers?: CollectionVisualisersOnProductVisualisersCreateNestedManyWithoutCollectionVisualiserInput
  }

  export type CollectionVisualiserUncheckedCreateInput = {
    id?: number
    name: string
    status: string
    productVisualisers?: CollectionVisualisersOnProductVisualisersUncheckedCreateNestedManyWithoutCollectionVisualiserInput
  }

  export type CollectionVisualiserUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    productVisualisers?: CollectionVisualisersOnProductVisualisersUpdateManyWithoutCollectionVisualiserNestedInput
  }

  export type CollectionVisualiserUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    productVisualisers?: CollectionVisualisersOnProductVisualisersUncheckedUpdateManyWithoutCollectionVisualiserNestedInput
  }

  export type CollectionVisualiserCreateManyInput = {
    id?: number
    name: string
    status: string
  }

  export type CollectionVisualiserUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type CollectionVisualiserUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type CollectionVisualisersOnProductVisualisersCreateInput = {
    productVisualiser: ProductVisualiserCreateNestedOneWithoutCollectionVisualisersInput
    collectionVisualiser: CollectionVisualiserCreateNestedOneWithoutProductVisualisersInput
  }

  export type CollectionVisualisersOnProductVisualisersUncheckedCreateInput = {
    productVisualiserId: number
    collectionVisualiserId: number
  }

  export type CollectionVisualisersOnProductVisualisersUpdateInput = {
    productVisualiser?: ProductVisualiserUpdateOneRequiredWithoutCollectionVisualisersNestedInput
    collectionVisualiser?: CollectionVisualiserUpdateOneRequiredWithoutProductVisualisersNestedInput
  }

  export type CollectionVisualisersOnProductVisualisersUncheckedUpdateInput = {
    productVisualiserId?: IntFieldUpdateOperationsInput | number
    collectionVisualiserId?: IntFieldUpdateOperationsInput | number
  }

  export type CollectionVisualisersOnProductVisualisersCreateManyInput = {
    productVisualiserId: number
    collectionVisualiserId: number
  }

  export type CollectionVisualisersOnProductVisualisersUpdateManyMutationInput = {

  }

  export type CollectionVisualisersOnProductVisualisersUncheckedUpdateManyInput = {
    productVisualiserId?: IntFieldUpdateOperationsInput | number
    collectionVisualiserId?: IntFieldUpdateOperationsInput | number
  }

  export type GeneralSettingsCreateInput = {
    metricUnit: string
    imperialUnit: string
    decimalUnit: number
    buttonBgColor: string
    buttonTextColour: string
    displayBranding: boolean
  }

  export type GeneralSettingsUncheckedCreateInput = {
    id?: number
    metricUnit: string
    imperialUnit: string
    decimalUnit: number
    buttonBgColor: string
    buttonTextColour: string
    displayBranding: boolean
  }

  export type GeneralSettingsUpdateInput = {
    metricUnit?: StringFieldUpdateOperationsInput | string
    imperialUnit?: StringFieldUpdateOperationsInput | string
    decimalUnit?: IntFieldUpdateOperationsInput | number
    buttonBgColor?: StringFieldUpdateOperationsInput | string
    buttonTextColour?: StringFieldUpdateOperationsInput | string
    displayBranding?: BoolFieldUpdateOperationsInput | boolean
  }

  export type GeneralSettingsUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    metricUnit?: StringFieldUpdateOperationsInput | string
    imperialUnit?: StringFieldUpdateOperationsInput | string
    decimalUnit?: IntFieldUpdateOperationsInput | number
    buttonBgColor?: StringFieldUpdateOperationsInput | string
    buttonTextColour?: StringFieldUpdateOperationsInput | string
    displayBranding?: BoolFieldUpdateOperationsInput | boolean
  }

  export type GeneralSettingsCreateManyInput = {
    id?: number
    metricUnit: string
    imperialUnit: string
    decimalUnit: number
    buttonBgColor: string
    buttonTextColour: string
    displayBranding: boolean
  }

  export type GeneralSettingsUpdateManyMutationInput = {
    metricUnit?: StringFieldUpdateOperationsInput | string
    imperialUnit?: StringFieldUpdateOperationsInput | string
    decimalUnit?: IntFieldUpdateOperationsInput | number
    buttonBgColor?: StringFieldUpdateOperationsInput | string
    buttonTextColour?: StringFieldUpdateOperationsInput | string
    displayBranding?: BoolFieldUpdateOperationsInput | boolean
  }

  export type GeneralSettingsUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    metricUnit?: StringFieldUpdateOperationsInput | string
    imperialUnit?: StringFieldUpdateOperationsInput | string
    decimalUnit?: IntFieldUpdateOperationsInput | number
    buttonBgColor?: StringFieldUpdateOperationsInput | string
    buttonTextColour?: StringFieldUpdateOperationsInput | string
    displayBranding?: BoolFieldUpdateOperationsInput | boolean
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

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type BigIntNullableFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | null
    notIn?: bigint[] | number[] | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableFilter<$PrismaModel> | bigint | number | null
  }

  export type BoolNullableFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableFilter<$PrismaModel> | boolean | null
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type SessionCountOrderByAggregateInput = {
    id?: SortOrder
    shop?: SortOrder
    state?: SortOrder
    isOnline?: SortOrder
    scope?: SortOrder
    expires?: SortOrder
    accessToken?: SortOrder
    userId?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    email?: SortOrder
    accountOwner?: SortOrder
    locale?: SortOrder
    collaborator?: SortOrder
    emailVerified?: SortOrder
  }

  export type SessionAvgOrderByAggregateInput = {
    userId?: SortOrder
  }

  export type SessionMaxOrderByAggregateInput = {
    id?: SortOrder
    shop?: SortOrder
    state?: SortOrder
    isOnline?: SortOrder
    scope?: SortOrder
    expires?: SortOrder
    accessToken?: SortOrder
    userId?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    email?: SortOrder
    accountOwner?: SortOrder
    locale?: SortOrder
    collaborator?: SortOrder
    emailVerified?: SortOrder
  }

  export type SessionMinOrderByAggregateInput = {
    id?: SortOrder
    shop?: SortOrder
    state?: SortOrder
    isOnline?: SortOrder
    scope?: SortOrder
    expires?: SortOrder
    accessToken?: SortOrder
    userId?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    email?: SortOrder
    accountOwner?: SortOrder
    locale?: SortOrder
    collaborator?: SortOrder
    emailVerified?: SortOrder
  }

  export type SessionSumOrderByAggregateInput = {
    userId?: SortOrder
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

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type BigIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | null
    notIn?: bigint[] | number[] | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableWithAggregatesFilter<$PrismaModel> | bigint | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedBigIntNullableFilter<$PrismaModel>
    _min?: NestedBigIntNullableFilter<$PrismaModel>
    _max?: NestedBigIntNullableFilter<$PrismaModel>
  }

  export type BoolNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableWithAggregatesFilter<$PrismaModel> | boolean | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedBoolNullableFilter<$PrismaModel>
    _max?: NestedBoolNullableFilter<$PrismaModel>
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

  export type ConnectedProductListRelationFilter = {
    every?: ConnectedProductWhereInput
    some?: ConnectedProductWhereInput
    none?: ConnectedProductWhereInput
  }

  export type VariantListRelationFilter = {
    every?: VariantWhereInput
    some?: VariantWhereInput
    none?: VariantWhereInput
  }

  export type CollectionVisualisersOnProductVisualisersListRelationFilter = {
    every?: CollectionVisualisersOnProductVisualisersWhereInput
    some?: CollectionVisualisersOnProductVisualisersWhereInput
    none?: CollectionVisualisersOnProductVisualisersWhereInput
  }

  export type ConnectedProductOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type VariantOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CollectionVisualisersOnProductVisualisersOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProductVisualiserCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    metricUnit?: SortOrder
    imperialUnit?: SortOrder
    status?: SortOrder
    thumbnail?: SortOrder
    createdAt?: SortOrder
  }

  export type ProductVisualiserAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type ProductVisualiserMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    metricUnit?: SortOrder
    imperialUnit?: SortOrder
    status?: SortOrder
    thumbnail?: SortOrder
    createdAt?: SortOrder
  }

  export type ProductVisualiserMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    metricUnit?: SortOrder
    imperialUnit?: SortOrder
    status?: SortOrder
    thumbnail?: SortOrder
    createdAt?: SortOrder
  }

  export type ProductVisualiserSumOrderByAggregateInput = {
    id?: SortOrder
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

  export type ProductVisualiserScalarRelationFilter = {
    is?: ProductVisualiserWhereInput
    isNot?: ProductVisualiserWhereInput
  }

  export type VariantCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    productVisualiserId?: SortOrder
    iconUrl?: SortOrder
    iconColour?: SortOrder
    glbFile?: SortOrder
    usdzFile?: SortOrder
    createdAt?: SortOrder
  }

  export type VariantAvgOrderByAggregateInput = {
    id?: SortOrder
    productVisualiserId?: SortOrder
  }

  export type VariantMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    productVisualiserId?: SortOrder
    iconUrl?: SortOrder
    iconColour?: SortOrder
    glbFile?: SortOrder
    usdzFile?: SortOrder
    createdAt?: SortOrder
  }

  export type VariantMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    productVisualiserId?: SortOrder
    iconUrl?: SortOrder
    iconColour?: SortOrder
    glbFile?: SortOrder
    usdzFile?: SortOrder
    createdAt?: SortOrder
  }

  export type VariantSumOrderByAggregateInput = {
    id?: SortOrder
    productVisualiserId?: SortOrder
  }

  export type ConnectedProductIdProductVisualiserIdCompoundUniqueInput = {
    id: string
    productVisualiserId: number
  }

  export type ConnectedProductCountOrderByAggregateInput = {
    id?: SortOrder
    productVisualiserId?: SortOrder
  }

  export type ConnectedProductAvgOrderByAggregateInput = {
    productVisualiserId?: SortOrder
  }

  export type ConnectedProductMaxOrderByAggregateInput = {
    id?: SortOrder
    productVisualiserId?: SortOrder
  }

  export type ConnectedProductMinOrderByAggregateInput = {
    id?: SortOrder
    productVisualiserId?: SortOrder
  }

  export type ConnectedProductSumOrderByAggregateInput = {
    productVisualiserId?: SortOrder
  }

  export type CollectionVisualiserCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    status?: SortOrder
  }

  export type CollectionVisualiserAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type CollectionVisualiserMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    status?: SortOrder
  }

  export type CollectionVisualiserMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    status?: SortOrder
  }

  export type CollectionVisualiserSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type CollectionVisualiserScalarRelationFilter = {
    is?: CollectionVisualiserWhereInput
    isNot?: CollectionVisualiserWhereInput
  }

  export type CollectionVisualisersOnProductVisualisersProductVisualiserIdCollectionVisualiserIdCompoundUniqueInput = {
    productVisualiserId: number
    collectionVisualiserId: number
  }

  export type CollectionVisualisersOnProductVisualisersCountOrderByAggregateInput = {
    productVisualiserId?: SortOrder
    collectionVisualiserId?: SortOrder
  }

  export type CollectionVisualisersOnProductVisualisersAvgOrderByAggregateInput = {
    productVisualiserId?: SortOrder
    collectionVisualiserId?: SortOrder
  }

  export type CollectionVisualisersOnProductVisualisersMaxOrderByAggregateInput = {
    productVisualiserId?: SortOrder
    collectionVisualiserId?: SortOrder
  }

  export type CollectionVisualisersOnProductVisualisersMinOrderByAggregateInput = {
    productVisualiserId?: SortOrder
    collectionVisualiserId?: SortOrder
  }

  export type CollectionVisualisersOnProductVisualisersSumOrderByAggregateInput = {
    productVisualiserId?: SortOrder
    collectionVisualiserId?: SortOrder
  }

  export type GeneralSettingsCountOrderByAggregateInput = {
    id?: SortOrder
    metricUnit?: SortOrder
    imperialUnit?: SortOrder
    decimalUnit?: SortOrder
    buttonBgColor?: SortOrder
    buttonTextColour?: SortOrder
    displayBranding?: SortOrder
  }

  export type GeneralSettingsAvgOrderByAggregateInput = {
    id?: SortOrder
    decimalUnit?: SortOrder
  }

  export type GeneralSettingsMaxOrderByAggregateInput = {
    id?: SortOrder
    metricUnit?: SortOrder
    imperialUnit?: SortOrder
    decimalUnit?: SortOrder
    buttonBgColor?: SortOrder
    buttonTextColour?: SortOrder
    displayBranding?: SortOrder
  }

  export type GeneralSettingsMinOrderByAggregateInput = {
    id?: SortOrder
    metricUnit?: SortOrder
    imperialUnit?: SortOrder
    decimalUnit?: SortOrder
    buttonBgColor?: SortOrder
    buttonTextColour?: SortOrder
    displayBranding?: SortOrder
  }

  export type GeneralSettingsSumOrderByAggregateInput = {
    id?: SortOrder
    decimalUnit?: SortOrder
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type NullableBigIntFieldUpdateOperationsInput = {
    set?: bigint | number | null
    increment?: bigint | number
    decrement?: bigint | number
    multiply?: bigint | number
    divide?: bigint | number
  }

  export type NullableBoolFieldUpdateOperationsInput = {
    set?: boolean | null
  }

  export type ConnectedProductCreateNestedManyWithoutProductVisualiserInput = {
    create?: XOR<ConnectedProductCreateWithoutProductVisualiserInput, ConnectedProductUncheckedCreateWithoutProductVisualiserInput> | ConnectedProductCreateWithoutProductVisualiserInput[] | ConnectedProductUncheckedCreateWithoutProductVisualiserInput[]
    connectOrCreate?: ConnectedProductCreateOrConnectWithoutProductVisualiserInput | ConnectedProductCreateOrConnectWithoutProductVisualiserInput[]
    createMany?: ConnectedProductCreateManyProductVisualiserInputEnvelope
    connect?: ConnectedProductWhereUniqueInput | ConnectedProductWhereUniqueInput[]
  }

  export type VariantCreateNestedManyWithoutProductVisualiserInput = {
    create?: XOR<VariantCreateWithoutProductVisualiserInput, VariantUncheckedCreateWithoutProductVisualiserInput> | VariantCreateWithoutProductVisualiserInput[] | VariantUncheckedCreateWithoutProductVisualiserInput[]
    connectOrCreate?: VariantCreateOrConnectWithoutProductVisualiserInput | VariantCreateOrConnectWithoutProductVisualiserInput[]
    createMany?: VariantCreateManyProductVisualiserInputEnvelope
    connect?: VariantWhereUniqueInput | VariantWhereUniqueInput[]
  }

  export type CollectionVisualisersOnProductVisualisersCreateNestedManyWithoutProductVisualiserInput = {
    create?: XOR<CollectionVisualisersOnProductVisualisersCreateWithoutProductVisualiserInput, CollectionVisualisersOnProductVisualisersUncheckedCreateWithoutProductVisualiserInput> | CollectionVisualisersOnProductVisualisersCreateWithoutProductVisualiserInput[] | CollectionVisualisersOnProductVisualisersUncheckedCreateWithoutProductVisualiserInput[]
    connectOrCreate?: CollectionVisualisersOnProductVisualisersCreateOrConnectWithoutProductVisualiserInput | CollectionVisualisersOnProductVisualisersCreateOrConnectWithoutProductVisualiserInput[]
    createMany?: CollectionVisualisersOnProductVisualisersCreateManyProductVisualiserInputEnvelope
    connect?: CollectionVisualisersOnProductVisualisersWhereUniqueInput | CollectionVisualisersOnProductVisualisersWhereUniqueInput[]
  }

  export type ConnectedProductUncheckedCreateNestedManyWithoutProductVisualiserInput = {
    create?: XOR<ConnectedProductCreateWithoutProductVisualiserInput, ConnectedProductUncheckedCreateWithoutProductVisualiserInput> | ConnectedProductCreateWithoutProductVisualiserInput[] | ConnectedProductUncheckedCreateWithoutProductVisualiserInput[]
    connectOrCreate?: ConnectedProductCreateOrConnectWithoutProductVisualiserInput | ConnectedProductCreateOrConnectWithoutProductVisualiserInput[]
    createMany?: ConnectedProductCreateManyProductVisualiserInputEnvelope
    connect?: ConnectedProductWhereUniqueInput | ConnectedProductWhereUniqueInput[]
  }

  export type VariantUncheckedCreateNestedManyWithoutProductVisualiserInput = {
    create?: XOR<VariantCreateWithoutProductVisualiserInput, VariantUncheckedCreateWithoutProductVisualiserInput> | VariantCreateWithoutProductVisualiserInput[] | VariantUncheckedCreateWithoutProductVisualiserInput[]
    connectOrCreate?: VariantCreateOrConnectWithoutProductVisualiserInput | VariantCreateOrConnectWithoutProductVisualiserInput[]
    createMany?: VariantCreateManyProductVisualiserInputEnvelope
    connect?: VariantWhereUniqueInput | VariantWhereUniqueInput[]
  }

  export type CollectionVisualisersOnProductVisualisersUncheckedCreateNestedManyWithoutProductVisualiserInput = {
    create?: XOR<CollectionVisualisersOnProductVisualisersCreateWithoutProductVisualiserInput, CollectionVisualisersOnProductVisualisersUncheckedCreateWithoutProductVisualiserInput> | CollectionVisualisersOnProductVisualisersCreateWithoutProductVisualiserInput[] | CollectionVisualisersOnProductVisualisersUncheckedCreateWithoutProductVisualiserInput[]
    connectOrCreate?: CollectionVisualisersOnProductVisualisersCreateOrConnectWithoutProductVisualiserInput | CollectionVisualisersOnProductVisualisersCreateOrConnectWithoutProductVisualiserInput[]
    createMany?: CollectionVisualisersOnProductVisualisersCreateManyProductVisualiserInputEnvelope
    connect?: CollectionVisualisersOnProductVisualisersWhereUniqueInput | CollectionVisualisersOnProductVisualisersWhereUniqueInput[]
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type ConnectedProductUpdateManyWithoutProductVisualiserNestedInput = {
    create?: XOR<ConnectedProductCreateWithoutProductVisualiserInput, ConnectedProductUncheckedCreateWithoutProductVisualiserInput> | ConnectedProductCreateWithoutProductVisualiserInput[] | ConnectedProductUncheckedCreateWithoutProductVisualiserInput[]
    connectOrCreate?: ConnectedProductCreateOrConnectWithoutProductVisualiserInput | ConnectedProductCreateOrConnectWithoutProductVisualiserInput[]
    upsert?: ConnectedProductUpsertWithWhereUniqueWithoutProductVisualiserInput | ConnectedProductUpsertWithWhereUniqueWithoutProductVisualiserInput[]
    createMany?: ConnectedProductCreateManyProductVisualiserInputEnvelope
    set?: ConnectedProductWhereUniqueInput | ConnectedProductWhereUniqueInput[]
    disconnect?: ConnectedProductWhereUniqueInput | ConnectedProductWhereUniqueInput[]
    delete?: ConnectedProductWhereUniqueInput | ConnectedProductWhereUniqueInput[]
    connect?: ConnectedProductWhereUniqueInput | ConnectedProductWhereUniqueInput[]
    update?: ConnectedProductUpdateWithWhereUniqueWithoutProductVisualiserInput | ConnectedProductUpdateWithWhereUniqueWithoutProductVisualiserInput[]
    updateMany?: ConnectedProductUpdateManyWithWhereWithoutProductVisualiserInput | ConnectedProductUpdateManyWithWhereWithoutProductVisualiserInput[]
    deleteMany?: ConnectedProductScalarWhereInput | ConnectedProductScalarWhereInput[]
  }

  export type VariantUpdateManyWithoutProductVisualiserNestedInput = {
    create?: XOR<VariantCreateWithoutProductVisualiserInput, VariantUncheckedCreateWithoutProductVisualiserInput> | VariantCreateWithoutProductVisualiserInput[] | VariantUncheckedCreateWithoutProductVisualiserInput[]
    connectOrCreate?: VariantCreateOrConnectWithoutProductVisualiserInput | VariantCreateOrConnectWithoutProductVisualiserInput[]
    upsert?: VariantUpsertWithWhereUniqueWithoutProductVisualiserInput | VariantUpsertWithWhereUniqueWithoutProductVisualiserInput[]
    createMany?: VariantCreateManyProductVisualiserInputEnvelope
    set?: VariantWhereUniqueInput | VariantWhereUniqueInput[]
    disconnect?: VariantWhereUniqueInput | VariantWhereUniqueInput[]
    delete?: VariantWhereUniqueInput | VariantWhereUniqueInput[]
    connect?: VariantWhereUniqueInput | VariantWhereUniqueInput[]
    update?: VariantUpdateWithWhereUniqueWithoutProductVisualiserInput | VariantUpdateWithWhereUniqueWithoutProductVisualiserInput[]
    updateMany?: VariantUpdateManyWithWhereWithoutProductVisualiserInput | VariantUpdateManyWithWhereWithoutProductVisualiserInput[]
    deleteMany?: VariantScalarWhereInput | VariantScalarWhereInput[]
  }

  export type CollectionVisualisersOnProductVisualisersUpdateManyWithoutProductVisualiserNestedInput = {
    create?: XOR<CollectionVisualisersOnProductVisualisersCreateWithoutProductVisualiserInput, CollectionVisualisersOnProductVisualisersUncheckedCreateWithoutProductVisualiserInput> | CollectionVisualisersOnProductVisualisersCreateWithoutProductVisualiserInput[] | CollectionVisualisersOnProductVisualisersUncheckedCreateWithoutProductVisualiserInput[]
    connectOrCreate?: CollectionVisualisersOnProductVisualisersCreateOrConnectWithoutProductVisualiserInput | CollectionVisualisersOnProductVisualisersCreateOrConnectWithoutProductVisualiserInput[]
    upsert?: CollectionVisualisersOnProductVisualisersUpsertWithWhereUniqueWithoutProductVisualiserInput | CollectionVisualisersOnProductVisualisersUpsertWithWhereUniqueWithoutProductVisualiserInput[]
    createMany?: CollectionVisualisersOnProductVisualisersCreateManyProductVisualiserInputEnvelope
    set?: CollectionVisualisersOnProductVisualisersWhereUniqueInput | CollectionVisualisersOnProductVisualisersWhereUniqueInput[]
    disconnect?: CollectionVisualisersOnProductVisualisersWhereUniqueInput | CollectionVisualisersOnProductVisualisersWhereUniqueInput[]
    delete?: CollectionVisualisersOnProductVisualisersWhereUniqueInput | CollectionVisualisersOnProductVisualisersWhereUniqueInput[]
    connect?: CollectionVisualisersOnProductVisualisersWhereUniqueInput | CollectionVisualisersOnProductVisualisersWhereUniqueInput[]
    update?: CollectionVisualisersOnProductVisualisersUpdateWithWhereUniqueWithoutProductVisualiserInput | CollectionVisualisersOnProductVisualisersUpdateWithWhereUniqueWithoutProductVisualiserInput[]
    updateMany?: CollectionVisualisersOnProductVisualisersUpdateManyWithWhereWithoutProductVisualiserInput | CollectionVisualisersOnProductVisualisersUpdateManyWithWhereWithoutProductVisualiserInput[]
    deleteMany?: CollectionVisualisersOnProductVisualisersScalarWhereInput | CollectionVisualisersOnProductVisualisersScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type ConnectedProductUncheckedUpdateManyWithoutProductVisualiserNestedInput = {
    create?: XOR<ConnectedProductCreateWithoutProductVisualiserInput, ConnectedProductUncheckedCreateWithoutProductVisualiserInput> | ConnectedProductCreateWithoutProductVisualiserInput[] | ConnectedProductUncheckedCreateWithoutProductVisualiserInput[]
    connectOrCreate?: ConnectedProductCreateOrConnectWithoutProductVisualiserInput | ConnectedProductCreateOrConnectWithoutProductVisualiserInput[]
    upsert?: ConnectedProductUpsertWithWhereUniqueWithoutProductVisualiserInput | ConnectedProductUpsertWithWhereUniqueWithoutProductVisualiserInput[]
    createMany?: ConnectedProductCreateManyProductVisualiserInputEnvelope
    set?: ConnectedProductWhereUniqueInput | ConnectedProductWhereUniqueInput[]
    disconnect?: ConnectedProductWhereUniqueInput | ConnectedProductWhereUniqueInput[]
    delete?: ConnectedProductWhereUniqueInput | ConnectedProductWhereUniqueInput[]
    connect?: ConnectedProductWhereUniqueInput | ConnectedProductWhereUniqueInput[]
    update?: ConnectedProductUpdateWithWhereUniqueWithoutProductVisualiserInput | ConnectedProductUpdateWithWhereUniqueWithoutProductVisualiserInput[]
    updateMany?: ConnectedProductUpdateManyWithWhereWithoutProductVisualiserInput | ConnectedProductUpdateManyWithWhereWithoutProductVisualiserInput[]
    deleteMany?: ConnectedProductScalarWhereInput | ConnectedProductScalarWhereInput[]
  }

  export type VariantUncheckedUpdateManyWithoutProductVisualiserNestedInput = {
    create?: XOR<VariantCreateWithoutProductVisualiserInput, VariantUncheckedCreateWithoutProductVisualiserInput> | VariantCreateWithoutProductVisualiserInput[] | VariantUncheckedCreateWithoutProductVisualiserInput[]
    connectOrCreate?: VariantCreateOrConnectWithoutProductVisualiserInput | VariantCreateOrConnectWithoutProductVisualiserInput[]
    upsert?: VariantUpsertWithWhereUniqueWithoutProductVisualiserInput | VariantUpsertWithWhereUniqueWithoutProductVisualiserInput[]
    createMany?: VariantCreateManyProductVisualiserInputEnvelope
    set?: VariantWhereUniqueInput | VariantWhereUniqueInput[]
    disconnect?: VariantWhereUniqueInput | VariantWhereUniqueInput[]
    delete?: VariantWhereUniqueInput | VariantWhereUniqueInput[]
    connect?: VariantWhereUniqueInput | VariantWhereUniqueInput[]
    update?: VariantUpdateWithWhereUniqueWithoutProductVisualiserInput | VariantUpdateWithWhereUniqueWithoutProductVisualiserInput[]
    updateMany?: VariantUpdateManyWithWhereWithoutProductVisualiserInput | VariantUpdateManyWithWhereWithoutProductVisualiserInput[]
    deleteMany?: VariantScalarWhereInput | VariantScalarWhereInput[]
  }

  export type CollectionVisualisersOnProductVisualisersUncheckedUpdateManyWithoutProductVisualiserNestedInput = {
    create?: XOR<CollectionVisualisersOnProductVisualisersCreateWithoutProductVisualiserInput, CollectionVisualisersOnProductVisualisersUncheckedCreateWithoutProductVisualiserInput> | CollectionVisualisersOnProductVisualisersCreateWithoutProductVisualiserInput[] | CollectionVisualisersOnProductVisualisersUncheckedCreateWithoutProductVisualiserInput[]
    connectOrCreate?: CollectionVisualisersOnProductVisualisersCreateOrConnectWithoutProductVisualiserInput | CollectionVisualisersOnProductVisualisersCreateOrConnectWithoutProductVisualiserInput[]
    upsert?: CollectionVisualisersOnProductVisualisersUpsertWithWhereUniqueWithoutProductVisualiserInput | CollectionVisualisersOnProductVisualisersUpsertWithWhereUniqueWithoutProductVisualiserInput[]
    createMany?: CollectionVisualisersOnProductVisualisersCreateManyProductVisualiserInputEnvelope
    set?: CollectionVisualisersOnProductVisualisersWhereUniqueInput | CollectionVisualisersOnProductVisualisersWhereUniqueInput[]
    disconnect?: CollectionVisualisersOnProductVisualisersWhereUniqueInput | CollectionVisualisersOnProductVisualisersWhereUniqueInput[]
    delete?: CollectionVisualisersOnProductVisualisersWhereUniqueInput | CollectionVisualisersOnProductVisualisersWhereUniqueInput[]
    connect?: CollectionVisualisersOnProductVisualisersWhereUniqueInput | CollectionVisualisersOnProductVisualisersWhereUniqueInput[]
    update?: CollectionVisualisersOnProductVisualisersUpdateWithWhereUniqueWithoutProductVisualiserInput | CollectionVisualisersOnProductVisualisersUpdateWithWhereUniqueWithoutProductVisualiserInput[]
    updateMany?: CollectionVisualisersOnProductVisualisersUpdateManyWithWhereWithoutProductVisualiserInput | CollectionVisualisersOnProductVisualisersUpdateManyWithWhereWithoutProductVisualiserInput[]
    deleteMany?: CollectionVisualisersOnProductVisualisersScalarWhereInput | CollectionVisualisersOnProductVisualisersScalarWhereInput[]
  }

  export type ProductVisualiserCreateNestedOneWithoutVariantsInput = {
    create?: XOR<ProductVisualiserCreateWithoutVariantsInput, ProductVisualiserUncheckedCreateWithoutVariantsInput>
    connectOrCreate?: ProductVisualiserCreateOrConnectWithoutVariantsInput
    connect?: ProductVisualiserWhereUniqueInput
  }

  export type ProductVisualiserUpdateOneRequiredWithoutVariantsNestedInput = {
    create?: XOR<ProductVisualiserCreateWithoutVariantsInput, ProductVisualiserUncheckedCreateWithoutVariantsInput>
    connectOrCreate?: ProductVisualiserCreateOrConnectWithoutVariantsInput
    upsert?: ProductVisualiserUpsertWithoutVariantsInput
    connect?: ProductVisualiserWhereUniqueInput
    update?: XOR<XOR<ProductVisualiserUpdateToOneWithWhereWithoutVariantsInput, ProductVisualiserUpdateWithoutVariantsInput>, ProductVisualiserUncheckedUpdateWithoutVariantsInput>
  }

  export type ProductVisualiserCreateNestedOneWithoutConnectedProductsInput = {
    create?: XOR<ProductVisualiserCreateWithoutConnectedProductsInput, ProductVisualiserUncheckedCreateWithoutConnectedProductsInput>
    connectOrCreate?: ProductVisualiserCreateOrConnectWithoutConnectedProductsInput
    connect?: ProductVisualiserWhereUniqueInput
  }

  export type ProductVisualiserUpdateOneRequiredWithoutConnectedProductsNestedInput = {
    create?: XOR<ProductVisualiserCreateWithoutConnectedProductsInput, ProductVisualiserUncheckedCreateWithoutConnectedProductsInput>
    connectOrCreate?: ProductVisualiserCreateOrConnectWithoutConnectedProductsInput
    upsert?: ProductVisualiserUpsertWithoutConnectedProductsInput
    connect?: ProductVisualiserWhereUniqueInput
    update?: XOR<XOR<ProductVisualiserUpdateToOneWithWhereWithoutConnectedProductsInput, ProductVisualiserUpdateWithoutConnectedProductsInput>, ProductVisualiserUncheckedUpdateWithoutConnectedProductsInput>
  }

  export type CollectionVisualisersOnProductVisualisersCreateNestedManyWithoutCollectionVisualiserInput = {
    create?: XOR<CollectionVisualisersOnProductVisualisersCreateWithoutCollectionVisualiserInput, CollectionVisualisersOnProductVisualisersUncheckedCreateWithoutCollectionVisualiserInput> | CollectionVisualisersOnProductVisualisersCreateWithoutCollectionVisualiserInput[] | CollectionVisualisersOnProductVisualisersUncheckedCreateWithoutCollectionVisualiserInput[]
    connectOrCreate?: CollectionVisualisersOnProductVisualisersCreateOrConnectWithoutCollectionVisualiserInput | CollectionVisualisersOnProductVisualisersCreateOrConnectWithoutCollectionVisualiserInput[]
    createMany?: CollectionVisualisersOnProductVisualisersCreateManyCollectionVisualiserInputEnvelope
    connect?: CollectionVisualisersOnProductVisualisersWhereUniqueInput | CollectionVisualisersOnProductVisualisersWhereUniqueInput[]
  }

  export type CollectionVisualisersOnProductVisualisersUncheckedCreateNestedManyWithoutCollectionVisualiserInput = {
    create?: XOR<CollectionVisualisersOnProductVisualisersCreateWithoutCollectionVisualiserInput, CollectionVisualisersOnProductVisualisersUncheckedCreateWithoutCollectionVisualiserInput> | CollectionVisualisersOnProductVisualisersCreateWithoutCollectionVisualiserInput[] | CollectionVisualisersOnProductVisualisersUncheckedCreateWithoutCollectionVisualiserInput[]
    connectOrCreate?: CollectionVisualisersOnProductVisualisersCreateOrConnectWithoutCollectionVisualiserInput | CollectionVisualisersOnProductVisualisersCreateOrConnectWithoutCollectionVisualiserInput[]
    createMany?: CollectionVisualisersOnProductVisualisersCreateManyCollectionVisualiserInputEnvelope
    connect?: CollectionVisualisersOnProductVisualisersWhereUniqueInput | CollectionVisualisersOnProductVisualisersWhereUniqueInput[]
  }

  export type CollectionVisualisersOnProductVisualisersUpdateManyWithoutCollectionVisualiserNestedInput = {
    create?: XOR<CollectionVisualisersOnProductVisualisersCreateWithoutCollectionVisualiserInput, CollectionVisualisersOnProductVisualisersUncheckedCreateWithoutCollectionVisualiserInput> | CollectionVisualisersOnProductVisualisersCreateWithoutCollectionVisualiserInput[] | CollectionVisualisersOnProductVisualisersUncheckedCreateWithoutCollectionVisualiserInput[]
    connectOrCreate?: CollectionVisualisersOnProductVisualisersCreateOrConnectWithoutCollectionVisualiserInput | CollectionVisualisersOnProductVisualisersCreateOrConnectWithoutCollectionVisualiserInput[]
    upsert?: CollectionVisualisersOnProductVisualisersUpsertWithWhereUniqueWithoutCollectionVisualiserInput | CollectionVisualisersOnProductVisualisersUpsertWithWhereUniqueWithoutCollectionVisualiserInput[]
    createMany?: CollectionVisualisersOnProductVisualisersCreateManyCollectionVisualiserInputEnvelope
    set?: CollectionVisualisersOnProductVisualisersWhereUniqueInput | CollectionVisualisersOnProductVisualisersWhereUniqueInput[]
    disconnect?: CollectionVisualisersOnProductVisualisersWhereUniqueInput | CollectionVisualisersOnProductVisualisersWhereUniqueInput[]
    delete?: CollectionVisualisersOnProductVisualisersWhereUniqueInput | CollectionVisualisersOnProductVisualisersWhereUniqueInput[]
    connect?: CollectionVisualisersOnProductVisualisersWhereUniqueInput | CollectionVisualisersOnProductVisualisersWhereUniqueInput[]
    update?: CollectionVisualisersOnProductVisualisersUpdateWithWhereUniqueWithoutCollectionVisualiserInput | CollectionVisualisersOnProductVisualisersUpdateWithWhereUniqueWithoutCollectionVisualiserInput[]
    updateMany?: CollectionVisualisersOnProductVisualisersUpdateManyWithWhereWithoutCollectionVisualiserInput | CollectionVisualisersOnProductVisualisersUpdateManyWithWhereWithoutCollectionVisualiserInput[]
    deleteMany?: CollectionVisualisersOnProductVisualisersScalarWhereInput | CollectionVisualisersOnProductVisualisersScalarWhereInput[]
  }

  export type CollectionVisualisersOnProductVisualisersUncheckedUpdateManyWithoutCollectionVisualiserNestedInput = {
    create?: XOR<CollectionVisualisersOnProductVisualisersCreateWithoutCollectionVisualiserInput, CollectionVisualisersOnProductVisualisersUncheckedCreateWithoutCollectionVisualiserInput> | CollectionVisualisersOnProductVisualisersCreateWithoutCollectionVisualiserInput[] | CollectionVisualisersOnProductVisualisersUncheckedCreateWithoutCollectionVisualiserInput[]
    connectOrCreate?: CollectionVisualisersOnProductVisualisersCreateOrConnectWithoutCollectionVisualiserInput | CollectionVisualisersOnProductVisualisersCreateOrConnectWithoutCollectionVisualiserInput[]
    upsert?: CollectionVisualisersOnProductVisualisersUpsertWithWhereUniqueWithoutCollectionVisualiserInput | CollectionVisualisersOnProductVisualisersUpsertWithWhereUniqueWithoutCollectionVisualiserInput[]
    createMany?: CollectionVisualisersOnProductVisualisersCreateManyCollectionVisualiserInputEnvelope
    set?: CollectionVisualisersOnProductVisualisersWhereUniqueInput | CollectionVisualisersOnProductVisualisersWhereUniqueInput[]
    disconnect?: CollectionVisualisersOnProductVisualisersWhereUniqueInput | CollectionVisualisersOnProductVisualisersWhereUniqueInput[]
    delete?: CollectionVisualisersOnProductVisualisersWhereUniqueInput | CollectionVisualisersOnProductVisualisersWhereUniqueInput[]
    connect?: CollectionVisualisersOnProductVisualisersWhereUniqueInput | CollectionVisualisersOnProductVisualisersWhereUniqueInput[]
    update?: CollectionVisualisersOnProductVisualisersUpdateWithWhereUniqueWithoutCollectionVisualiserInput | CollectionVisualisersOnProductVisualisersUpdateWithWhereUniqueWithoutCollectionVisualiserInput[]
    updateMany?: CollectionVisualisersOnProductVisualisersUpdateManyWithWhereWithoutCollectionVisualiserInput | CollectionVisualisersOnProductVisualisersUpdateManyWithWhereWithoutCollectionVisualiserInput[]
    deleteMany?: CollectionVisualisersOnProductVisualisersScalarWhereInput | CollectionVisualisersOnProductVisualisersScalarWhereInput[]
  }

  export type ProductVisualiserCreateNestedOneWithoutCollectionVisualisersInput = {
    create?: XOR<ProductVisualiserCreateWithoutCollectionVisualisersInput, ProductVisualiserUncheckedCreateWithoutCollectionVisualisersInput>
    connectOrCreate?: ProductVisualiserCreateOrConnectWithoutCollectionVisualisersInput
    connect?: ProductVisualiserWhereUniqueInput
  }

  export type CollectionVisualiserCreateNestedOneWithoutProductVisualisersInput = {
    create?: XOR<CollectionVisualiserCreateWithoutProductVisualisersInput, CollectionVisualiserUncheckedCreateWithoutProductVisualisersInput>
    connectOrCreate?: CollectionVisualiserCreateOrConnectWithoutProductVisualisersInput
    connect?: CollectionVisualiserWhereUniqueInput
  }

  export type ProductVisualiserUpdateOneRequiredWithoutCollectionVisualisersNestedInput = {
    create?: XOR<ProductVisualiserCreateWithoutCollectionVisualisersInput, ProductVisualiserUncheckedCreateWithoutCollectionVisualisersInput>
    connectOrCreate?: ProductVisualiserCreateOrConnectWithoutCollectionVisualisersInput
    upsert?: ProductVisualiserUpsertWithoutCollectionVisualisersInput
    connect?: ProductVisualiserWhereUniqueInput
    update?: XOR<XOR<ProductVisualiserUpdateToOneWithWhereWithoutCollectionVisualisersInput, ProductVisualiserUpdateWithoutCollectionVisualisersInput>, ProductVisualiserUncheckedUpdateWithoutCollectionVisualisersInput>
  }

  export type CollectionVisualiserUpdateOneRequiredWithoutProductVisualisersNestedInput = {
    create?: XOR<CollectionVisualiserCreateWithoutProductVisualisersInput, CollectionVisualiserUncheckedCreateWithoutProductVisualisersInput>
    connectOrCreate?: CollectionVisualiserCreateOrConnectWithoutProductVisualisersInput
    upsert?: CollectionVisualiserUpsertWithoutProductVisualisersInput
    connect?: CollectionVisualiserWhereUniqueInput
    update?: XOR<XOR<CollectionVisualiserUpdateToOneWithWhereWithoutProductVisualisersInput, CollectionVisualiserUpdateWithoutProductVisualisersInput>, CollectionVisualiserUncheckedUpdateWithoutProductVisualisersInput>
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

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedBigIntNullableFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | null
    notIn?: bigint[] | number[] | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableFilter<$PrismaModel> | bigint | number | null
  }

  export type NestedBoolNullableFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableFilter<$PrismaModel> | boolean | null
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

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedBigIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | null
    notIn?: bigint[] | number[] | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableWithAggregatesFilter<$PrismaModel> | bigint | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedBigIntNullableFilter<$PrismaModel>
    _min?: NestedBigIntNullableFilter<$PrismaModel>
    _max?: NestedBigIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBoolNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableWithAggregatesFilter<$PrismaModel> | boolean | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedBoolNullableFilter<$PrismaModel>
    _max?: NestedBoolNullableFilter<$PrismaModel>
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

  export type ConnectedProductCreateWithoutProductVisualiserInput = {
    id: string
  }

  export type ConnectedProductUncheckedCreateWithoutProductVisualiserInput = {
    id: string
  }

  export type ConnectedProductCreateOrConnectWithoutProductVisualiserInput = {
    where: ConnectedProductWhereUniqueInput
    create: XOR<ConnectedProductCreateWithoutProductVisualiserInput, ConnectedProductUncheckedCreateWithoutProductVisualiserInput>
  }

  export type ConnectedProductCreateManyProductVisualiserInputEnvelope = {
    data: ConnectedProductCreateManyProductVisualiserInput | ConnectedProductCreateManyProductVisualiserInput[]
  }

  export type VariantCreateWithoutProductVisualiserInput = {
    name: string
    iconUrl?: string | null
    iconColour?: string | null
    glbFile: string
    usdzFile: string
    createdAt?: Date | string
  }

  export type VariantUncheckedCreateWithoutProductVisualiserInput = {
    id?: number
    name: string
    iconUrl?: string | null
    iconColour?: string | null
    glbFile: string
    usdzFile: string
    createdAt?: Date | string
  }

  export type VariantCreateOrConnectWithoutProductVisualiserInput = {
    where: VariantWhereUniqueInput
    create: XOR<VariantCreateWithoutProductVisualiserInput, VariantUncheckedCreateWithoutProductVisualiserInput>
  }

  export type VariantCreateManyProductVisualiserInputEnvelope = {
    data: VariantCreateManyProductVisualiserInput | VariantCreateManyProductVisualiserInput[]
  }

  export type CollectionVisualisersOnProductVisualisersCreateWithoutProductVisualiserInput = {
    collectionVisualiser: CollectionVisualiserCreateNestedOneWithoutProductVisualisersInput
  }

  export type CollectionVisualisersOnProductVisualisersUncheckedCreateWithoutProductVisualiserInput = {
    collectionVisualiserId: number
  }

  export type CollectionVisualisersOnProductVisualisersCreateOrConnectWithoutProductVisualiserInput = {
    where: CollectionVisualisersOnProductVisualisersWhereUniqueInput
    create: XOR<CollectionVisualisersOnProductVisualisersCreateWithoutProductVisualiserInput, CollectionVisualisersOnProductVisualisersUncheckedCreateWithoutProductVisualiserInput>
  }

  export type CollectionVisualisersOnProductVisualisersCreateManyProductVisualiserInputEnvelope = {
    data: CollectionVisualisersOnProductVisualisersCreateManyProductVisualiserInput | CollectionVisualisersOnProductVisualisersCreateManyProductVisualiserInput[]
  }

  export type ConnectedProductUpsertWithWhereUniqueWithoutProductVisualiserInput = {
    where: ConnectedProductWhereUniqueInput
    update: XOR<ConnectedProductUpdateWithoutProductVisualiserInput, ConnectedProductUncheckedUpdateWithoutProductVisualiserInput>
    create: XOR<ConnectedProductCreateWithoutProductVisualiserInput, ConnectedProductUncheckedCreateWithoutProductVisualiserInput>
  }

  export type ConnectedProductUpdateWithWhereUniqueWithoutProductVisualiserInput = {
    where: ConnectedProductWhereUniqueInput
    data: XOR<ConnectedProductUpdateWithoutProductVisualiserInput, ConnectedProductUncheckedUpdateWithoutProductVisualiserInput>
  }

  export type ConnectedProductUpdateManyWithWhereWithoutProductVisualiserInput = {
    where: ConnectedProductScalarWhereInput
    data: XOR<ConnectedProductUpdateManyMutationInput, ConnectedProductUncheckedUpdateManyWithoutProductVisualiserInput>
  }

  export type ConnectedProductScalarWhereInput = {
    AND?: ConnectedProductScalarWhereInput | ConnectedProductScalarWhereInput[]
    OR?: ConnectedProductScalarWhereInput[]
    NOT?: ConnectedProductScalarWhereInput | ConnectedProductScalarWhereInput[]
    id?: StringFilter<"ConnectedProduct"> | string
    productVisualiserId?: IntFilter<"ConnectedProduct"> | number
  }

  export type VariantUpsertWithWhereUniqueWithoutProductVisualiserInput = {
    where: VariantWhereUniqueInput
    update: XOR<VariantUpdateWithoutProductVisualiserInput, VariantUncheckedUpdateWithoutProductVisualiserInput>
    create: XOR<VariantCreateWithoutProductVisualiserInput, VariantUncheckedCreateWithoutProductVisualiserInput>
  }

  export type VariantUpdateWithWhereUniqueWithoutProductVisualiserInput = {
    where: VariantWhereUniqueInput
    data: XOR<VariantUpdateWithoutProductVisualiserInput, VariantUncheckedUpdateWithoutProductVisualiserInput>
  }

  export type VariantUpdateManyWithWhereWithoutProductVisualiserInput = {
    where: VariantScalarWhereInput
    data: XOR<VariantUpdateManyMutationInput, VariantUncheckedUpdateManyWithoutProductVisualiserInput>
  }

  export type VariantScalarWhereInput = {
    AND?: VariantScalarWhereInput | VariantScalarWhereInput[]
    OR?: VariantScalarWhereInput[]
    NOT?: VariantScalarWhereInput | VariantScalarWhereInput[]
    id?: IntFilter<"Variant"> | number
    name?: StringFilter<"Variant"> | string
    productVisualiserId?: IntFilter<"Variant"> | number
    iconUrl?: StringNullableFilter<"Variant"> | string | null
    iconColour?: StringNullableFilter<"Variant"> | string | null
    glbFile?: StringFilter<"Variant"> | string
    usdzFile?: StringFilter<"Variant"> | string
    createdAt?: DateTimeFilter<"Variant"> | Date | string
  }

  export type CollectionVisualisersOnProductVisualisersUpsertWithWhereUniqueWithoutProductVisualiserInput = {
    where: CollectionVisualisersOnProductVisualisersWhereUniqueInput
    update: XOR<CollectionVisualisersOnProductVisualisersUpdateWithoutProductVisualiserInput, CollectionVisualisersOnProductVisualisersUncheckedUpdateWithoutProductVisualiserInput>
    create: XOR<CollectionVisualisersOnProductVisualisersCreateWithoutProductVisualiserInput, CollectionVisualisersOnProductVisualisersUncheckedCreateWithoutProductVisualiserInput>
  }

  export type CollectionVisualisersOnProductVisualisersUpdateWithWhereUniqueWithoutProductVisualiserInput = {
    where: CollectionVisualisersOnProductVisualisersWhereUniqueInput
    data: XOR<CollectionVisualisersOnProductVisualisersUpdateWithoutProductVisualiserInput, CollectionVisualisersOnProductVisualisersUncheckedUpdateWithoutProductVisualiserInput>
  }

  export type CollectionVisualisersOnProductVisualisersUpdateManyWithWhereWithoutProductVisualiserInput = {
    where: CollectionVisualisersOnProductVisualisersScalarWhereInput
    data: XOR<CollectionVisualisersOnProductVisualisersUpdateManyMutationInput, CollectionVisualisersOnProductVisualisersUncheckedUpdateManyWithoutProductVisualiserInput>
  }

  export type CollectionVisualisersOnProductVisualisersScalarWhereInput = {
    AND?: CollectionVisualisersOnProductVisualisersScalarWhereInput | CollectionVisualisersOnProductVisualisersScalarWhereInput[]
    OR?: CollectionVisualisersOnProductVisualisersScalarWhereInput[]
    NOT?: CollectionVisualisersOnProductVisualisersScalarWhereInput | CollectionVisualisersOnProductVisualisersScalarWhereInput[]
    productVisualiserId?: IntFilter<"CollectionVisualisersOnProductVisualisers"> | number
    collectionVisualiserId?: IntFilter<"CollectionVisualisersOnProductVisualisers"> | number
  }

  export type ProductVisualiserCreateWithoutVariantsInput = {
    name: string
    metricUnit: string
    imperialUnit: string
    status: string
    thumbnail: string
    createdAt?: Date | string
    connectedProducts?: ConnectedProductCreateNestedManyWithoutProductVisualiserInput
    collectionVisualisers?: CollectionVisualisersOnProductVisualisersCreateNestedManyWithoutProductVisualiserInput
  }

  export type ProductVisualiserUncheckedCreateWithoutVariantsInput = {
    id?: number
    name: string
    metricUnit: string
    imperialUnit: string
    status: string
    thumbnail: string
    createdAt?: Date | string
    connectedProducts?: ConnectedProductUncheckedCreateNestedManyWithoutProductVisualiserInput
    collectionVisualisers?: CollectionVisualisersOnProductVisualisersUncheckedCreateNestedManyWithoutProductVisualiserInput
  }

  export type ProductVisualiserCreateOrConnectWithoutVariantsInput = {
    where: ProductVisualiserWhereUniqueInput
    create: XOR<ProductVisualiserCreateWithoutVariantsInput, ProductVisualiserUncheckedCreateWithoutVariantsInput>
  }

  export type ProductVisualiserUpsertWithoutVariantsInput = {
    update: XOR<ProductVisualiserUpdateWithoutVariantsInput, ProductVisualiserUncheckedUpdateWithoutVariantsInput>
    create: XOR<ProductVisualiserCreateWithoutVariantsInput, ProductVisualiserUncheckedCreateWithoutVariantsInput>
    where?: ProductVisualiserWhereInput
  }

  export type ProductVisualiserUpdateToOneWithWhereWithoutVariantsInput = {
    where?: ProductVisualiserWhereInput
    data: XOR<ProductVisualiserUpdateWithoutVariantsInput, ProductVisualiserUncheckedUpdateWithoutVariantsInput>
  }

  export type ProductVisualiserUpdateWithoutVariantsInput = {
    name?: StringFieldUpdateOperationsInput | string
    metricUnit?: StringFieldUpdateOperationsInput | string
    imperialUnit?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    thumbnail?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    connectedProducts?: ConnectedProductUpdateManyWithoutProductVisualiserNestedInput
    collectionVisualisers?: CollectionVisualisersOnProductVisualisersUpdateManyWithoutProductVisualiserNestedInput
  }

  export type ProductVisualiserUncheckedUpdateWithoutVariantsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    metricUnit?: StringFieldUpdateOperationsInput | string
    imperialUnit?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    thumbnail?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    connectedProducts?: ConnectedProductUncheckedUpdateManyWithoutProductVisualiserNestedInput
    collectionVisualisers?: CollectionVisualisersOnProductVisualisersUncheckedUpdateManyWithoutProductVisualiserNestedInput
  }

  export type ProductVisualiserCreateWithoutConnectedProductsInput = {
    name: string
    metricUnit: string
    imperialUnit: string
    status: string
    thumbnail: string
    createdAt?: Date | string
    variants?: VariantCreateNestedManyWithoutProductVisualiserInput
    collectionVisualisers?: CollectionVisualisersOnProductVisualisersCreateNestedManyWithoutProductVisualiserInput
  }

  export type ProductVisualiserUncheckedCreateWithoutConnectedProductsInput = {
    id?: number
    name: string
    metricUnit: string
    imperialUnit: string
    status: string
    thumbnail: string
    createdAt?: Date | string
    variants?: VariantUncheckedCreateNestedManyWithoutProductVisualiserInput
    collectionVisualisers?: CollectionVisualisersOnProductVisualisersUncheckedCreateNestedManyWithoutProductVisualiserInput
  }

  export type ProductVisualiserCreateOrConnectWithoutConnectedProductsInput = {
    where: ProductVisualiserWhereUniqueInput
    create: XOR<ProductVisualiserCreateWithoutConnectedProductsInput, ProductVisualiserUncheckedCreateWithoutConnectedProductsInput>
  }

  export type ProductVisualiserUpsertWithoutConnectedProductsInput = {
    update: XOR<ProductVisualiserUpdateWithoutConnectedProductsInput, ProductVisualiserUncheckedUpdateWithoutConnectedProductsInput>
    create: XOR<ProductVisualiserCreateWithoutConnectedProductsInput, ProductVisualiserUncheckedCreateWithoutConnectedProductsInput>
    where?: ProductVisualiserWhereInput
  }

  export type ProductVisualiserUpdateToOneWithWhereWithoutConnectedProductsInput = {
    where?: ProductVisualiserWhereInput
    data: XOR<ProductVisualiserUpdateWithoutConnectedProductsInput, ProductVisualiserUncheckedUpdateWithoutConnectedProductsInput>
  }

  export type ProductVisualiserUpdateWithoutConnectedProductsInput = {
    name?: StringFieldUpdateOperationsInput | string
    metricUnit?: StringFieldUpdateOperationsInput | string
    imperialUnit?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    thumbnail?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    variants?: VariantUpdateManyWithoutProductVisualiserNestedInput
    collectionVisualisers?: CollectionVisualisersOnProductVisualisersUpdateManyWithoutProductVisualiserNestedInput
  }

  export type ProductVisualiserUncheckedUpdateWithoutConnectedProductsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    metricUnit?: StringFieldUpdateOperationsInput | string
    imperialUnit?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    thumbnail?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    variants?: VariantUncheckedUpdateManyWithoutProductVisualiserNestedInput
    collectionVisualisers?: CollectionVisualisersOnProductVisualisersUncheckedUpdateManyWithoutProductVisualiserNestedInput
  }

  export type CollectionVisualisersOnProductVisualisersCreateWithoutCollectionVisualiserInput = {
    productVisualiser: ProductVisualiserCreateNestedOneWithoutCollectionVisualisersInput
  }

  export type CollectionVisualisersOnProductVisualisersUncheckedCreateWithoutCollectionVisualiserInput = {
    productVisualiserId: number
  }

  export type CollectionVisualisersOnProductVisualisersCreateOrConnectWithoutCollectionVisualiserInput = {
    where: CollectionVisualisersOnProductVisualisersWhereUniqueInput
    create: XOR<CollectionVisualisersOnProductVisualisersCreateWithoutCollectionVisualiserInput, CollectionVisualisersOnProductVisualisersUncheckedCreateWithoutCollectionVisualiserInput>
  }

  export type CollectionVisualisersOnProductVisualisersCreateManyCollectionVisualiserInputEnvelope = {
    data: CollectionVisualisersOnProductVisualisersCreateManyCollectionVisualiserInput | CollectionVisualisersOnProductVisualisersCreateManyCollectionVisualiserInput[]
  }

  export type CollectionVisualisersOnProductVisualisersUpsertWithWhereUniqueWithoutCollectionVisualiserInput = {
    where: CollectionVisualisersOnProductVisualisersWhereUniqueInput
    update: XOR<CollectionVisualisersOnProductVisualisersUpdateWithoutCollectionVisualiserInput, CollectionVisualisersOnProductVisualisersUncheckedUpdateWithoutCollectionVisualiserInput>
    create: XOR<CollectionVisualisersOnProductVisualisersCreateWithoutCollectionVisualiserInput, CollectionVisualisersOnProductVisualisersUncheckedCreateWithoutCollectionVisualiserInput>
  }

  export type CollectionVisualisersOnProductVisualisersUpdateWithWhereUniqueWithoutCollectionVisualiserInput = {
    where: CollectionVisualisersOnProductVisualisersWhereUniqueInput
    data: XOR<CollectionVisualisersOnProductVisualisersUpdateWithoutCollectionVisualiserInput, CollectionVisualisersOnProductVisualisersUncheckedUpdateWithoutCollectionVisualiserInput>
  }

  export type CollectionVisualisersOnProductVisualisersUpdateManyWithWhereWithoutCollectionVisualiserInput = {
    where: CollectionVisualisersOnProductVisualisersScalarWhereInput
    data: XOR<CollectionVisualisersOnProductVisualisersUpdateManyMutationInput, CollectionVisualisersOnProductVisualisersUncheckedUpdateManyWithoutCollectionVisualiserInput>
  }

  export type ProductVisualiserCreateWithoutCollectionVisualisersInput = {
    name: string
    metricUnit: string
    imperialUnit: string
    status: string
    thumbnail: string
    createdAt?: Date | string
    connectedProducts?: ConnectedProductCreateNestedManyWithoutProductVisualiserInput
    variants?: VariantCreateNestedManyWithoutProductVisualiserInput
  }

  export type ProductVisualiserUncheckedCreateWithoutCollectionVisualisersInput = {
    id?: number
    name: string
    metricUnit: string
    imperialUnit: string
    status: string
    thumbnail: string
    createdAt?: Date | string
    connectedProducts?: ConnectedProductUncheckedCreateNestedManyWithoutProductVisualiserInput
    variants?: VariantUncheckedCreateNestedManyWithoutProductVisualiserInput
  }

  export type ProductVisualiserCreateOrConnectWithoutCollectionVisualisersInput = {
    where: ProductVisualiserWhereUniqueInput
    create: XOR<ProductVisualiserCreateWithoutCollectionVisualisersInput, ProductVisualiserUncheckedCreateWithoutCollectionVisualisersInput>
  }

  export type CollectionVisualiserCreateWithoutProductVisualisersInput = {
    name: string
    status: string
  }

  export type CollectionVisualiserUncheckedCreateWithoutProductVisualisersInput = {
    id?: number
    name: string
    status: string
  }

  export type CollectionVisualiserCreateOrConnectWithoutProductVisualisersInput = {
    where: CollectionVisualiserWhereUniqueInput
    create: XOR<CollectionVisualiserCreateWithoutProductVisualisersInput, CollectionVisualiserUncheckedCreateWithoutProductVisualisersInput>
  }

  export type ProductVisualiserUpsertWithoutCollectionVisualisersInput = {
    update: XOR<ProductVisualiserUpdateWithoutCollectionVisualisersInput, ProductVisualiserUncheckedUpdateWithoutCollectionVisualisersInput>
    create: XOR<ProductVisualiserCreateWithoutCollectionVisualisersInput, ProductVisualiserUncheckedCreateWithoutCollectionVisualisersInput>
    where?: ProductVisualiserWhereInput
  }

  export type ProductVisualiserUpdateToOneWithWhereWithoutCollectionVisualisersInput = {
    where?: ProductVisualiserWhereInput
    data: XOR<ProductVisualiserUpdateWithoutCollectionVisualisersInput, ProductVisualiserUncheckedUpdateWithoutCollectionVisualisersInput>
  }

  export type ProductVisualiserUpdateWithoutCollectionVisualisersInput = {
    name?: StringFieldUpdateOperationsInput | string
    metricUnit?: StringFieldUpdateOperationsInput | string
    imperialUnit?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    thumbnail?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    connectedProducts?: ConnectedProductUpdateManyWithoutProductVisualiserNestedInput
    variants?: VariantUpdateManyWithoutProductVisualiserNestedInput
  }

  export type ProductVisualiserUncheckedUpdateWithoutCollectionVisualisersInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    metricUnit?: StringFieldUpdateOperationsInput | string
    imperialUnit?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    thumbnail?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    connectedProducts?: ConnectedProductUncheckedUpdateManyWithoutProductVisualiserNestedInput
    variants?: VariantUncheckedUpdateManyWithoutProductVisualiserNestedInput
  }

  export type CollectionVisualiserUpsertWithoutProductVisualisersInput = {
    update: XOR<CollectionVisualiserUpdateWithoutProductVisualisersInput, CollectionVisualiserUncheckedUpdateWithoutProductVisualisersInput>
    create: XOR<CollectionVisualiserCreateWithoutProductVisualisersInput, CollectionVisualiserUncheckedCreateWithoutProductVisualisersInput>
    where?: CollectionVisualiserWhereInput
  }

  export type CollectionVisualiserUpdateToOneWithWhereWithoutProductVisualisersInput = {
    where?: CollectionVisualiserWhereInput
    data: XOR<CollectionVisualiserUpdateWithoutProductVisualisersInput, CollectionVisualiserUncheckedUpdateWithoutProductVisualisersInput>
  }

  export type CollectionVisualiserUpdateWithoutProductVisualisersInput = {
    name?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type CollectionVisualiserUncheckedUpdateWithoutProductVisualisersInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type ConnectedProductCreateManyProductVisualiserInput = {
    id: string
  }

  export type VariantCreateManyProductVisualiserInput = {
    id?: number
    name: string
    iconUrl?: string | null
    iconColour?: string | null
    glbFile: string
    usdzFile: string
    createdAt?: Date | string
  }

  export type CollectionVisualisersOnProductVisualisersCreateManyProductVisualiserInput = {
    collectionVisualiserId: number
  }

  export type ConnectedProductUpdateWithoutProductVisualiserInput = {
    id?: StringFieldUpdateOperationsInput | string
  }

  export type ConnectedProductUncheckedUpdateWithoutProductVisualiserInput = {
    id?: StringFieldUpdateOperationsInput | string
  }

  export type ConnectedProductUncheckedUpdateManyWithoutProductVisualiserInput = {
    id?: StringFieldUpdateOperationsInput | string
  }

  export type VariantUpdateWithoutProductVisualiserInput = {
    name?: StringFieldUpdateOperationsInput | string
    iconUrl?: NullableStringFieldUpdateOperationsInput | string | null
    iconColour?: NullableStringFieldUpdateOperationsInput | string | null
    glbFile?: StringFieldUpdateOperationsInput | string
    usdzFile?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VariantUncheckedUpdateWithoutProductVisualiserInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    iconUrl?: NullableStringFieldUpdateOperationsInput | string | null
    iconColour?: NullableStringFieldUpdateOperationsInput | string | null
    glbFile?: StringFieldUpdateOperationsInput | string
    usdzFile?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VariantUncheckedUpdateManyWithoutProductVisualiserInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    iconUrl?: NullableStringFieldUpdateOperationsInput | string | null
    iconColour?: NullableStringFieldUpdateOperationsInput | string | null
    glbFile?: StringFieldUpdateOperationsInput | string
    usdzFile?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CollectionVisualisersOnProductVisualisersUpdateWithoutProductVisualiserInput = {
    collectionVisualiser?: CollectionVisualiserUpdateOneRequiredWithoutProductVisualisersNestedInput
  }

  export type CollectionVisualisersOnProductVisualisersUncheckedUpdateWithoutProductVisualiserInput = {
    collectionVisualiserId?: IntFieldUpdateOperationsInput | number
  }

  export type CollectionVisualisersOnProductVisualisersUncheckedUpdateManyWithoutProductVisualiserInput = {
    collectionVisualiserId?: IntFieldUpdateOperationsInput | number
  }

  export type CollectionVisualisersOnProductVisualisersCreateManyCollectionVisualiserInput = {
    productVisualiserId: number
  }

  export type CollectionVisualisersOnProductVisualisersUpdateWithoutCollectionVisualiserInput = {
    productVisualiser?: ProductVisualiserUpdateOneRequiredWithoutCollectionVisualisersNestedInput
  }

  export type CollectionVisualisersOnProductVisualisersUncheckedUpdateWithoutCollectionVisualiserInput = {
    productVisualiserId?: IntFieldUpdateOperationsInput | number
  }

  export type CollectionVisualisersOnProductVisualisersUncheckedUpdateManyWithoutCollectionVisualiserInput = {
    productVisualiserId?: IntFieldUpdateOperationsInput | number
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