const useEmails = {
    // 国内
    '163.com': 'https://email.163.com/',
    '126.com': 'https://email.163.com/',
    'yeah.net': 'https://email.163.com/',
    'qq.com': 'https://mail.qq.com',
    'foxmail.com': 'https://mail.qq.com',
    'sina.com': 'https://mail.sina.com.cn',
    'sina.cn': 'https://mail.sina.com.cn',
    'sohu.com': 'https://mail.sohu.com',
    'tom.com': 'https://mail.tom.com',
    '163.net': 'https://mail.tom.com',
    '21cn.com': 'https://mail.21cn.com',
    'wo.cn': 'https://mail.wo.cn',
    'aliyun.com': 'https://mail.aliyun.com',
    '139.com': 'https://mail.10086.cn',
    '189.cn': 'https://webmail30.189.cn',
    // 国外
    'gmail.com': 'https://accounts.google.com/',
    'outlook.com': 'https://outlook.live.com',
    'hotmail.com': 'https://outlook.live.com',
    'yahoo.com': 'https://login.yahoo.com',
    'mail.com': 'https://www.mail.com',
    'aol.com': 'https://www.aol.com',
    'walla.com': 'https://friends.walla.co.il/login',
    'protonmail.com': 'https://protonmail.com',
    'zohomail.com': 'https://www.zoho.com/mail',
    'icloud.com': 'https://www.icloud.com',
    'inbox.com': 'https://wwww.inbox.com/tech'
};

/**********
 * @获取邮箱地址
 * @param email
 */

export default function (email) {
    const str = email.split('@')[1];
    if (useEmails[str]) {
        return useEmails[str];
    } else if (/^([\w|\d]+)/.test(str)) {
        return `http://mail.${RegExp.$1}.com`;
    }

    return email;
}