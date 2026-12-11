export class CookiesManagerWrapper {
    cookiesManager;
    cookies;
    enabler;
    constructor(cookiesManager, cookies, enabler) {
        this.cookiesManager = cookiesManager;
        this.cookies = cookies;
        this.enabler = enabler;
    }
    set(name, value, options) {
        if (!this.enabler()) {
            throw new DisabledError('access disabled');
        }
        if (this.cookies.indexOf(name) < 0) {
            throw new AccessDeniedError('access denied');
        }
        this.cookiesManager.set(name, value, options);
    }
    get(name, options) {
        if (!this.enabler()) {
            throw new DisabledError('access disabled');
        }
        if (this.cookies.indexOf(name) < 0) {
            throw new AccessDeniedError('access denied');
        }
        return this.cookiesManager.get(name, options);
    }
    remove(name, options) {
        if (this.cookies.indexOf(name) < 0) {
            throw new AccessDeniedError('access denied');
        }
        this.cookiesManager.remove(name, options);
    }
}
export class CookieError extends Error {
}
export class AccessDeniedError extends CookieError {
}
export class DisabledError extends CookieError {
}
//# sourceMappingURL=cookies-manager.js.map