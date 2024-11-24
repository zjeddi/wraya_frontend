export const environment: {
    appVersion: string,
    production: boolean;
    title: string;
    apiPathRoot: string;
    userURL: string;
} = {
    appVersion: require('../../package.json').version + '--dev',
    production: false,
    title: 'Dev Environment Variables',
    apiPathRoot: 'http://www.newraya.com/school/',
    userURL: 'https://user-dev.company.com/users/',
};
