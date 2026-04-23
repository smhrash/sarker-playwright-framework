import { createMcpServer } from './pages/MCPServer';

const PORT = Number(process.env.MCP_PORT || 3001);
createMcpServer(PORT);
