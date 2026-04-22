// export * from './general'

import { getLanguage } from 'Lib';

import routes from './routes';

export const routesWording = routes.getWording(getLanguage());
