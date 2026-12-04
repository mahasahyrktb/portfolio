export class JsonProvider {
  // lang: optional sub-folder of data/ (e.g. 'en'); missing files fall back to data/*.json
  constructor(lang = '') { this.lang = lang; }
  async fetchJson(path) {
    const response = await fetch(new URL(`../../../data/${path}.json`, import.meta.url), { cache: 'no-cache' });
    return response.ok ? response.json() : null;
  }
  async get(resource) {
    const data = (this.lang && await this.fetchJson(`${this.lang}/${resource}`)) || await this.fetchJson(resource);
    if (!data) throw new Error(`Impossible de charger ${resource}`);
    return data;
  }
}
