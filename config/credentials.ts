export type EnvName = 'qa' | 'dev' | 'prod';

export interface Credentials {
  username: string;
  password: string;
}

export const credentials: Record<EnvName, Credentials> = {
  qa: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
  dev: {
    username: 'problem_user',
    password: 'secret_sauce',
  },
  prod: {
    username: 'visual_user',
    password: 'secret_sauce',
  },
};

export const getCurrentEnvironment = (): EnvName => {
  const env = process.env.NODE_ENV as EnvName | undefined;
  return env && credentials[env] ? env : 'dev';
};

export const getCredentials = (env?: string): Credentials => {
  const environment = (env as EnvName) || getCurrentEnvironment();
  const creds = credentials[environment];

  if (!creds) {
    throw new Error(`No credentials found for environment: ${environment}`);
  }

  return creds;
};