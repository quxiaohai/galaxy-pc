export default {
    selectShopCart: state => {
        return state.shoppingCart.shopList.filter(todo => todo.checked);
    }
};
