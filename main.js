import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'

const server = new McpServer({
  name: "Current DateTime",
  version: "1.0.0"
})

server.registerTool(
  "current-datetime",
  {
    title: "Current Date/Time",
    description: "Get Current Date/Time",
    inputSchema: {}
  },
  async () => ({
    content: [{
      type: "text",
      text: new Date().toString()
    }]
  })
)

const transport = new StdioServerTransport()
server.connect(transport)
