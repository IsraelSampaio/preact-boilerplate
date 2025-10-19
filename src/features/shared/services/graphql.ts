/**
 * Cliente GraphQL usando graphql-request
 */

import { GraphQLClient, gql } from "graphql-request";
import type { GraphQLClient as IGraphQLClient, GraphQLRequest, GraphQLResponse } from "../types/api";

export class GraphQLService implements IGraphQLClient {
  private client: GraphQLClient;
  private endpoint: string;

  constructor(endpoint: string, options?: {
    headers?: Record<string, string>;
    timeout?: number;
  }) {
    this.endpoint = endpoint;
    this.client = new GraphQLClient(endpoint, {
      headers: options?.headers,
      timeout: options?.timeout,
    });
  }

  async request<T = unknown>(request: GraphQLRequest): Promise<GraphQLResponse<T>> {
    try {
      const data = await this.client.request<T>(request.query, request.variables, request.operationName);
      return { data };
    } catch (error: any) {
      return {
        errors: error.response?.errors || [{
          message: error.message || "GraphQL request failed",
          extensions: error.response?.extensions,
        }],
        extensions: error.response?.extensions,
      };
    }
  }

  setHeaders(headers: Record<string, string>): void {
    this.client.setHeaders(headers);
  }

  setEndpoint(endpoint: string): void {
    this.endpoint = endpoint;
    this.client = new GraphQLClient(endpoint);
  }
}

// Instância padrão do cliente GraphQL
export const graphqlClient = new GraphQLService(import.meta.env.VITE_GRAPHQL_URL || "https://graphql-pokemon2.vercel.app/");

// Função helper para criar queries
export const createGraphQLClient = (endpoint: string, options?: {
  headers?: Record<string, string>;
  timeout?: number;
}) => new GraphQLService(endpoint, options);

// Export do gql para uso em queries
export { gql };
