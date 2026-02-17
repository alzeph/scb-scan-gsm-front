/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

/**
 * Serializer pour les lignes individuelles du CSV.
 * Permet de valider et de sérialiser chaque entrée avant insertion en base.
 */
export interface CSVLine {
  /** ID */
  pk: number;
  /** @format date-time */
  time?: string | null;
  /** @format double */
  lat?: number | null;
  /** @format double */
  lon?: number | null;
  /** @format double */
  alt?: number | null;
  /**
   * @format int64
   * @min 0
   * @max 9223372036854776000
   */
  gps_fix?: number;
  /** @maxLength 10 */
  rat: string;
  /** @maxLength 10 */
  mccmnc: string;
  /**
   * @format int64
   * @min -9223372036854776000
   * @max 9223372036854776000
   */
  cell_id?: number | null;
  /**
   * @format int64
   * @min 0
   * @max 9223372036854776000
   */
  pci?: number | null;
  /** @maxLength 30 */
  band: string;
  /**
   * @format int64
   * @min 0
   * @max 9223372036854776000
   */
  earfcn?: number | null;
  /**
   * @format int64
   * @min -9223372036854776000
   * @max 9223372036854776000
   */
  rsrp_dbm?: number | null;
  /** @format double */
  rsrq_db?: number | null;
  /** @format double */
  sinr_db?: number | null;
}

/**
 * Serializer pour les lignes individuelles du CSV.
 * Permet de valider et de sérialiser chaque entrée avant insertion en base.
 */
export interface CSVLineRequest {
  /** @format date-time */
  time?: string | null;
  /** @format double */
  lat?: number | null;
  /** @format double */
  lon?: number | null;
  /** @format double */
  alt?: number | null;
  /**
   * @format int64
   * @min 0
   * @max 9223372036854776000
   */
  gps_fix?: number;
  /**
   * @minLength 1
   * @maxLength 10
   */
  rat: string;
  /**
   * @minLength 1
   * @maxLength 10
   */
  mccmnc: string;
  /**
   * @format int64
   * @min -9223372036854776000
   * @max 9223372036854776000
   */
  cell_id?: number | null;
  /**
   * @format int64
   * @min 0
   * @max 9223372036854776000
   */
  pci?: number | null;
  /**
   * @minLength 1
   * @maxLength 30
   */
  band: string;
  /**
   * @format int64
   * @min 0
   * @max 9223372036854776000
   */
  earfcn?: number | null;
  /**
   * @format int64
   * @min -9223372036854776000
   * @max 9223372036854776000
   */
  rsrp_dbm?: number | null;
  /** @format double */
  rsrq_db?: number | null;
  /** @format double */
  sinr_db?: number | null;
}

export interface EmailRequest {
  /**
   * @format email
   * @minLength 1
   */
  email: string;
}

/**
 * Serializer pour GSMData.
 * Les champs read_only assurent que seuls certains champs sont modifiables via l'API.
 */
export interface GSMData {
  operator: number | null;
  gsm_scan: GSMScan[];
}

/**
 * Serializer principal pour GSMScan.
 * Vérifie que le fichier uploadé est un CSV valide et que toutes les colonnes attendues sont présentes.
 * Crée ensuite des instances CSVLine pour chaque ligne du fichier.
 */
export interface GSMScan {
  /** ID */
  pk: number;
  /** @format uri */
  file: string;
  csv_lines: CSVLine[];
}

/**
 * Serializer principal pour GSMScan.
 * Vérifie que le fichier uploadé est un CSV valide et que toutes les colonnes attendues sont présentes.
 * Crée ensuite des instances CSVLine pour chaque ligne du fichier.
 */
export interface GSMScanRequest {
  /** @format binary */
  file: File;
  /** @minLength 1 */
  operator: string;
}

export interface Group {
  /** ID */
  pk: number;
  /**
   * Nom
   * @maxLength 150
   */
  name: string;
  permissions?: number[];
  roles: Role[];
}

export interface GroupRequest {
  /**
   * Nom
   * @minLength 1
   * @maxLength 150
   */
  name: string;
  permissions?: number[];
}

export interface PaginatedGSMScanList {
  /** @example 123 */
  count: number;
  /**
   * @format uri
   * @example "http://api.example.org/accounts/?page=4"
   */
  next?: string | null;
  /**
   * @format uri
   * @example "http://api.example.org/accounts/?page=2"
   */
  previous?: string | null;
  results: GSMScan[];
}

