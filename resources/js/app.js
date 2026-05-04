require('bootstrap');
window.$ = window.jQuery = require('jquery');
import { createApp } from 'vue';
import App from "./App.vue";
// import Router
import router from './router';
// import Store Vuex
import store from './store';
// import Authorization api
import authorize from './tools/Auth';
// import Cookie
import cookie from './tools/Cookie';
/* import Language */
import messages from './lang';
// import Vuetify
import vuetify from './vuetify';
/* import the fontawesome core */
import { library } from '@fortawesome/fontawesome-svg-core'
/* import font awesome icon component */
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
/* import specific icons */
import { faBolt, faCheck, faClock, faDollarSign, faStar, faCalendarCheck, faStreetView, faLocation, faBookOpen, faUser, faCircleCheck, faArrowLeftLong, faCalendarDays, faSliders, faMagnifyingGlass, faXmark, faHistory, faCheckCircle, faEyeSlash, faEye, faSearch, faBars, faAngleRight, faSignOut, faMobileScreen, faDesktop, faMapLocationDot, faAngleDown, faGlobe } from '@fortawesome/free-solid-svg-icons';
import { faTwitter, faYoutube, faInstagram, faFacebook, faSquareTwitter, faSquareYoutube, faSquareInstagram } from '@fortawesome/free-brands-svg-icons';
/* add icons to the library */
library.add(faBolt, faCheck, faClock, faDollarSign, faStar, faCalendarCheck, faStreetView, faLocation, faBookOpen, faUser, faCircleCheck, faArrowLeftLong, faCalendarDays, faSliders, faMagnifyingGlass, faTwitter, faYoutube, faInstagram, faFacebook, faSquareTwitter, faSquareYoutube, faSquareInstagram, faXmark, faGlobe, faBars, faAngleDown, faAngleRight, faSignOut, faHistory, faCheckCircle, faEye, faEyeSlash, faSearch, faMapLocationDot, faMobileScreen, faDesktop);

/* import createI18n from package */
import { createI18n } from 'vue-i18n/dist/vue-i18n.esm-bundler.js';
const i18n = createI18n({ locale: 'en', fallbackLocale: 'en', messages });
/*  Expose i18n instance on the window object */
window.i18n = i18n;


const app = createApp(App).use(router).use(store).use(vuetify).use(i18n);


app.use({ install: (app, options) => app.config.globalProperties.$ = require('jquery') });


// Create Global Vue Property
const global = app.config.globalProperties;
// Define Global CSRFTOKEN
global.CSRFTOKEN = document.head.querySelector("[name~=csrf-token][content]").content;;
// Define Global AUTHORIZE
global.$http = authorize;
// Define Global Cookie
global.$cookie = cookie;

app.component('font-awesome-icon', FontAwesomeIcon);
app.mount('#app');

app.config.errorHandler = (err) => {
    /* handle error */
    console.log(err);
}

// Add Global Array Remove Function
Array.prototype.remove = function() {
    var what, a = arguments,
        L = a.length,
        ax;
    while (L && this.length) {
        what = a[--L];
        while ((ax = this.indexOf(what)) !== -1) {
            this.splice(ax, 1);
        }
    }
    return this;
}