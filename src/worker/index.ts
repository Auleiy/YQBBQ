import * as v1 from "./api/v1"

const apiIndexes: Record<string, any> = {
  'v1': v1
}

function camelToKebab(str: string): string {
  return str.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname;

    const split = path.split('/').filter(x => x.length > 0);

    const folder = split[0];

    if (folder === "api") {
      const version = split[1];
      const method = camelToKebab(split[2]);

      const mod = apiIndexes[version];
      const mth = mod.default?.[method];

      if (typeof mth !== "function") {
        return Response.json(null, {
          status: 404
        });
      }

      return await mth(request, env);
    }

    try {
      const staticResponse = await env.ASSETS.fetch(request);

      if (staticResponse.ok){
        return staticResponse;
      }
    }
    catch { }

    throw new Error(`Unable to fetch ${request.url}`);
  },
} satisfies ExportedHandler<Env>
