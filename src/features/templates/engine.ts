export class TemplateEngine {
  /**
   * Recursively scans document content to parse all unique {{variableName}} patterns.
   */
  static parseVariables(content: any): string[] {
    if (!content) return [];
    const rawText = typeof content === "string" ? content : JSON.stringify(content);
    const pattern = /\{\{([a-zA-Z0-9_]+)\}\}/g;
    const variables = new Set<string>();
    
    let match;
    while ((match = pattern.exec(rawText)) !== null) {
      if (match[1]) {
        variables.add(match[1]);
      }
    }
    return Array.from(variables);
  }

  /**
   * Replaces dynamic variables in the content with values from the prefill dictionary.
   * Walks AST text nodes when given a JSON document so quotes, backslashes, or
   * newlines in user values never corrupt JSON structure.
   */
  static renderTemplate(content: any, prefills: Record<string, string>): any {
    if (!content) return content;

    const replaceText = (text: string): string =>
      text.replace(/\{\{([a-zA-Z0-9_]+)\}\}/g, (_match, key: string) => {
        if (Object.prototype.hasOwnProperty.call(prefills, key)) {
          const val = prefills[key];
          return val !== undefined && val !== "" ? val : `[${key}]`;
        }
        return `[${key}]`;
      });

    if (typeof content === "string") {
      return replaceText(content);
    }

    const walk = (node: any): any => {
      if (Array.isArray(node)) {
        return node.map(walk);
      }
      if (node && typeof node === "object") {
        const copy: Record<string, any> = { ...node };
        if (typeof copy.text === "string") {
          copy.text = replaceText(copy.text);
        }
        if (Array.isArray(copy.content)) {
          copy.content = walk(copy.content);
        }
        return copy;
      }
      return node;
    };

    return walk(content);
  }
}
