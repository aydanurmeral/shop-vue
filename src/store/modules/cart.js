export default {
  namespaced: true,
  state() {
    return {
      items: [],
      total: 0,
      qty: 0
    };
  },
  mutations: {
    addProductToCart(state, payload) {
      const productData = payload;
      const productInCartIndex = state.items.findIndex(
        (ci) => ci.productId === productData.id
      );

      if (productInCartIndex >= 0) {
        state.items[productInCartIndex].qty++;
      } else {
        state.items.push({
          productId: productData.id,
          title: productData.title,
          image: productData.image,
          price: productData.price,
          qty: 1
        });
      }

      state.qty++;
      state.total = Number((state.items.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
      )).toFixed(2));
    },
    removeProductFromCart(state, payload) {
      const prodId = payload.productId;
      const index = state.items.findIndex(item => item.productId === prodId);
      if (index >= 0) {
        state.items.splice(index, 1);
      }

      // Sepet boşsa sıfırla
      if (state.items.length === 0) {
        state.total = 0;
        state.qty = 0;
      } else {
        state.qty = state.items.reduce((sum, item) => sum + item.qty, 0);
        state.total = Number((state.items.reduce(
          (sum, item) => sum + item.price * item.qty,
          0
        )).toFixed(2));
      }
    }
  },
  actions: {
    addToCart(context, payload) {
      const products = context.rootGetters['prods/products'];
      const product = products.find(prod => prod.id === payload.id);
      if (product) context.commit('addProductToCart', product);
    },
    removeFromCart(context, payload) {
      context.commit('removeProductFromCart', payload);
    }
  },
  getters: {
    products(state) {
      return state.items;
    },
    totalSum(state) {
      return state.total.toFixed(2);
    },
    quantity(state) {
      return state.qty;
    }
  }
};
