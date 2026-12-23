import type {
  IAuthenticateGeneric,
  ICredentialTestRequest,
  ICredentialType,
  INodeProperties,
} from "../n8n-types";

export class VelvetLoopApi implements ICredentialType {
  name = "velvetLoopApi";
  displayName = "VelvetLoop API";
  documentationUrl = "https://velvetloop.app/developers";
  properties: INodeProperties[] = [
    {
      displayName: "Base URL",
      name: "baseUrl",
      type: "string",
      default: "https://velvetloop.app",
      required: true,
      description: "VelvetLoop API origin (default https://velvetloop.app).",
    },
    {
      displayName: "API Key",
      name: "apiKey",
      type: "string",
      typeOptions: { password: true },
      default: "",
      required: true,
      placeholder: "vl_live_...",
      description: "Create a workspace API key at https://velvetloop.app/app/developers.",
    },
  ];
  authenticate: IAuthenticateGeneric = {
    type: "generic",
    properties: {
      headers: {
        Authorization: "=Bearer {{$credentials.apiKey}}",
      },
    },
  };
  test: ICredentialTestRequest = {
    request: {
      baseURL: "={{$credentials.baseUrl}}",
      url: "/api/v1/models",
      method: "GET",
    },
  };
}
