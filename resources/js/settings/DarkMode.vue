<template>
    <div>
        <div>
            <!-- <input @click="toggle" class="toggle" type="checkbox" :checked="!theme.global.current.dark"> -->
            <v-switch v-model="watching" @change="toggle" color="purple" :label="darkModeLabel" hide-details></v-switch>
        </div>
    </div>

    <v-overlay :model-value="overlay" class="align-center justify-center">
        <v-progress-circular color="primary" size="64" indeterminate></v-progress-circular>
    </v-overlay>

</template>

<script>
import { useTheme } from 'vuetify';
import DarkMode from '../tools/DarkMode';
export default {
    data() {
        return {
            watching: null,
            darkModeLabel: null,
            theme: useTheme(),
            overlay: false
        }
    },
    watch: {
        overlay(val) {
            val && setTimeout(() => {
                this.overlay = false
            }, 400)
        },
    },
    methods: {
        toggle() {
            this.mode == 'light' ? this.mode = 'dark' : this.mode = 'light';
            this.overlay = true;
            setTimeout(() => {
                this.setMode(this.mode);
                DarkMode.setMode(this.mode);
                this.mode == 'light' ? this.darkModeLabel = 'Disabled' : this.darkModeLabel = 'Enable'
            }, 300);
        },
        setMode(mode) {
            this.theme.global.name = mode;
        }
    },
    mounted() {
        this.setMode(this.mode);
    },
    created() {
        this.mode = DarkMode.getMode();
        this.mode == 'light' ? this.watching = false : this.watching = true;
        this.mode == 'light' ? this.darkModeLabel = 'Disabled' : this.darkModeLabel = 'Enable'
        // (function () {
        //     var ga = document.createElement('script');
        //     ga.type = 'text/javascript';
        //     ga.async = true;
        //     ga.src = 'https://' + 'zakerxa.github.io/Asia-LocalTimeZone/js/clock.js';
        //     var s = document.getElementsByTagName('script')[0];
        //     s.parentNode.insertBefore(ga, s);
        // })();
    }
}
</script>

<style lang="scss">
.v-selection-control__wrapper {
    height: 30px !important;
}

.v-switch .v-selection-control {
    max-height: 40px !important;
}

.toggle-container {
    --size: 2.5rem;
    border: 1px solid #ddd;
    border-radius: 999px;
    padding: 5px;
    width: var(--size);
    height: var(--size);
}

.toggle {
    --size: 1.7rem;
    padding: 3px;
    appearance: none;
    outline: none;
    cursor: pointer;

    width: var(--size);
    height: var(--size);
    box-shadow: inset calc(var(--size) * 0.33) calc(var(--size) * -0.25) 0;
    border-radius: 999px;
    color: hsl(0, 8%, 31%);

    transition: all 500ms;

    &:checked {
        --ray-size: calc(var(--size) * -0.4);
        --offset-orthogonal: calc(var(--size) * 0.65);
        --offset-diagonal: calc(var(--size) * 0.45);

        transform: scale(0.75);
        color: hsl(34, 100%, 75%);
        box-shadow:
            inset 0 0 0 var(--size),
            calc(var(--offset-orthogonal) * -1) 0 0 var(--ray-size),
            var(--offset-orthogonal) 0 0 var(--ray-size),
            0 calc(var(--offset-orthogonal) * -1) 0 var(--ray-size),
            0 var(--offset-orthogonal) 0 var(--ray-size),
            calc(var(--offset-diagonal) * -1) calc(var(--offset-diagonal) * -1) 0 var(--ray-size),
            var(--offset-diagonal) var(--offset-diagonal) 0 var(--ray-size),
            calc(var(--offset-diagonal) * -1) var(--offset-diagonal) 0 var(--ray-size),
            var(--offset-diagonal) calc(var(--offset-diagonal) * -1) 0 var(--ray-size),
        ;
    }
}

.toggle {
    z-index: 1;

    &:checked {
        &~.background {
            --bg: white;
        }

        &~.title {
            --color: hsl(40, 99%, 73%);
        }
    }
}
</style>
