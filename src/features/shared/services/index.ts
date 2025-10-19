/**
 * Re-exports dos serviços compartilhados
 */

// HTTP Service
export { httpService, AxiosHttpService } from "./axiosClient";
export type { HttpService } from "./http";

// GraphQL Service
export { graphqlClient, createGraphQLClient, gql } from "./graphql";
export type { GraphQLClient } from "../types/api";