export interface PaginatedRoleList {
  /** @example 123 */
  count: number;
  /**
   * @format uri
   * @example "http://api.example.org/accounts/?page=4"
   */
  next?: string | null;
  /**
   * @format uri
   * @example "http://api.example.org/accounts/?page=2"
   */
  previous?: string | null;
  results: Role[];
}

export interface PaginatedUserList {
  /** @example 123 */
  count: number;
  /**
   * @format uri
   * @example "http://api.example.org/accounts/?page=4"
   */
  next?: string | null;
  /**
   * @format uri
   * @example "http://api.example.org/accounts/?page=2"
   */
  previous?: string | null;
  results: User[];
}

/**
 * Serializer pour les lignes individuelles du CSV.
 * Permet de valider et de sérialiser chaque entrée avant insertion en base.
 */
export interface PatchedCSVLineRequest {
  /** @format date-time */
  time?: string | null;
  /** @format double */
  lat?: number | null;
  /** @format double */
  lon?: number | null;
  /** @format double */
  alt?: number | null;
  /**
   * @format int64
   * @min 0
   * @max 9223372036854776000
   */
  gps_fix?: number;
  /**
   * @minLength 1
   * @maxLength 10
   */
  rat?: string;
  /**
   * @minLength 1
   * @maxLength 10
   */
  mccmnc?: string;
  /**
   * @format int64
   * @min -9223372036854776000
   * @max 9223372036854776000
   */
  cell_id?: number | null;
  /**
   * @format int64
   * @min 0
   * @max 9223372036854776000
   */
  pci?: number | null;
  /**
   * @minLength 1
   * @maxLength 30
   */
  band?: string;
  /**
   * @format int64
   * @min 0
   * @max 9223372036854776000
   */
  earfcn?: number | null;
  /**
   * @format int64
   * @min -9223372036854776000
   * @max 9223372036854776000
   */
  rsrp_dbm?: number | null;
  /** @format double */
  rsrq_db?: number | null;
  /** @format double */
  sinr_db?: number | null;
}

/**
 * Serializer principal pour GSMScan.
 * Vérifie que le fichier uploadé est un CSV valide et que toutes les colonnes attendues sont présentes.
 * Crée ensuite des instances CSVLine pour chaque ligne du fichier.
 */
export interface PatchedGSMScanRequest {
  /** @format binary */
  file?: File;
  /** @minLength 1 */
  operator?: string;
}

export interface PatchedRoleRequest {
  /**
   * @minLength 1
   * @maxLength 255
   */
  name?: string;
  group?: number;
}

export interface PatchedUserRequest {
  /**
   * @format email
   * @minLength 1
   * @maxLength 254
   */
  email?: string;
  /**
   * @minLength 1
   * @maxLength 128
   */
  password?: string;
  /** @maxLength 30 */
  first_name?: string | null;
  /** @maxLength 30 */
  last_name?: string | null;
  roles?: string[];
  /** @format date-time */
  date_joined?: string;
  is_active?: boolean;
}

export interface Permission {
  /** ID */
  pk: number;
  /**
   * Nom
   * @maxLength 255
   */
  name: string;
  /** Type de contenu */
  content_type: number;
  /**
   * Nom de code
   * @maxLength 100
   */
  codename: string;
}

export interface PermissionRequest {
  /**
   * Nom
   * @minLength 1
   * @maxLength 255
   */
  name: string;
  /** Type de contenu */
  content_type: number;
  /**
   * Nom de code
   * @minLength 1
   * @maxLength 100
   */
  codename: string;
}

export interface Role {
  /**
   * Slug
   * @pattern ^[-a-zA-Z0-9_]+$
   */
  pk: string;
  /** @maxLength 255 */
  name: string;
}

export interface RoleRequest {
  /**
   * @minLength 1
   * @maxLength 255
   */
  name: string;
  group: number;
}

export interface TokenObtainPairRequest {
  /** @minLength 1 */
  email: string;
  /** @minLength 1 */
  password: string;
}

export interface User {
  /** ID */
  pk: number;
  /**
   * @format email
   * @maxLength 254
   */
  email: string;
  /** @maxLength 30 */
  first_name?: string | null;
  /** @maxLength 30 */
  last_name?: string | null;
  roles?: string[];
  groups: Group[];
  user_permissions: Permission[];
  /** @format date-time */
  date_joined?: string;
  is_active?: boolean;
}

