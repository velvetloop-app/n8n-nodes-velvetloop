import type {
  IExecuteFunctions,
  INodeExecutionData,
  INodeType,
  INodeTypeDescription,
} from "../../n8n-types";

export class VelvetLoop implements INodeType {
  description: INodeTypeDescription = {
    displayName: "VelvetLoop",
    name: "velvetLoop",
    group: ["transform"],
    version: 1,
    subtitle: '={{$parameter["operation"]}}',
    description:
      "Character-locked AI media studio, Auto-Edited 9:16 Reels, 100% auto-refunds, and Fanvue Vault sync.",
    defaults: {
      name: "VelvetLoop",
    },
    inputs: ["main"],
    outputs: ["main"],
    credentials: [
      {
        name: "velvetLoopApi",
        required: true,
      },
    ],
    properties: [
      {
        displayName: "Operation",
        name: "operation",
        type: "options",
        noDataExpression: true,
        options: [
          {
            name: "List Characters",
            value: "listCharacters",
            description: "List locked characters in your VelvetLoop workspace.",
            action: "List locked characters",
          },
          {
            name: "Generate Image or Video",
            value: "createGeneration",
            description:
              "Start a character-locked generation across 14 open models with 100% auto-refund on failure or upstream block.",
            action: "Generate image or video",
          },
          {
            name: "Get Generation Status",
            value: "getGeneration",
            description:
              "Poll a generation job by ID, including refundedCredits and outputUrls.",
            action: "Get generation status",
          },
          {
            name: "Render Auto-Edited 9:16 Reel",
            value: "renderReel",
            description:
              "Turn 1 to 6 generated clips into cut, hook-titled 9:16 Reels at 0 extra edit credits.",
            action: "Render auto-edited 9:16 reel",
          },
          {
            name: "Sync Asset to Fanvue Vault",
            value: "syncToFanvueVault",
            description:
              "Upload a completed generation output directly into a Fanvue Vault folder.",
            action: "Sync asset to Fanvue Vault",
          },
        ],
        default: "createGeneration",
      },
      {
        displayName: "Model ID",
        name: "modelId",
        type: "options",
        displayOptions: { show: { operation: ["createGeneration"] } },
        options: [
          { name: "Seedream 5.5 (Photo · 15 credits)", value: "seedream-5.5" },
          { name: "Z-Image Pro (Photo · 8 credits)", value: "z-image-pro" },
          { name: "Seedream 5.0 Pro (Photo · 30 credits)", value: "seedream-5.0-pro" },
          { name: "MiniMax H3 (Video 768p · 30 credits/5s)", value: "minimax-h3" },
          { name: "Wan 3.0 (Video 720p · 160 credits/5s)", value: "wan-3.0" },
          { name: "Seedance 2.5 Flash (Video 480p · 145 credits/5s)", value: "seedance-2.5-flash" },
          { name: "Seedance 2.5 (Video · 175+ credits/5s)", value: "seedance-2.5" },
          { name: "Wan 3.0 Pro 4K (Creator+ · 285+ credits/5s)", value: "wan-3.0-pro-4k" },
        ],
        default: "minimax-h3",
        required: true,
      },
      {
        displayName: "Character ID",
        name: "characterId",
        type: "string",
        displayOptions: { show: { operation: ["createGeneration"] } },
        default: "",
        description: "Optional Character Lock ID from List Characters.",
      },
      {
        displayName: "Prompt",
        name: "prompt",
        type: "string",
        displayOptions: { show: { operation: ["createGeneration"] } },
        default: "",
        required: true,
        description: "Scene direction prompt for your locked persona.",
      },
      {
        displayName: "Resolution",
        name: "resolution",
        type: "string",
        displayOptions: { show: { operation: ["createGeneration"] } },
        default: "720p",
        description: "Target resolution supported by the selected model (e.g., 480p, 720p, 1080p, 2K).",
      },
      {
        displayName: "Duration (Seconds)",
        name: "durationSeconds",
        type: "number",
        displayOptions: { show: { operation: ["createGeneration"] } },
        default: 5,
        description: "Clip length in seconds for video models (1 to 30).",
      },
      {
        displayName: "Idempotency Key",
        name: "idempotencyKey",
        type: "string",
        displayOptions: {
          show: { operation: ["createGeneration", "renderReel"] },
        },
        default: "={{'n8n-' + $execution.id + '-' + $itemIndex}}",
        required: true,
        description: "Unique key (8-128 chars) preventing duplicate charges on retries.",
      },
      {
        displayName: "Generation ID",
        name: "generationId",
        type: "string",
        displayOptions: {
          show: { operation: ["getGeneration", "syncToFanvueVault"] },
        },
        default: "",
        required: true,
      },
      {
        displayName: "Source Generation IDs (JSON Array)",
        name: "sourceGenerationIds",
        type: "json",
        displayOptions: { show: { operation: ["renderReel"] } },
        default: "[]",
        required: true,
        description: "Array of 1 to 6 completed video generation IDs.",
      },
      {
        displayName: "Template ID",
        name: "templateId",
        type: "string",
        displayOptions: { show: { operation: ["renderReel"] } },
        default: "nightlife-flash",
      },
      {
        displayName: "Audio Mode",
        name: "audioMode",
        type: "options",
        displayOptions: { show: { operation: ["renderReel"] } },
        options: [
          { name: "Trending Audio Ready (Mute)", value: "trending_mute" },
          { name: "Cleared Background Music", value: "bgm" },
        ],
        default: "trending_mute",
      },
      {
        displayName: "Hook Variations (JSON Array)",
        name: "hookVariations",
        type: "json",
        displayOptions: { show: { operation: ["renderReel"] } },
        default: '[{"line1":"POV: late night espresso"},{"line1":"3 outfits, 1 suitcase"},{"line1":"Weekend city walk"}]',
        description: "Generate up to 10 hook variations (3 recommended for Trial Reels) at 0 extra edit credits.",
      },
      {
        displayName: "Output Index",
        name: "outputIndex",
        type: "number",
        displayOptions: { show: { operation: ["syncToFanvueVault"] } },
        default: 0,
      },
      {
        displayName: "Fanvue Vault Folder Name",
        name: "folderName",
        type: "string",
        displayOptions: { show: { operation: ["syncToFanvueVault"] } },
        default: "",
        description: "Optional named folder inside Fanvue Vault.",
      },
      {
        displayName: "Connection ID",
        name: "connectionId",
        type: "string",
        displayOptions: { show: { operation: ["syncToFanvueVault"] } },
        default: "",
        description: "Optional Fanvue connection ID for multi-account workspaces.",
      },
    ],
  };

