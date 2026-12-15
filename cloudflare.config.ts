
import {
  bindings,
  defineConfig,
  defineWorker,
} from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "the-easy-eats-app",
    domains: ["app.theeasyeatsclub.com"],
workersDev: true,
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-03",

    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: [
        "/*",
        "!/_next/static/*",
        "!/*/_next/static/*",
      ],
    },

    env: {
      ASSETS: bindings.assets(),

      SHOPIFY_SHOP_DOMAIN: bindings.text(
        "theeasyeatsclub.com"
      ),

      SHOPIFY_CUSTOMER_CLIENT_ID: bindings.secret(),

      APP_URL: bindings.secret(),

      EEC_SESSION_SECRET: bindings.secret(),
    },
  }),
});
