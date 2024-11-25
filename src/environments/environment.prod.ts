export const environment: {
    appVersion: string,
    production: boolean;
    title: string;
    apiPathRoot: string;
    userURL: string;
} = {
    appVersion: require('../../package.json').version,
    production: true,
    title: 'Production Environment Variables',
    apiPathRoot: '',
    userURL: 'https://user-prod.company.com/users/',
};
