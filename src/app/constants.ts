export enum HttpStatusCode {
  OK = 200,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  INTERNAL_SERVER_ERROR = 500,
  CREATED = 201,
  NO_CONTENT = 204,
}

export enum HttpStatus {
  SUCCESS = "success",
  ERROR = "error",
  UNDEFINED = "undefined",
  CLIENT_ERR = "client error",
  UNAUTHORIZED = "unauthorized",
  FORBIDDEN = "forbidden",
}

export enum AppEnvironments {
  LOCAL = "local",
  DEVELOPMENT = "development",
  STAGING = "staging",
  PRODUCTION = "production",
}

export enum AppConstants {
  API_BASE_VERSION = "v1",
}
