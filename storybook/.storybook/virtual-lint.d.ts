declare module 'virtual:lint' {
  export type Level = 'off' | 'warn' | 'error';

  /** The parts of an Oxlint config that the rule editor reads. */
  export interface LintConfig {
    extends?: string[];
    plugins?: string[];
    jsPlugins?: (string | { name: string; specifier: string })[];
    rules?: Record<string, Level | [Level, ...unknown[]]>;
  }

  export interface Rule {
    /** As written in a config, like `outtrue/no-important`. */
    id: string;
    group: string;
    /** May contain `code` in backticks. */
    description?: string;
    url?: string;
    /** The names of the options the rule takes. */
    options?: string[];
  }

  /** Kit name to the contents of its `oxlint.json`. */
  export const configs: Record<string, LintConfig>;
  /** The rules any kit can use. */
  export const sharedRules: Rule[];
  /** Kit name to the rules in that kit's own plugins. */
  export const kitRules: Record<string, Rule[]>;
}
