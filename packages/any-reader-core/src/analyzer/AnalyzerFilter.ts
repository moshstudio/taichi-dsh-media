import { Analyzer } from './Analyzer';

export class AnalyzerFilter extends Analyzer {
  private _content!: string;
  private _url!: string;

  parse(content: string | string[]) {
    if (Array.isArray(content)) this._content = content.join('\n');
    else this._content = content;

    this._url = this._content;
  }

  async getString(rule: string): Promise<string> {
    return (await this.getStringList(rule)).join('');
  }

  // "(?:m3u8|mp4)(?:$|/|\\?|&)"
  async getStringList(rule: string): Promise<any[]> {
    const r = rule.split('@@');
    const reg = new RegExp(r[0]);

    if (reg.test(this._url)) {
      return [{ url: this._url }];
    }

    throw new Error('多阅不支持 @filter: 的浏览器嗅探。');
  }

  async getElements(rule: string): Promise<string[]> {
    return this.getStringList(rule);
  }
}
