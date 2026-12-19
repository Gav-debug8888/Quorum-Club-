import { buildApp } from './app.js';
import { loadConfig } from './config.js';
import { loggerOptions } from './logging.js';

const config = loadConfig();
// Never passes a test token issuer: only the test setup may (SR-095).
const app = buildApp({ logger: loggerOptions(config.logLevel), appEnv: config.appEnv });

try {
  await app.listen({ host: config.host, port: config.port });
} catch (err) {
  app.log.error(err);
  process.exit(1);
}

for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.once(signal, () => {
    void app.close().then(() => process.exit(0));
  });
}
