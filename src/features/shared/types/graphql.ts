/**
 * Tipos relacionados a GraphQL
 */

// ============================================================================
// GraphQL Base Types
// ============================================================================

/**
 * Variáveis de uma query/mutation GraphQL
 */
export type GraphQLVariables = Record<string, unknown> | object;

/**
 * Query string GraphQL
 */
export type GraphQLQuery = string;

/**
 * Resultado de uma query GraphQL
 */
export interface GraphQLResponse<T = unknown> {
  data?: T;
  errors?: GraphQLError[];
  extensions?: Record<string, unknown>;
}

/**
 * Erro retornado pelo GraphQL
 */
export interface GraphQLError {
  message: string;
  locations?: Array<{
    line: number;
    column: number;
  }>;
  path?: Array<string | number>;
  extensions?: Record<string, unknown>;
}

// ============================================================================
// GraphQL Client Interface
// ============================================================================

/**
 * Configuração do cliente GraphQL
 */
export interface GraphQLClientConfig {
  endpoint: string;
  headers?: Record<string, string>;
  timeout?: number;
}

/**
 * Interface do cliente GraphQL
 */
export interface GraphQLClient {
  /**
   * Executa uma query GraphQL
   */
  query<TData = unknown, TVariables = GraphQLVariables>(
    query: GraphQLQuery,
    variables?: TVariables
  ): Promise<TData>;

  /**
   * Executa uma mutation GraphQL
   */
  mutate<TData = unknown, TVariables = GraphQLVariables>(
    mutation: GraphQLQuery,
    variables?: TVariables
  ): Promise<TData>;

  /**
   * Executa um request GraphQL (genérico)
   */
  request<TData = unknown, TVariables = GraphQLVariables>(
    query: GraphQLQuery,
    variables?: TVariables
  ): Promise<TData>;
}

// ============================================================================
// GraphQL Operations
// ============================================================================

/**
 * Tipo de operação GraphQL
 */
export type GraphQLOperationType = "query" | "mutation" | "subscription";

/**
 * Definição de uma operação GraphQL
 */
export interface GraphQLOperation<TVariables = GraphQLVariables> {
  query: GraphQLQuery;
  variables?: TVariables;
  operationName?: string;
  type: GraphQLOperationType;
}

// ============================================================================
// GraphQL Pagination
// ============================================================================

/**
 * Informações de paginação no padrão Relay
 */
export interface PageInfo {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  startCursor?: string;
  endCursor?: string;
}

/**
 * Edge no padrão Relay
 */
export interface Edge<T> {
  node: T;
  cursor: string;
}

/**
 * Connection no padrão Relay (cursor-based pagination)
 */
export interface Connection<T> {
  edges: Array<Edge<T>>;
  pageInfo: PageInfo;
  totalCount?: number;
}

/**
 * Argumentos de paginação Relay
 */
export interface RelayPaginationArgs {
  first?: number;
  after?: string;
  last?: number;
  before?: string;
}

/**
 * Paginação offset-based (mais simples)
 */
export interface OffsetPaginationArgs {
  limit: number;
  offset: number;
}

// ============================================================================
// GraphQL Aggregate (Hasura style)
// ============================================================================

/**
 * Agregação de dados (padrão Hasura)
 */
export interface Aggregate {
  aggregate: {
    count: number;
    sum?: unknown;
    avg?: unknown;
    max?: unknown;
    min?: unknown;
  };
  nodes?: unknown[];
}

// ============================================================================
// GraphQL Filters (Hasura style)
// ============================================================================

/**
 * Operadores de comparação Hasura
 */
export interface ComparisonOperators<T> {
  _eq?: T;
  _neq?: T;
  _gt?: T;
  _gte?: T;
  _lt?: T;
  _lte?: T;
  _in?: T[];
  _nin?: T[];
  _is_null?: boolean;
  _like?: string;
  _ilike?: string;
  _similar?: string;
  _regex?: string;
}

/**
 * Operadores lógicos Hasura
 */
export interface LogicalOperators<T> {
  _and?: T[];
  _or?: T[];
  _not?: T;
}

/**
 * Where clause genérico
 */
export type WhereClause<T> = {
  [K in keyof T]?: T[K] extends object
    ? WhereClause<T[K]> | ComparisonOperators<T[K]>
    : ComparisonOperators<T[K]>;
} & LogicalOperators<WhereClause<T>>;

// ============================================================================
// GraphQL Order By (Hasura style)
// ============================================================================

/**
 * Direção de ordenação
 */
export type OrderDirection = "asc" | "desc" | "asc_nulls_first" | "asc_nulls_last" | "desc_nulls_first" | "desc_nulls_last";

/**
 * Order by clause
 */
export type OrderByClause<T> = {
  [K in keyof T]?: OrderDirection | OrderByClause<T[K]>;
};
