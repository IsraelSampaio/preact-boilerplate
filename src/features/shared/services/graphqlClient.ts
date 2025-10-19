/**
 * Cliente GraphQL tipado usando graphql-request
 */

import { GraphQLClient as GQLClient, gql } from "graphql-request";

import type {
  GraphQLClient,
  GraphQLClientConfig,
  GraphQLQuery,
  GraphQLVariables,
} from "../types/graphql";

/**
 * Implementação do GraphQL Client
 */
class TypedGraphQLClient implements GraphQLClient {
  private client: GQLClient;

  constructor(config: GraphQLClientConfig) {
    this.client = new GQLClient(config.endpoint, {
      headers: config.headers,
    });
  }

  /**
   * Configura o token de autenticação
   */
  setAuthToken(token: string): void {
    this.client.setHeader("Authorization", `Bearer ${token}`);
  }

  /**
   * Remove o token de autenticação
   */
  clearAuthToken(): void {
    this.client.setHeader("Authorization", "");
  }

  /**
   * Define um header customizado
   */
  setHeader(key: string, value: string): void {
    this.client.setHeader(key, value);
  }

  async query<TData = unknown, TVariables = GraphQLVariables>(
    query: GraphQLQuery,
    variables?: TVariables
  ): Promise<TData> {
    return this.request<TData, TVariables>(query, variables);
  }

  async mutate<TData = unknown, TVariables = GraphQLVariables>(
    mutation: GraphQLQuery,
    variables?: TVariables
  ): Promise<TData> {
    return this.request<TData, TVariables>(mutation, variables);
  }

  async request<TData = unknown, TVariables = GraphQLVariables>(
    query: GraphQLQuery,
    variables?: TVariables
  ): Promise<TData> {
    try {
      return await this.client.request<TData>(query, variables as any);
    } catch (error) {
      // Tratamento de erro GraphQL
      console.error("GraphQL Error:", error);
      throw error;
    }
  }
}

/**
 * Instância padrão do GraphQL Client (PokeAPI)
 */
export const graphqlClient = new TypedGraphQLClient({
  endpoint:
    import.meta.env.VITE_GRAPHQL_ENDPOINT ||
    "https://graphql.pokeapi.co/v1beta2/",
});

/**
 * Factory para criar novos clientes GraphQL
 */
export const createGraphQLClient = (
  config: GraphQLClientConfig
): GraphQLClient => {
  return new TypedGraphQLClient(config);
};

/**
 * Re-exporta a função gql para uso em queries
 */
export { gql };

/**
 * Export default para uso simplificado
 */
export default graphqlClient;
