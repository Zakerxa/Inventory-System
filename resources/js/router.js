import { createRouter, createWebHistory } from "vue-router";
import store from "./store";

const routes = [{
        path: "/",
        name: "Home",
        component: require('./views/Home.vue').default,
        meta: { requiresAuth: true }
    },
    {
        path:"/orders",
        name:"Orders",
        component: require('./views/OrderHistory.vue').default,
        meta: { requiresAuth: true }    
    },
    {
        path: "/login",
        name: "Login",
        component: require('./auth/Login.vue').default,
        meta: { guest: true }
    },
    {
        path: "/register",
        name: "Register",
        component: require('./auth/Register.vue').default,
        meta: { guest: true }
    },
    {
        path: "/:pathMatch(.*)*",
        name: "PageNotFound",
        component: require('./views/PageNotFound.vue').default
    }
]

const router = createRouter({
    history: createWebHistory(process.env.BASH_URL),
    routes,
    linkActiveClass: "active",
    linkExactActiveClass: "exact-active",
    scrollBehavior(to, from, savedPosition) {
        if (to.hash) {
            return {
                el: to.hash,
                behavior: 'smooth',
            }
        } else {
            // Default behavior for other routes
            return savedPosition || { top: 0 };
        }
    }
});

router.beforeEach((to, from, next) => {
    const isAuthenticated = store.state.token; // Check if the user is authenticated based on the token in the store
    if (to.matched.some(record => record.meta.requiresAuth) && !isAuthenticated) {
        next({ name: 'Login'});
    } 
    else if (to.matched.some(record => record.meta.guest) && isAuthenticated) {
        next({ name: 'Home' });
    } 
    else {
        next();
    }
});

export default router;