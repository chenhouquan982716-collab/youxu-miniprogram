import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const FIGMA_API_BASE = "https://api.figma.com/v1";
const FIGMA_TOKEN = process.env.FIGMA_ACCESS_TOKEN;

if (!FIGMA_TOKEN) {
  console.error("Error: FIGMA_ACCESS_TOKEN environment variable is required");
  process.exit(1);
}

const figmaClient = axios.create({
  baseURL: FIGMA_API_BASE,
  headers: {
    "X-Figma-Token": FIGMA_TOKEN,
  },
});

const server = new Server(
  {
    name: "figma-mcp-server",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

/**
 * List available tools.
 */
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "get_figma_file",
        description: "Get the JSON structure of a Figma file",
        inputSchema: {
          type: "object",
          properties: {
            fileKey: {
              type: "string",
              description: "The unique identifier for the Figma file",
            },
          },
          required: ["fileKey"],
        },
      },
      {
        name: "get_figma_nodes",
        description: "Get specific nodes from a Figma file",
        inputSchema: {
          type: "object",
          properties: {
            fileKey: {
              type: "string",
              description: "The unique identifier for the Figma file",
            },
            ids: {
              type: "array",
              items: { type: "string" },
              description: "Array of node IDs to retrieve",
            },
          },
          required: ["fileKey", "ids"],
        },
      },
      {
        name: "get_node_images",
        description: "Get rendered image URLs for specific nodes",
        inputSchema: {
          type: "object",
          properties: {
            fileKey: {
              type: "string",
              description: "The unique identifier for the Figma file",
            },
            ids: {
              type: "array",
              items: { type: "string" },
              description: "Array of node IDs to render",
            },
            format: {
              type: "string",
              enum: ["png", "jpg", "svg", "pdf"],
              default: "png",
              description: "The image format",
            },
            scale: {
              type: "number",
              default: 2,
              description: "The image scale (1-4)",
            },
          },
          required: ["fileKey", "ids"],
        },
      },
      {
        name: "get_file_styles",
        description: "Get global styles (color, text, etc.) from a Figma file",
        inputSchema: {
          type: "object",
          properties: {
            fileKey: {
              type: "string",
              description: "The unique identifier for the Figma file",
            },
          },
          required: ["fileKey"],
        },
      },
      {
        name: "get_file_components",
        description: "Get list of components from a Figma file",
        inputSchema: {
          type: "object",
          properties: {
            fileKey: {
              type: "string",
              description: "The unique identifier for the Figma file",
            },
          },
          required: ["fileKey"],
        },
      },
    ],
  };
});

/**
 * Handle tool calls.
 */
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    switch (name) {
      case "get_figma_file": {
        const { fileKey } = args as { fileKey: string };
        const response = await figmaClient.get(`/files/${fileKey}?depth=2`);
        return {
          content: [{ type: "text", text: JSON.stringify(response.data, null, 2) }],
        };
      }

      case "get_figma_nodes": {
        const { fileKey, ids } = args as { fileKey: string; ids: string[] };
        const response = await figmaClient.get(`/files/${fileKey}/nodes?ids=${ids.join(",")}`);
        return {
          content: [{ type: "text", text: JSON.stringify(response.data, null, 2) }],
        };
      }

      case "get_node_images": {
        const { fileKey, ids, format = "png", scale = 2 } = args as {
          fileKey: string;
          ids: string[];
          format?: string;
          scale?: number;
        };
        const response = await figmaClient.get(
          `/images/${fileKey}?ids=${ids.join(",")}&format=${format}&scale=${scale}`
        );
        return {
          content: [{ type: "text", text: JSON.stringify(response.data, null, 2) }],
        };
      }

      case "get_file_styles": {
        const { fileKey } = args as { fileKey: string };
        const response = await figmaClient.get(`/files/${fileKey}/styles`);
        return {
          content: [{ type: "text", text: JSON.stringify(response.data, null, 2) }],
        };
      }

      case "get_file_components": {
        const { fileKey } = args as { fileKey: string };
        const response = await figmaClient.get(`/files/${fileKey}/components`);
        return {
          content: [{ type: "text", text: JSON.stringify(response.data, null, 2) }],
        };
      }

      default:
        throw new Error(`Unknown tool: ${name}`);
    }
  } catch (error: any) {
    const errorMessage = error.response?.data?.message || error.message;
    return {
      isError: true,
      content: [{ type: "text", text: `Figma API Error: ${errorMessage}` }],
    };
  }
});

/**
 * Start the server using stdio transport.
 */
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Figma MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Server error:", error);
  process.exit(1);
});
