const BaseManager = {
    getParamsURL(params) {
        let allParam = {};
        const map_params = new URLSearchParams(params);
        for (let p of map_params) {
            if (Array.isArray(p) && p.length === 2) {
                allParam[p[0]] = p[1];
            }
        }
        return allParam;
    },
    mapObjToSearch(search) {
        let searchText = '';
        if (search && !Array.isArray(search) && typeof search === 'object') {
            for (const key in search) {
                if (searchText === '') {
                    searchText += '?' + key + '=' + search[key];
                } else searchText += '&' + key + '=' + search[key];
            }
        }
        return searchText;
    },
    getPathForMenu(pathname) {
        let mapPath = [];
        if (pathname === '/') {
            mapPath = [''];
        }

        if (pathname.startsWith('/')) {
            pathname = pathname.substring(1, pathname.length);

            const splitPathname = pathname.split('/');
            splitPathname.forEach((p) => {
                if (!p.startsWith(':')) {
                    mapPath.push(p);
                }
            });
        }

        return mapPath;
    },
};

export default BaseManager;
