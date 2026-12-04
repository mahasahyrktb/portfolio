import { JsonProvider } from '../providers/json-provider.js?v=17';
export class PortfolioService {
  constructor(provider = new JsonProvider()) { this.provider = provider; }
  async load() {
    const keys = ['profile','skills','experiences','projects','education','certifications'];
    const values = await Promise.all(keys.map(key => this.provider.get(key)));
    return Object.fromEntries(keys.map((key, index) => [key, values[index]]));
  }
}
