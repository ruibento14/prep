// Prep — AI helper (Supabase Edge Function named "ai").
// Uses Google's Gemini API free tier. Needs the secret GEMINI_API_KEY (README step 4).
// Tasks:
//   import  — read a pasted recipe (text and/or a screenshot) into structured fields
//   url     — import a recipe from a website link (uses the page's recipe data when it has it)
//   macros  — estimate calories / protein / carbs / fat per serving from the ingredients

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });

const RECIPE_SHAPE = `{"title": string, "servings": number, "time_minutes": number or null,
 "meal_types": [one or more of "breakfast", "main" (lunch or dinner), "snack"],
 "tags": [up to 4 short lowercase tags like "chicken", "vegetarian", "high protein", "quick"],
 "ingredients": [one string per ingredient, quantity first, e.g. "2 cups rice", "1 lb chicken breast", "3 garlic cloves, minced"],
 "steps": [one short instruction per string, no numbering],
 "notes": string}`;

async function gemini(parts: unknown[]): Promise<any> {
  const key = Deno.env.get("GEMINI_API_KEY");
  if (!key) throw new HttpError(500, "AI is not configured (GEMINI_API_KEY missing)");
  const models = [Deno.env.get("GEMINI_MODEL"), "gemini-flash-latest", "gemini-2.5-flash"].filter(Boolean) as string[];
  let lastErr = "";
  for (const model of [...new Set(models)]) {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        contents: [{ role: "user", parts }],
        generationConfig: { responseMimeType: "application/json", temperature: 0.2 },
      }),
    });
    if (res.status === 404) { lastErr = `model ${model} not found`; continue; } // try the next model name
    if (res.status === 429) throw new HttpError(429, "rate limit reached, try again in a few minutes");
    if (!res.ok) throw new HttpError(502, `Gemini error ${res.status}: ${(await res.text()).slice(0, 200)}`);
    const out = await res.json();
    const text = (out?.candidates?.[0]?.content?.parts || []).map((p: any) => p.text || "").join("");
    try { return JSON.parse(text); } catch { const m = text.match(/\{[\s\S]*\}/); if (m) return JSON.parse(m[0]); }
    throw new HttpError(502, "AI returned something unreadable");
  }
  throw new HttpError(502, lastErr || "no Gemini model available");
}
class HttpError extends Error { constructor(public status: number, msg: string) { super(msg); } }

