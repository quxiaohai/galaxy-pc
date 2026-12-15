import uuid from 'common/util/uuid';
import { HmacSHA256 } from 'common/util/hmac-sha256';

const verifyCodeCrypto = () => {
    try {
        const nonceStr = uuid();
        const timestamp = new Date().getTime();
        let key = 'TSGRP2gTjMEOUzY4FQr90N7fyMmNMRX0';
        let content = `nonce-str=${nonceStr}&timestamp=${timestamp}&key=${key}`;
        const HmacSHA256Result = HmacSHA256(key, content).toString();
        return {
            nonceStr,
            timestamp,
            HmacSHA256Result
        };
    } catch (error) {
        console.error(error);
        return {
            nonceStr: '',
            timestamp: '',
            HmacSHA256Result: ''
        };
    }
};

export default verifyCodeCrypto;
