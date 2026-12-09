import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { spawn, type ChildProcess } from "node:child_process";
import net from "node:net";
import path from "node:path";

function getAvailablePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on("error", reject);
    srv.listen(0, "127.0.0.1", () => {
      const address = srv.address();
      if (!address || typeof address === "string") {
        srv.close(() => reject(new Error("Não foi possível obter uma porta livre.")));
        return;
      }
      const { port } = address;
      srv.close((err) => (err ? reject(err) : resolve(port)));
    });
  });
}

async function waitForServer(url: string, proc: ChildProcess, timeoutMs = 20_000): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (proc.exitCode !== null) {
      throw new Error(`Servidor encerrou prematuramente com código ${proc.exitCode}`);
    }
    try {
      const res = await fetch(url);
      if (res.status > 0) return;
    } catch {
      // Servidor ainda inicializando
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Servidor não respondeu em ${url} dentro de ${timeoutMs}ms`);
}

function stopServer(proc: ChildProcess | undefined): Promise<void> {
  if (!proc || proc.exitCode !== null) return Promise.resolve();
  return new Promise((resolve) => {
    const forceKillTimer = setTimeout(() => {
      if (proc.exitCode === null) proc.kill("SIGKILL");
    }, 5_000);

    proc.once("exit", () => {
      clearTimeout(forceKillTimer);
      resolve();
    });
    proc.kill("SIGTERM");
  });
}

describe("Smoke test de produção", () => {
  let server: ChildProcess | undefined;
  let baseUrl = "";

  beforeAll(async () => {
    const port = await getAvailablePort();
    baseUrl = `http://127.0.0.1:${port}`;
    const nextBin = path.resolve(process.cwd(), "node_modules/.bin/next");

    server = spawn(nextBin, ["start", "-p", String(port), "-H", "127.0.0.1"], {
      cwd: process.cwd(),
      stdio: ["ignore", "pipe", "pipe"],
      env: { ...process.env, NODE_ENV: "production" },
    });

    await waitForServer(baseUrl, server);
  });

  afterAll(async () => {
    await stopServer(server);
  });

  it('retorna 200 na página inicial e exibe "Joel Lima Advocacia"', async () => {
    const response = await fetch(`${baseUrl}/`);
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(html).toContain("Joel Lima Advocacia");
  });

  it("retorna 404 para um endereço que não existe", async () => {
    const response = await fetch(`${baseUrl}/endereco-que-nao-existe-404`);

    expect(response.status).toBe(404);
  });
});