export interface UserRequest {
  /**
   * @format email
   * @minLength 1
   * @maxLength 254
   */
  email: string;
  /**
   * @minLength 1
   * @maxLength 128
   */
  password: string;
  /** @maxLength 30 */
  first_name?: string | null;
  /** @maxLength 30 */
  last_name?: string | null;
  roles?: string[];
  /** @format date-time */
  date_joined?: string;
  is_active?: boolean;
}

export interface GroupsRetrieveParams {
  /** A unique integer value identifying this groupe. */
  id: number;
}

export interface RolesListParams {
  /** A page number within the paginated result set. */
  page?: number;
}

export interface RolesRetrieveParams {
  /** A unique value identifying this role. */
  slug: string;
}

export interface RolesPartialUpdateParams {
  /** A unique value identifying this role. */
  slug: string;
}

export interface RolesDestroyParams {
  /** A unique value identifying this role. */
  slug: string;
}

export interface UsersListParams {
  /** A page number within the paginated result set. */
  page?: number;
}

export interface UsersRetrieveParams {
  /** A unique integer value identifying this user. */
  id: number;
}

export interface UsersPartialUpdateParams {
  /** A unique integer value identifying this user. */
  id: number;
}

export interface UsersDestroyParams {
  /** A unique integer value identifying this user. */
  id: number;
}

export interface CsvLinePartialUpdateParams {
  /** A unique integer value identifying this Ligne CSV. */
  id: number;
}

export interface GsmDataListParams {
  operator?: number;
}

export interface GsmScanListParams {
  /** A page number within the paginated result set. */
  page?: number;
}

export interface GsmScanRetrieveParams {
  /** A unique integer value identifying this Scan GSM. */
  id: number;
}

export interface GsmScanPartialUpdateParams {
  /** A unique integer value identifying this Scan GSM. */
  id: number;
}

import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  HeadersDefaults,
  ResponseType,
} from "axios";
import axios from "axios";

export type QueryParamsType = Record<string | number, any>;

export interface FullRequestParams
  extends Omit<AxiosRequestConfig, "data" | "params" | "url" | "responseType"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseType;
  /** request body */
  body?: unknown;
}

export type RequestParams = Omit<
  FullRequestParams,
  "body" | "method" | "query" | "path"
>;

export interface ApiConfig<SecurityDataType = unknown>
  extends Omit<AxiosRequestConfig, "data" | "cancelToken"> {
  securityWorker?: (
    securityData: SecurityDataType | null,
  ) => Promise<AxiosRequestConfig | void> | AxiosRequestConfig | void;
  secure?: boolean;
  format?: ResponseType;
}

export enum ContentType {
  Json = "application/json",
  JsonApi = "application/vnd.api+json",
  FormData = "multipart/form-data",
  UrlEncoded = "application/x-www-form-urlencoded",
  Text = "text/plain",
}

export class HttpClient<SecurityDataType = unknown> {
  public instance: AxiosInstance;
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>["securityWorker"];
  private secure?: boolean;
  private format?: ResponseType;

