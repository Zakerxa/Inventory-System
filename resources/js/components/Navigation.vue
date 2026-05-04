<template>
    <nav class="navbar custom navbar-expand-md">

        <div class="container-fluid">
            <div class="d-none d-md-block m-2" style="width:50px;"></div>
            <a class="navbar-brand c-default fw-bold ml-5" style="font-size: 25px;" href="#">

                {{ title }}
            </a>


            <div v-if="token" class="d-md-none ml-auto me-3">
                <span class="me-2 fw-bold d-none d-sm-inline text-uppercase">{{ authUser.name }}</span>
                <v-avatar color="indigo" size="35">
                    <span class="text-white text-uppercase" style="font-size: 14px;">
                        {{ authUser.name.charAt(0) }}
                    </span>
                </v-avatar>
            </div>

            <font-awesome-icon @click="toggleCollapse" class="navbar-toggler border-0 fw-bold c-default"
                style="font-size: 29px;" :icon="navIcon" aria-controls="navbarScroll">
            </font-awesome-icon>


            <!-- Desktop -->
            <div class="d-none d-lg-block navbar-collapse" :style="{ zIndex: 1 }">
                <ul class="navbar-nav m-auto my-2 my-md-0" style="--bs-scroll-height: 100px;">
                    <router-link v-show="token" v-for="(route, i) in router" :key="i"
                        class="nav-link c-default p-4 pt-3 pb-3 pt-md-2 pb-md-0" active-class="active"
                        aria-current="page" :to="route.path">
                        {{ $t(`btn.${route.name}`) }}
                    </router-link>
                </ul>


                <div v-if="token" class="d-flex align-items-center me-3">
                    <span class="me-2 fw-bold d-none d-sm-inline text-uppercase">{{ authUser.name }}</span>
                    <v-avatar color="indigo" size="35">
                        <span class="text-white text-uppercase" style="font-size: 14px;">
                            {{ authUser.name.charAt(0) }}
                        </span>
                    </v-avatar>
                </div>

                <!-- Setting Menu -->
                <div class="text-center">
                    <v-menu v-model="menu" :close-on-content-click="false" location="end"
                        style="z-index:9999;position:relative;">
                        <template v-slot:activator="{ props }">
                            <v-btn color="indigo" class="fw-bold" v-bind="props">
                                <font-awesome-icon class="lang-icon fa-2x" icon="fa-solid fa-bars" />
                            </v-btn>
                        </template>

                        <v-card min-width="300">
                            <v-list>
                                <v-list-item>
                                    <div class="v-list-item__content pl-2">
                                        Dark Mode
                                        <DarkMode />
                                    </div>
                                    <v-divider class="m-1"></v-divider>
                                </v-list-item>

                                <v-list-item>
                                    <div class="v-list-item__content pl-2">
                                        Language
                                        <Language class="pt-2 pb-2 pt-md-1 pb-md-0" @event="event" />
                                    </div>
                                </v-list-item>
                            </v-list>

                            <v-card-actions>
                                <v-spacer></v-spacer>
                                <button v-if="token" @click="logout"
                                    class="btn c-default border-0 p-4 pt-2 pb-2 fw-bold nav-link" active-class="active"
                                    aria-current="page">{{ $t('btn.logout') }}</button>
                                <router-link v-else @click="menu = false"
                                    class="nav-link c-default p-4 pt-2 pb-2 fw-bold" active-class="active"
                                    aria-current="page" to="/login">{{ $t('btn.login') }}</router-link>
                            </v-card-actions>
                        </v-card>
                    </v-menu>
                </div>


            </div>


            <!-- Mobile Menu -->
            <transition name="custom-collapse" @enter="enter" @before-enter="beforeEnter" @after-enter="afterEnter"
                @after-leave="afterLeave">
                <div v-if="isCollapseOpen" key="collapse" class="collapse navbar-collapse pt-3" style="z-index: 10; height: auto !important;""
                    id="navbarScroll" :class="{ show: isCollapseOpen }">

                    <v-list class="bg-transparent pa-0">

                        <v-list-item v-show="token" v-for="(route, i) in router" :key="i" :to="route.path" @click="closeCollapse"
                            class="nav-link-item py-3" active-class="v-list-item--active text-primary">
                            <v-list-item-title class="fw-bold text-uppercase">
                                {{ $t(`btn.${route.name}`) }}
                            </v-list-item-title>
                        </v-list-item>

                        <v-divider class="mx-2 my-1"></v-divider>

                        <v-list-item class="px-3 py-2">
                            <div class="v-list-item__content pl-2">
                                Dark Mode
                                <DarkMode />
                            </div>
                            <v-divider class="m-1"></v-divider>
                        </v-list-item>


                        <v-list-item class="py-3">
                            <v-btn v-if="token" @click="logout" variant="tonal" color="error" block class="fw-bold">
                                <font-awesome-icon icon="fa-solid fa-sign-out-alt" class="me-2" />
                                {{ $t('btn.logout') }}
                            </v-btn>

                            <v-btn v-else to="/login" @click="closeCollapse" variant="flat" color="primary" block
                                class="fw-bold">
                                {{ $t('btn.login') }}
                            </v-btn>
                        </v-list-item>

                        <v-list-item class="px-3 py-2">
                            <div class="w-100">
                                <span class="fw-bold d-block mb-2">Language</span>
                                <Language @event="event" />
                            </div>
                        </v-list-item>

                        <v-divider class="mx-2 my-1"></v-divider>

                    
                    </v-list>
                </div>
            </transition>	
        </div>
    </nav>
