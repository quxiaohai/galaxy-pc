export default {
    isClient() {
        return typeof window === 'object';
    },
    isServer() {
        return typeof window === 'undefined';
    },
    value() {
        return process.env.VUE_ENV;
    },
    isDev() {
        return process.env.NODE_ENV === 'development';
    }
}