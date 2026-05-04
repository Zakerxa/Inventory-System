import { createStore } from "vuex";
import Language from "./modules/language";
import Login from "./modules/login";
import Logout from "./modules/logout";
import Register from "./modules/register";
import User from "./modules/user";
import Product from "./modules/product";
const store = createStore({
    modules: { Language, Login, Logout, Register, User, Product },
    state() {
        return {
            token: localStorage.getItem("auth") || null,
            authUser: null,
            globalNoti: "",
        };
    },
    getters: {
        token: (state) => state.token,
        authUser: (state) => state.authUser,
        csrf: (state) => state.csrf,
        globalNoti: (state) => state.globalNoti,
    },
    mutations: {
        updateAuthorize(state, payload) {
            if (payload) localStorage.setItem("auth", payload.token);
            state.token = localStorage.getItem("auth") || null;
            state.authUser = payload ? payload.user : null;
        },
        removeAuthorize(state, payload = null) {
            localStorage.removeItem("auth");
            state.token = null;
            state.authUser = null;
            if (window.location.pathname !== "/login") {
                window.location.href = "/login";
            }
        },
        globalMessage(state, payload) {
            state.globalNoti = payload;
        },
        updatecsrf(state, payload) {
            state.csrf = payload;
        },
        globalNoti(state, payload) {
            state.globalNoti = payload;
        },
    },
    actions: {
        csrf({ state, commit, rootState }) {
            return new Promise((resolve, reject) => {
                fetch("/api/v1/zakerxa")
                    .then((res) => res.json())
                    .then((res) => {
                        if (res != state.csrf) {
                            console.log("Generate CSRF => ", res);
                            commit("updatecsrf", res);
                            resolve(res);
                        } else reject(state.csrf);
                    });
            });
        },
    },
});

export default store;
