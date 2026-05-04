import authorize from "../../tools/Auth";

export default {
    state() {
        return {
            orders: [],
            products: [],
            productLoading: false,
            orderLoading: false,
            orderHistoryLoading: false,
        };
    },
    getters: {
        products: (state) => state.products,
        productLoading: (state) => state.productLoading,
        orderLoading: (state) => state.orderLoading,
        orderHistoryLoading: (state) => state.orderHistoryLoading,
        allOrders: (state) => state.orders,
    },
    mutations: {
        SET_PRODUCTS(state, data) {
            state.products = data;
        },
        SET_ORDER_LOADING(state, status) {
            state.orderLoading = status;
        },
        SET_ORDERS(state, orders) {
            state.orders = orders;
        },
        SET_LOADING_STATUS(state, { key, status }) {
            state[key] = status;
        },
    },
    actions: {
        async fetchProducts({ commit }) {
            commit("SET_LOADING_STATUS", { key: 'productLoading', status: true });
            try {
                const res = await authorize.get("/api/products");
                commit("SET_PRODUCTS", res.data);
            } catch (err) {
                console.error("Product fetch error:", err);
            } finally {
               commit("SET_LOADING_STATUS", { key: 'productLoading', status: false });
            }
        },
        async submitOrder({ commit, dispatch }, orderData) {
            commit("SET_ORDER_LOADING", true);
            try {
                await authorize.post("/api/orders", orderData);
                await dispatch("fetchProducts");
                return { success: true, message: "Order placed successfully!" };
            } catch (err) {
                await dispatch("fetchProducts");
                return {
                    success: false,
                    message: err.response?.data?.error || "Order failed!",
                };
            } finally {
                commit("SET_ORDER_LOADING", false);
            }
        },
        async fetchOrderHistory({ commit }) {
            commit("SET_LOADING_STATUS", { key: 'orderHistoryLoading', status: true });
            // await new Promise(resolve => setTimeout(resolve, 3000));
            try {
                const res = await authorize.get("/api/orders");
                commit("SET_ORDERS", res.data);
                // console.log("Fetched orders:", res.data);
            } catch (err) {
                console.error("Order history fetch error:", err);
            } finally {
                commit("SET_LOADING_STATUS", { key: 'orderHistoryLoading', status: false });
            }
        },
    },
};
