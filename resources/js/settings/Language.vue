<template>
    <div>

        <v-list v-model:opened="open" class="p-0">

            <v-list-group value="Language">
                <template v-slot:activator="{ props }">
                    <v-list-item v-bind="props">
                        <template v-slot:prepend>
                            <font-awesome-icon class="lang-icon mr-3" icon="fa-solid fa-globe" />
                        </template>
                        Selected {{ $t(`language.${code}`) }}
                    </v-list-item>
                </template>

                <v-list-group v-for="(item, i) in items" :key="i">
                    <template v-slot:activator="{ props }">
                        <v-list-item @click="setLanguage(item.code, item.name)" v-bind="props">
                            <template v-slot:append>
                                <font-awesome-icon v-if="code == item.code" icon="fa-solid fa-check" class="mr-3" />
                            </template>
                            {{ $t(`language.${item.code}`) }}
                        </v-list-item>
                    </template>
                </v-list-group>

            </v-list-group>
        </v-list>

        <!-- <v-menu :style="{ zIndex: 9999 }">
            <template v-slot:activator="{ props }">
                <v-btn class="lang-btn p-0" v-bind="props" color="">
                    <div class="dropdown-toggle">
                        <span v-if="lang" class="fw-bold" style="font-size: 13px;" top=""><font-awesome-icon
                                class="lang-icon" icon="fa-solid fa-globe" /> {{ $t(`language.${code}`) }}</span>
                    </div>
                </v-btn>
            </template>

            <v-list :style="{ zIndex: 9999 }">
                <v-list-item @click="setLanguage(item.code, item.name)" v-for="(item, i) in items" :key="i">
                    <v-list-item-title>{{ $t(`language.${item.code}`) }}</v-list-item-title>
                </v-list-item>
            </v-list>
        </v-menu> -->
    </div>
</template>
<script>
import { mapGetters, mapMutations } from 'vuex';
export default {
    data() {
        return {
            open: ['Users'],
        }
    },
    computed: mapGetters(['lang', 'items', 'code']),
    methods: {
        ...mapMutations(['updateLanguage', 'checkLanguage', 'getLanguage']),
        setLanguage(code, name) {
            this.updateLanguage({ code: code, name: name, $i18n: this.$i18n, $t: this.$t });
            this.$emit('lang', code);
            this.$emit('event');
        }
    },
    mounted() {
        this.checkLanguage();
    }
}
</script>

<style lang="scss" scoped>
.lang-btn {
    min-width: 120px !important;
    max-width: 140px;
    border: none;
    box-shadow: 1px 3px 5px #ddd;
    text-align: start;
    position: relative;

    .lang-icon {
        color: var(--primary);
    }
}
</style>
