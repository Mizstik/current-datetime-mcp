# current-datetime-mcp

This is an MCP server which allows LLMs to query today's date and time. I built it as my hello-world mcp, easy to understand.

# Installation

```
git clone https://github.com/Mizstik/current-datetime-mcp.git
cd current-datetime-mcp
npm install
```

Then add the following to the MCP config of your LLM frontend:

    "current-datetime-mcp": {
      "command": "node",
      "args": [
        "C:\\path\\to\\current-datetime-mcp\\main.js"
      ]
    }

Afterward, any model trained on tool-calling can make use of the tool.

![screenshot](https://github.com/Mizstik/mizstik.github.io/blob/master/current-datetime-mcp-screenshot.png?raw=true)
