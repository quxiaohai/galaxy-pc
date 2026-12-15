/************
 *  ReferralCandy 插件
 *  @params option
 *  {
 *      fname: Customer First Name
        lname: Customer Last Name
        email: Customer Email Address
        amount: Invoice Amount
        currency: Invoice Currency (3 letter code) eq: USD
        timestamp: Purchase Timestamp (UNIX time)
 *  }
 */
import md5 from 'lib/str/md5';

export default function(option) {
    const AppID = 'pm1ayelbp1m91y4i478wq81qs';
    const SecretKey = 'ac366ab3e699957bae3bbf1f08b69702';

    const node = document.createElement('div');
    node.id = 'refcandy-mint-' + Date.now();
    ['fname', 'lname', 'email', 'amount', 'currency', 'timestamp'].forEach(key => {
        node.setAttribute(`data-${key}`, option[key]);
    });
    node.setAttribute('data-app-id', AppID);
    node.setAttribute('data-signature', md5(`${option.email},${option.fname},${option.amount},${option.timestamp},${SecretKey}`));
    document.body.appendChild(node);

    window._referralCandy(document, node.id);
}