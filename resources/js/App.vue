<template>

    <div v-if="loading" class="loading">
        <!-- Show Loading if Data not ready yet -->
        <div class="row d-flex align-items-center p-0 m-0" style="height:100vh;width:100vw;">
            <div class="col-12 text-center p-0">
                <!-- <img style="width: 140px;height:50px" src="/images/logo.png" alt=""> -->
                <h1>{{ loadingIcon }}</h1>
            </div>
        </div>
    </div>
    <v-app v-else>

        <Navigation />

        <router-view />
    
    </v-app>

</template>

<script>
import { mapGetters, mapActions, mapMutations } from 'vuex';
import { useTheme } from 'vuetify';
import Navigation from './components/Navigation.vue';
import DarkMode from './tools/DarkMode';
export default {
    data() {
        return {
            loadingIcon: '<Zakerxa/>',
            loading: true,
            fetchMetrics: false,
            DOMContentLoaded: false,
            theme: useTheme(),
        }
    },
    components: {
        Navigation
    },
    methods: {
        ...mapActions(['gettingAuthUser']),
        ...mapMutations(['getLanguage']),
    },
    created() {
        // Initiate the Setting Dark Mode & Language
        this.theme.global.name = DarkMode.getMode();
        this.getLanguage({ $i18n: this.$i18n, $t: this.$t });
    },
    async mounted() {
        if (localStorage.getItem('auth')) await this.gettingAuthUser();
        this.$nextTick(() =>  setTimeout(() => this.loading = false, 1000));
    },
}
</script>

<style lang="scss">
$primary-color : #141516;
$default-color: rgba(var(--v-theme-defaultColor), 1);
$default-background: rgba(var(--v-theme-defaultBg), 1);
$card-bg: rgba(var(--v-theme-cardBg));


* {
    padding: 0;
    margin: 0;
}

:root {
    --font: "Inter", sans-serif;
    --primary: #2d7ade;
    --secondary: #FFD32B;
    --bg: #F9F5FF;
}

.c-default {
    color: $default-color;
}

.bg-default {
    background: $default-background;
}

.card-bg {
    background: $card-bg;
}

.divider {
    min-height: 15vh;
}

.loading {
    z-index: 10;
    position: fixed;
    height: 100vh;
    width: 100vw;
}

.v-enter-active,
.v-leave-active {
    transition: opacity 0.5s ease;
}

.v-enter-from,
.v-leave-to {
    opacity: 0;
}


.bounce-enter-active {
    animation: bounce-in 0.5s;
}

.bounce-leave-active {
    animation: bounce-in 0.5s reverse;
}

@keyframes bounce-in {
    0% {
        transform: scale(0);
    }

    50% {
        transform: scale(1.25);
    }

    100% {
        transform: scale(1);
    }
}
</style>