</template>

<script>
import { mapActions, mapGetters } from 'vuex'
import DarkMode from '../settings/DarkMode.vue'
import Language from '../settings/Language.vue'
export default {
    data() {
        return {
            menu: false,
            isCollapseOpen: false,
            title: "<Zakerxa/>",
            navIcon: 'fas fa-bars',
            navTran: 'transform: rotateZ(0deg);',
            navCheck: false,
            bsOffcanvas: '',
            router: [{
                name: "home",
                path: "/"
            },
            {
                name: "orders",
                path: "/orders"
            }
            ]
        }
    },
    computed: {
        ...mapGetters(['token', 'authUser']),
    },
    methods: {
        ...mapActions(['openInFacebookApp', 'openInWhatsApp', 'openInTelegram', 'openInPhone']),
        toggleCollapse() {
            $('#navbarScroll').collapse('toggle');
            this.isCollapseOpen = !this.isCollapseOpen;
            if (this.isCollapseOpen) this.navIcon = 'fas fa-xmark';
            else this.navIcon = 'fas fa-bars';
        },
        event() {
            this.menu = false;
            this.closeCollapse();
        },
        closeCollapse() {
            $('#navbarScroll').collapse('hide');
            this.navIcon = 'fas fa-bars';
            this.isCollapseOpen = false;
        },
        beforeEnter(el) {
            el.style.transition = 'height 0.3s ease-in';
            el.style.height = (el.scrollHeight) + 'px';
        },
        enter(el) {
            el.style.height = el.scrollHeight + 'px'; // Set height dynamically based on content height
        },
        afterEnter(el) {
            console.log("afterEnter", el.scrollHeight)
            el.style.transition = 'height 0.3s ease-out';
            el.style.height = el.scrollHeight + 'px';
        },
        afterLeave(el) {
            el.style.transition = '';
            el.style.height = '0';
        },
        logout() {
            this.menu = false;
            this.$store.dispatch('logout')
                .then(() => {
                    this.$router.push(this.$route.query.redirect || '/login');
                    this.closeCollapse();
                })
                .catch(() => console.log("Unauthorize User"));
        },
    },
    components: { Language, DarkMode },
    mounted() {

    }
}
</script>


<style lang="scss" scoped>
.rebackground {
    background: rgb(var(--v-theme-rebackground));
}

.brands-container {
    width: 45px;
}

.brands-color {
    color: var(--primary);
    border: 1px solid var(--primary);
    font-size: 17px;
    border-radius: 50%;
    padding: 5px;
}

.custom-collapse-enter-active,
.custom-collapse-leave-active {
    transition: height 0.5s ease;
    overflow: hidden;
}

.custom-collapse-enter,
.custom-collapse-leave-to {
    height: 0 !important;
    overflow: hidden;
}

.custom {
    background: rgb(var(--v-theme-defaultNav));
    position: sticky;
    z-index: 9999;
    width: 100%;
    top: 0px;
    transition: background-color 0.3s ease;
}


.nav-link {
    font-weight: bold;
    font-size: 17px;
    // &:hover {
    //     transition: transform 0.2s;
    //     transform: rotate(10deg);
    // }

    &:hover {
        color: #ffac9e;
    }

    &:active {
        transition: border-bottom .2s;
        color: #d6f0ff;
    }
}

.exact-active {
    font-weight: bold;
    cursor: pointer;
    color: var(--primary) !important;
}
</style>