  async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
    const items = this.getInputData();
    const creds = await this.getCredentials("velvetLoopApi");
    const baseUrl = String(creds.baseUrl ?? "https://velvetloop.app").replace(
      /\/+$/,
      "",
    );
    const out: INodeExecutionData[] = [];

    for (let i = 0; i < items.length; i += 1) {
      try {
        const operation = String(this.getNodeParameter("operation", i));
        let response: Record<string, unknown>;

        if (operation === "listCharacters") {
          response = await this.helpers.httpRequestWithAuthentication(
            "velvetLoopApi",
            {
              method: "GET",
              url: `${baseUrl}/api/v1/characters`,
              json: true,
            },
          );
        } else if (operation === "createGeneration") {
          const characterId = String(
            this.getNodeParameter("characterId", i, "") ?? "",
          ).trim();
          const body: Record<string, unknown> = {
            modelId: String(this.getNodeParameter("modelId", i)),
            prompt: String(this.getNodeParameter("prompt", i)),
            resolution: String(this.getNodeParameter("resolution", i, "720p")),
            durationSeconds: Number(
              this.getNodeParameter("durationSeconds", i, 5),
            ),
            sourceContext: "api",
            idempotencyKey: String(this.getNodeParameter("idempotencyKey", i)),
          };
          if (characterId) {
            body.characterId = characterId;
          }
          response = await this.helpers.httpRequestWithAuthentication(
            "velvetLoopApi",
            {
              method: "POST",
              url: `${baseUrl}/api/v1/generations`,
              body,
              json: true,
            },
          );
        } else if (operation === "getGeneration") {
          const id = encodeURIComponent(
            String(this.getNodeParameter("generationId", i)),
          );
          response = await this.helpers.httpRequestWithAuthentication(
            "velvetLoopApi",
            {
              method: "GET",
              url: `${baseUrl}/api/v1/generations/${id}`,
              json: true,
            },
          );
        } else if (operation === "renderReel") {
          const rawSources = this.getNodeParameter("sourceGenerationIds", i);
          const rawHooks = this.getNodeParameter("hookVariations", i);
          const sourceGenerationIds =
            typeof rawSources === "string"
              ? (JSON.parse(rawSources) as string[])
              : (rawSources as string[]);
          const hookVariations =
            typeof rawHooks === "string"
              ? (JSON.parse(rawHooks) as Array<{ line1: string; line2?: string }>)
              : (rawHooks as Array<{ line1: string; line2?: string }>);

          response = await this.helpers.httpRequestWithAuthentication(
            "velvetLoopApi",
            {
              method: "POST",
              url: `${baseUrl}/api/v1/reels`,
              body: {
                sourceGenerationIds,
                templateId: String(
                  this.getNodeParameter("templateId", i, "nightlife-flash"),
                ),
                audioMode: String(
                  this.getNodeParameter("audioMode", i, "trending_mute"),
                ),
                hookVariations,
                idempotencyKey: String(
                  this.getNodeParameter("idempotencyKey", i),
                ),
              },
              json: true,
            },
          );
        } else if (operation === "syncToFanvueVault") {
          const folderName = String(
            this.getNodeParameter("folderName", i, "") ?? "",
          ).trim();
          const connectionId = String(
            this.getNodeParameter("connectionId", i, "") ?? "",
          ).trim();
          const body: Record<string, unknown> = {
            generationId: String(this.getNodeParameter("generationId", i)),
            outputIndex: Number(this.getNodeParameter("outputIndex", i, 0)),
          };
          if (folderName) body.folderName = folderName;
          if (connectionId) body.connectionId = connectionId;

          response = await this.helpers.httpRequestWithAuthentication(
            "velvetLoopApi",
            {
              method: "POST",
              url: `${baseUrl}/api/v1/fanvue/sync`,
              body,
              json: true,
            },
          );
        } else {
          throw new Error(`Unsupported operation: ${operation}`);
        }

        out.push({ json: response, pairedItem: { item: i } });
      } catch (err) {
        if (this.continueOnFail()) {
          out.push({
            json: {
              ok: false,
              error: err instanceof Error ? err.message : String(err),
            },
            pairedItem: { item: i },
          });
          continue;
        }
        throw err;
      }
    }

    return [out];
  }
}
