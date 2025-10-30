import { Config } from 'tailwindcss';

declare const plugin: {
  (config?: Partial<Config>): {
    handler: () => void;
    config?: Partial<Config>;
  };
};

export default plugin;