  constructor({
    securityWorker,
    secure,
    format,
    ...axiosConfig
  }: ApiConfig<SecurityDataType> = {}) {
    this.instance = axios.create({
      ...axiosConfig,
      baseURL: axiosConfig.baseURL || "",
    });
    this.secure = secure;
    this.format = format;
    this.securityWorker = securityWorker;
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected mergeRequestParams(
    params1: AxiosRequestConfig,
    params2?: AxiosRequestConfig,
  ): AxiosRequestConfig {
    const method = params1.method || (params2 && params2.method);

    return {
      ...this.instance.defaults,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...((method &&
          this.instance.defaults.headers[
            method.toLowerCase() as keyof HeadersDefaults
          ]) ||
          {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }

  protected stringifyFormItem(formItem: unknown) {
    if (typeof formItem === "object" && formItem !== null) {
      return JSON.stringify(formItem);
    } else {
      return `${formItem}`;
    }
  }

  protected createFormData(input: Record<string, unknown>): FormData {
    if (input instanceof FormData) {
      return input;
    }
    return Object.keys(input || {}).reduce((formData, key) => {
      const property = input[key];
      const propertyContent: any[] =
        property instanceof Array ? property : [property];

      for (const formItem of propertyContent) {
        const isFileType = formItem instanceof Blob || formItem instanceof File;
        formData.append(
          key,
          isFileType ? formItem : this.stringifyFormItem(formItem),
        );
      }

      return formData;
    }, new FormData());
  }

  public request = async <T = any, _E = any>({
    secure,
    path,
    type,
    query,
    format,
    body,
    ...params
  }: FullRequestParams): Promise<AxiosResponse<T>> => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const responseFormat = format || this.format || undefined;

    if (
      type === ContentType.FormData &&
      body &&
      body !== null &&
      typeof body === "object"
    ) {
      body = this.createFormData(body as Record<string, unknown>);
    }

    if (
      type === ContentType.Text &&
      body &&
      body !== null &&
      typeof body !== "string"
    ) {
      body = JSON.stringify(body);
    }

    return this.instance.request({
      ...requestParams,
      headers: {
        ...(requestParams.headers || {}),
        ...(type ? { "Content-Type": type } : {}),
      },
      params: query,
      responseType: responseFormat,
      data: body,
      url: path,
    });
  };
}

/**
 * @title SCB GSM Scan API
 * @version 1.0.0 (v1)
 *
 * Description de l'API SCB GSM Scan
 */
export class Api<
  SecurityDataType extends unknown,
> extends HttpClient<SecurityDataType> {
  api = {
    /**
     * @description ViewSet qui ne permet que GET (liste et détail) sur Group.
     *
     * @tags groups
     * @name GroupsList
     * @request GET:/api/auths/groups/
     */
    groupsList: (params: RequestParams = {}) =>
      this.request<Group[], any>({
        path: `/api/auths/groups/`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * @description ViewSet qui ne permet que GET (liste et détail) sur Group.
     *
     * @tags groups
     * @name GroupsRetrieve
     * @request GET:/api/auths/groups/{id}/
     */
    groupsRetrieve: (
      { id, ...query }: GroupsRetrieveParams,
      params: RequestParams = {},
    ) =>
      this.request<Group, any>({
        path: `/api/auths/groups/${id}/`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * @description ViewSet pour gérer les rôles. Seules les méthodes GET, POST, PATCH et DELETE sont autorisées.
     *
     * @tags roles
     * @name RolesList
     * @request GET:/api/auths/roles/
     */
    rolesList: (query: RolesListParams, params: RequestParams = {}) =>
      this.request<PaginatedRoleList, any>({
        path: `/api/auths/roles/`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * @description ViewSet pour gérer les rôles. Seules les méthodes GET, POST, PATCH et DELETE sont autorisées.
     *
     * @tags roles
     * @name RolesCreate
     * @request POST:/api/auths/roles/
     */
    rolesCreate: (data: RoleRequest, params: RequestParams = {}) =>
      this.request<Role, any>({
        path: `/api/auths/roles/`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description ViewSet pour gérer les rôles. Seules les méthodes GET, POST, PATCH et DELETE sont autorisées.
     *
     * @tags roles
     * @name RolesRetrieve
     * @request GET:/api/auths/roles/{slug}/
     */
    rolesRetrieve: (
      { slug, ...query }: RolesRetrieveParams,
      params: RequestParams = {},
    ) =>
      this.request<Role, any>({
        path: `/api/auths/roles/${slug}/`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * @description ViewSet pour gérer les rôles. Seules les méthodes GET, POST, PATCH et DELETE sont autorisées.
     *
     * @tags roles
     * @name RolesPartialUpdate
     * @request PATCH:/api/auths/roles/{slug}/
     */
    rolesPartialUpdate: (
      { slug, ...query }: RolesPartialUpdateParams,
      data: PatchedRoleRequest,
      params: RequestParams = {},
    ) =>
      this.request<Role, any>({
        path: `/api/auths/roles/${slug}/`,
        method: "PATCH",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description ViewSet pour gérer les rôles. Seules les méthodes GET, POST, PATCH et DELETE sont autorisées.
     *
     * @tags roles
     * @name RolesDestroy
     * @request DELETE:/api/auths/roles/{slug}/
     */
    rolesDestroy: (
      { slug, ...query }: RolesDestroyParams,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/auths/roles/${slug}/`,
        method: "DELETE",
        ...params,
      }),

    /**
     * @description Accès au token d’accès
     *
     * @tags session-check
     * @name SessionCheckRetrieve
     * @summary Check session
     * @request GET:/api/auths/session-check/
     */
    sessionCheckRetrieve: (params: RequestParams = {}) =>
      this.request<User, void>({
        path: `/api/auths/session-check/`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * @description Accès au token d’accès
     *
     * @tags token
     * @name TokenCreate
     * @summary Access token via HttpOnly cookie
     * @request POST:/api/auths/token/
     */
    tokenCreate: (data: TokenObtainPairRequest, params: RequestParams = {}) =>
      this.request<User, void>({
        path: `/api/auths/token/`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Rafraîchit le token d’accès en utilisant le refresh token stocké dans un cookie HttpOnly. Aucun paramètre n’est attendu dans la requête.
     *
     * @tags token
     * @name TokenRefreshCreate
     * @summary Refresh access token via HttpOnly cookie
     * @request POST:/api/auths/token/refresh/
     */
    tokenRefreshCreate: (params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/api/auths/token/refresh/`,
        method: "POST",
        ...params,
      }),

    /**
     * No description
     *
     * @tags users
     * @name UsersList
     * @request GET:/api/auths/users/
     */
    usersList: (query: UsersListParams, params: RequestParams = {}) =>
      this.request<PaginatedUserList, any>({
        path: `/api/auths/users/`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags users
     * @name UsersCreate
     * @request POST:/api/auths/users/
     */
    usersCreate: (data: UserRequest, params: RequestParams = {}) =>
      this.request<User, any>({
        path: `/api/auths/users/`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags users
     * @name UsersRetrieve
     * @request GET:/api/auths/users/{id}/
     */
    usersRetrieve: (
      { id, ...query }: UsersRetrieveParams,
      params: RequestParams = {},
    ) =>
      this.request<User, any>({
        path: `/api/auths/users/${id}/`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags users
     * @name UsersPartialUpdate
     * @request PATCH:/api/auths/users/{id}/
     */
    usersPartialUpdate: (
      { id, ...query }: UsersPartialUpdateParams,
      data: PatchedUserRequest,
      params: RequestParams = {},
    ) =>
      this.request<User, any>({
        path: `/api/auths/users/${id}/`,
        method: "PATCH",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags users
     * @name UsersDestroy
     * @request DELETE:/api/auths/users/{id}/
     */
    usersDestroy: (
      { id, ...query }: UsersDestroyParams,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/auths/users/${id}/`,
        method: "DELETE",
        ...params,
      }),

    /**
     * @description Get current user
     *
     * @tags users
     * @name GetCurrentUser
     * @summary Get current user
     * @request POST:/api/auths/users/current/
     */
    getCurrentUser: (data: EmailRequest, params: RequestParams = {}) =>
      this.request<User, any>({
        path: `/api/auths/users/current/`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags csv_line
     * @name CsvLinePartialUpdate
     * @request PATCH:/api/gsm_coverage/csv_line/{id}/
     */
    csvLinePartialUpdate: (
      { id, ...query }: CsvLinePartialUpdateParams,
      data: PatchedCSVLineRequest,
      params: RequestParams = {},
    ) =>
      this.request<CSVLine, any>({
        path: `/api/gsm_coverage/csv_line/${id}/`,
        method: "PATCH",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags gsm_data
     * @name GsmDataList
     * @request GET:/api/gsm_coverage/gsm_data/
     */
    gsmDataList: (query: GsmDataListParams, params: RequestParams = {}) =>
      this.request<GSMData[], any>({
        path: `/api/gsm_coverage/gsm_data/`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags gsm_scan
     * @name GsmScanList
     * @request GET:/api/gsm_coverage/gsm_scan/
     */
    gsmScanList: (query: GsmScanListParams, params: RequestParams = {}) =>
      this.request<PaginatedGSMScanList, any>({
        path: `/api/gsm_coverage/gsm_scan/`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags gsm_scan
     * @name GsmScanCreate
     * @request POST:/api/gsm_coverage/gsm_scan/
     */
    gsmScanCreate: (data: GSMScanRequest, params: RequestParams = {}) =>
      this.request<GSMScan, any>({
        path: `/api/gsm_coverage/gsm_scan/`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags gsm_scan
     * @name GsmScanRetrieve
     * @request GET:/api/gsm_coverage/gsm_scan/{id}/
     */
    gsmScanRetrieve: (
      { id, ...query }: GsmScanRetrieveParams,
      params: RequestParams = {},
    ) =>
      this.request<GSMScan, any>({
        path: `/api/gsm_coverage/gsm_scan/${id}/`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags gsm_scan
     * @name GsmScanPartialUpdate
     * @request PATCH:/api/gsm_coverage/gsm_scan/{id}/
     */
    gsmScanPartialUpdate: (
      { id, ...query }: GsmScanPartialUpdateParams,
      data: PatchedGSMScanRequest,
      params: RequestParams = {},
    ) =>
      this.request<GSMScan, any>({
        path: `/api/gsm_coverage/gsm_scan/${id}/`,
        method: "PATCH",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),
  };
}
