<template>
    <div v-if="authUser" class="container justify-content-center">
        <ProductList />
    </div>
</template>

<script>
import ProductList from '../components/ProductList.vue';
import { mapGetters } from 'vuex';

export default {
    components: {
        ProductList
    },
    computed: {
        ...mapGetters(['authUser', 'globalNoti'])
    },
    beforeUnmount() {
       this.$store.commit('globalMessage', null)
    }
}
</script>