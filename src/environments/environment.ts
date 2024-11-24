export const environment: {
    appVersion: string,
    production: boolean;
    title: string;
    apiPathRoot: string;
    userURL: string;
  } = {
    appVersion: require('../../package.json').version + '--dev',
    production: false,
    title: 'Local Environment Variables',
    apiPathRoot: 'http://localhost:3000/',
    userURL: 'https://user-dev.company.com/users/',
  };
  