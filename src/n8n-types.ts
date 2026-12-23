// Minimal ambient declarations matching n8n-workflow v1 contracts so the node
// compiles cleanly offline with zero heavy runtime dependencies.
export type INodePropertyTypes =
  | "string"
  | "number"
  | "boolean"
  | "options"
  | "json";

export interface INodePropertyOptions {
  name: string;
  value: string | number | boolean;
  description?: string;
  action?: string;
}

export interface INodeProperties {
  displayName: string;
  name: string;
  type: INodePropertyTypes;
  default: unknown;
  required?: boolean;
  description?: string;
  placeholder?: string;
  noDataExpression?: boolean;
  typeOptions?: Record<string, unknown>;
  options?: INodePropertyOptions[];
  displayOptions?: {
    show?: Record<string, Array<string | number | boolean>>;
  };
}

export interface ICredentialDataDecryptedObject {
  [key: string]: string | number | boolean | undefined;
}

export interface IAuthenticateGeneric {
  type: "generic";
  properties: {
    headers?: Record<string, string>;
  };
}

export interface ICredentialTestRequest {
  request: {
    baseURL: string;
    url: string;
    method?: string;
  };
}

export interface ICredentialType {
  name: string;
  displayName: string;
  documentationUrl?: string;
  properties: INodeProperties[];
  authenticate?: IAuthenticateGeneric;
  test?: ICredentialTestRequest;
}

export interface INodeExecutionData {
  json: Record<string, unknown>;
  pairedItem?: { item: number };
}

export interface IExecuteFunctions {
  getInputData(): INodeExecutionData[];
  getNodeParameter(name: string, itemIndex: number, fallback?: unknown): unknown;
  getCredentials(name: string): Promise<ICredentialDataDecryptedObject>;
  helpers: {
    httpRequestWithAuthentication(
      credentialType: string,
      options: {
        method: "GET" | "POST";
        url: string;
        qs?: Record<string, string | number | boolean | undefined>;
        body?: Record<string, unknown>;
        json?: boolean;
      },
    ): Promise<Record<string, unknown>>;
  };
  continueOnFail(): boolean;
}

export interface INodeTypeDescription {
  displayName: string;
  name: string;
  group: string[];
  version: number;
  subtitle?: string;
  description: string;
  defaults: { name: string };
  inputs: string[];
  outputs: string[];
  credentials: Array<{ name: string; required: boolean }>;
  properties: INodeProperties[];
}

export interface INodeType {
  description: INodeTypeDescription;
  execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]>;
}
