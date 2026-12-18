import { createServer } from "node:http";
import { loadEnvFile } from "node:process";
import next from "next";

loadEnvFile(new URL("../.env.development", import.meta.url));

export default async function setup(project) {
  const hostname = "127.0.0.1";
  const app = next({ dev: false, hostname });
  await app.prepare();

  const server = createServer(app.getRequestHandler());

  try {
    await new Promise((resolve, reject) => {
      server.once("error", reject);
      server.listen(0, hostname, resolve);
    });
  } catch (error) {
    await app.close();
    throw error;
  }

  project.provide("baseUrl", `http://${hostname}:${server.address().port}`);

  return async () => {
    try {
      await new Promise((resolve, reject) => {
        server.close((error) => (error ? reject(error) : resolve()));
      });
    } finally {
      await app.close();
    }
  };
}
