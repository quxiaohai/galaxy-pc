// /#/serviceCenter
export function routerPolyfill() {
    const url = window.location.href;
    if (url.indexOf('#/serviceCenter') > -1) {
        window.location.href = '/after-sale';
    }
}
