import { createStore, applyMiddleware, compose } from 'redux';
import { logger } from 'redux-logger';
import thunk from 'redux-thunk';
import { persistState } from 'redux-devtools';
import rootReducer from '../app/redux/reducers';
import { checkToken, setToken, api } from '../middlewares';
import DevTools from './DevTools';

function getDebugSessionKey() {
    const matches = window.location.href.match(/[?&]debug_session=([^&#]+)\b/);
    return matches && matches.length > 0 ? matches[1] : null;
}

export default function (initialState) {
    const middlewares = [checkToken, setToken, api, thunk, logger];

    const store = createStore(rootReducer, initialState, compose(applyMiddleware(...middlewares), DevTools.instrument(), persistState(getDebugSessionKey())));

    if (module.hot) {
        module.hot.accept('../app/redux/reducers', () => store.replaceReducer(rootReducer));
    }

    return store;
}