// ---------- recipe pages: read the schema.org Recipe data most recipe sites include ----------
function findRecipe(node: any): any {
  if (!node || typeof node !== "object") return null;
  if (Array.isArray(node)) { for (const n of node) { const r = findRecipe(n); if (r) return r; } return null; }
  const t = node["@type"]; const types = Array.isArray(t) ? t : [t];
  if (types.some((x: any) => String(x).toLowerCase() === "recipe")) return node;
  for (const k of ["@graph", "mainEntity", "itemListElement"]) { const r = findRecipe(node[k]); if (r) return r; }
  return null;
}
const isoMinutes = (s: any) => {
  const m = String(s || "").match(/P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?/i);
  if (!m) return null; const v = (+(m[1] || 0)) * 1440 + (+(m[2] || 0)) * 60 + (+(m[3] || 0)); return v || null;
};
const clean = (s: any) => String(s ?? "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();
function steps(ins: any): string[] {
  if (!ins) return [];
  if (typeof ins === "string") return ins.split(/\n+|(?<=\.)\s+(?=[A-Z])/).map(clean).filter(Boolean);
  if (Array.isArray(ins)) return ins.flatMap(steps);
  if (ins.itemListElement) return steps(ins.itemListElement);
  if (ins.text) return [clean(ins.text)];
  if (ins.name) return [clean(ins.name)];
  return [];
}
const imageOf = (img: any): string => {
  if (!img) return ""; if (typeof img === "string") return img;
  if (Array.isArray(img)) return imageOf(img[0]); return img.url || img["@id"] || "";
};
function mealFrom(cat: any): string[] {
  const s = (Array.isArray(cat) ? cat.join(" ") : String(cat || "")).toLowerCase();
  const out: string[] = [];
  if (/breakfast|brunch/.test(s)) out.push("breakfast");
  if (/snack|appetizer|dessert/.test(s)) out.push("snack");
  if (/main|dinner|lunch|entree|entrée|soup|salad/.test(s) || !out.length) out.push("main");
  return out;
}
function blockedHost(u: URL) {
  const h = u.hostname.toLowerCase();
  return h === "localhost" || h.endsWith(".local") || h.endsWith(".internal") || /^(127\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.|0\.)/.test(h) || h.includes(":");
}

async function fromUrl(raw: string) {
  let u: URL;
  try { u = new URL(raw); } catch { throw new HttpError(400, "That doesn't look like a link"); }
  if (!/^https?:$/.test(u.protocol) || blockedHost(u)) throw new HttpError(400, "That link can't be opened");
  const res = await fetch(u.href, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; PrepMealPlanner/1.0)", "Accept": "text/html,application/xhtml+xml" },
    redirect: "follow", signal: AbortSignal.timeout(12000),
  });
  if (!res.ok) throw new HttpError(400, `The site answered ${res.status}`);
  const html = (await res.text()).slice(0, 2_000_000);
  for (const m of html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    let data: any; try { data = JSON.parse(m[1].trim()); } catch { continue; }
    const r = findRecipe(data);
    if (!r) continue;
    const y = Array.isArray(r.recipeYield) ? r.recipeYield[0] : r.recipeYield;
    const servings = parseInt(String(y ?? "").match(/\d+/)?.[0] || "") || 4;
    const kw = typeof r.keywords === "string" ? r.keywords.split(",") : (r.keywords || []);
    return {
      title: clean(r.name), servings, time_minutes: isoMinutes(r.totalTime) || isoMinutes(r.cookTime) || null,
      meal_types: mealFrom(r.recipeCategory),
      tags: kw.map((k: string) => clean(k).toLowerCase()).filter((k: string) => k && k.length < 24).slice(0, 4),
      ingredients: (r.recipeIngredient || r.ingredients || []).map(clean).filter(Boolean),
      steps: steps(r.recipeInstructions), notes: "", source: u.href, image: imageOf(r.image),
    };
  }
  // No structured data: let the AI read the page text.
  const text = clean(html.replace(/<(script|style|nav|footer|header)[\s\S]*?<\/\1>/gi, " ")).slice(0, 20000);
  const v = await gemini([{ text: `Extract the recipe from this web page text. Reply with ONLY a JSON object in this shape:\n${RECIPE_SHAPE}\nIf there's no recipe, reply {"error":"no recipe found"}.\n\nPAGE TEXT:\n${text}` }]);
  if (v && !v.error) v.source = u.href;
  return v;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  try {
    // Only signed-in Prep users may use the AI.
    const auth = req.headers.get("Authorization") || "";
    const who = await fetch(`${Deno.env.get("SUPABASE_URL")}/auth/v1/user`, {
      headers: { Authorization: auth, apikey: Deno.env.get("SUPABASE_ANON_KEY") || "" },
    });
    if (!who.ok) return json({ error: "Please sign in" }, 401);

    const body = await req.json().catch(() => ({}));
    if (body.task === "url") return json(await fromUrl(String(body.url || "")));

    if (body.task === "import") {
      const parts: any[] = [{ text: `You extract recipes for a meal-planning app. Read the recipe in the text${body.image ? " and image" : ""} below and reply with ONLY a JSON object in this shape:\n${RECIPE_SHAPE}\nKeep the original quantities and units. If servings aren't given, estimate. If there's no recipe, reply {"error":"no recipe found"}.\n\nRECIPE TEXT:\n${String(body.text || "").slice(0, 15000) || "(see image)"}` }];
      if (body.image?.data) parts.push({ inline_data: { mime_type: body.image.mime || "image/jpeg", data: String(body.image.data) } });
      return json(await gemini(parts));
    }

    if (body.task === "macros") {
      const servings = Math.max(1, Number(body.servings) || 1);
      const ings = (Array.isArray(body.ingredients) ? body.ingredients : []).slice(0, 60).map((s: unknown) => "- " + String(s).slice(0, 200)).join("\n");
      if (!ings) return json({ error: "No ingredients" }, 400);
      const v = await gemini([{ text: `You are a nutrition estimator. Estimate the nutrition of this recipe using standard (USDA-style) values for each ingredient as listed (raw/uncooked weights unless stated). Reply with ONLY a JSON object:
{"items":[{"ingredient": string, "grams": number, "kcal": number, "protein": number, "carbs": number, "fat": number}],
 "total":{"kcal": number, "protein": number, "carbs": number, "fat": number, "fiber": number},
 "per_serving":{"kcal": number, "protein": number, "carbs": number, "fat": number, "fiber": number},
 "assumptions": "one short sentence on the main assumptions"}
Grams of protein/carbs/fat/fiber. Skip water. For "to taste" items like salt use typical small amounts. per_serving = total divided by ${servings}.

Recipe: ${String(body.title || "").slice(0, 120)}
Servings: ${servings}
Ingredients:
${ings}` }]);
      return json(v);
    }
    return json({ error: "Unknown task" }, 400);
  } catch (e) {
    const status = e instanceof HttpError ? e.status : 500;
    return json({ error: String((e as Error).message || e) }, status);
  }
});
