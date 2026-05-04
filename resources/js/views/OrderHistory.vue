<template>
    <v-container class="mt-5">
        <v-row>
            <v-col cols="12">
                <h2 class="text-h4 mb-4" :style="{ color: 'var(--v-theme-rebackground)' }">
                    {{ $t('orders.title') }}
                </h2>

                <v-card variant="flat" :color="themeColors.cardBg" class="border">
                   <!-- 💡 Loading ပြရန်နေရာ -->
                    <v-progress-linear v-if="orderHistoryLoading" indeterminate color="primary"></v-progress-linear>

                    <!-- Loading မရှိမှ Table ပြမည် -->
                    <v-table v-else hover>
                        <thead>
                            <tr :style="{ backgroundColor: themeColors.secondaryBg }">
                                <th class="text-left font-weight-bold">{{ $t('orders.ordernumber') }}</th>
                                <th class="text-left font-weight-bold">{{ $t('orders.date') }}</th>
                                <th class="text-left font-weight-bold">{{ $t('orders.items') }}</th>
                                <th class="text-left font-weight-bold">{{ $t('orders.total') }}</th>
                                <th class="text-left font-weight-bold">{{ $t('orders.status') }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="order in allOrders" :key="order.id">
                                <td class="font-weight-medium text-primary">{{ order.order_number }}</td>
                                <td>{{ formatDate(order.created_at) }}</td>
                                <td>
                                    <v-chip  size="small"  variant="tonal"  color="info"  style="cursor: pointer" @click="showOrderDetails(order)">
                                        {{ order.items ? order.items.length : 0 }} Items
                                    </v-chip>
                                </td>
                                <td class="font-weight-bold text-success">${{ order.total_price }}</td>
                                <td>
                                    <v-chip :color="order.status === 'completed' ? 'success' : 'warning'" size="small" class="text-uppercase">
                                        {{ order.status }}
                                    </v-chip>
                                </td>
                            </tr>
                            <tr v-if="allOrders.length === 0">
                                <td colspan="5" class="text-center py-10">
                                    <v-icon icon="fas fa-box-open" size="large" class="mb-2 opacity-50"></v-icon>
                                    <p class="text-muted">No orders found.</p>
                                </td>
                            </tr>
                        </tbody>
                    </v-table>
                </v-card>
            </v-col>
        </v-row>

        <!-- Order Detail Dialog (Modal) -->
        <v-dialog v-model="detailDialog" max-width="600px">
            <v-card v-if="selectedOrder">
                <v-card-title :style="{ backgroundColor: themeColors.secondaryBg }" class="d-flex justify-space-between align-center pa-4">
                    <span>Order: {{ selectedOrder.order_number }}</span>
                    <v-btn icon="fas fa-times" variant="text" size="small" @click="detailDialog = false">
                        <font-awesome-icon icon="fas fa-3x fa-xmark" />
                    </v-btn>
                </v-card-title>
                
                <v-divider></v-divider>

                <v-card-text class="pa-0">
                    <v-table>
                        <thead>
                            <tr>
                                <th>{{ $t('orders.product') }}</th>
                                <th class="text-center">{{ $t('orders.price') }}</th>
                                <th class="text-center">{{ $t('orders.quantity') }}</th>
                                <th class="text-right">{{ $t('orders.subtotal') }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="item in selectedOrder.items" :key="item.id">
                                <td>{{ item.product?.name || 'N/A' }}</td>
                                <td class="text-center">${{ item.price }}</td>
                                <td class="text-center">{{ item.quantity }}</td>
                                <td class="text-right">${{ (item.price * item.quantity).toFixed(2) }}</td>
                            </tr>
                        </tbody>
                    </v-table>
                </v-card-text>

                <v-divider></v-divider>

                <v-card-actions class="pa-4">
                    <v-spacer></v-spacer>
                    <div class="text-h6 font-weight-bold text-success">
                        Total: ${{ selectedOrder.total_price }}
                    </div>
                </v-card-actions>
            </v-card>
        </v-dialog>

    </v-container>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
    name: 'OrderHistory',
    data() {
        return {
            detailDialog: false, 
            selectedOrder: null
        }
    },
    computed: {
        ...mapGetters(['authUser', 'globalNoti','allOrders', 'orderHistoryLoading']),
        themeColors() {
            return this.$vuetify.theme.current.colors;
        }
    },
    methods: {
        ...mapActions(['fetchOrderHistory','gettingAuthUser']),

        formatDate(dateString) {
            if (!dateString) return '';
            return new Date(dateString).toLocaleDateString('en-GB', {day: 'numeric',month: 'short',year: 'numeric'});
        },

        showOrderDetails(order) {
            this.selectedOrder = order;
            this.detailDialog = true;
        }
    },
    async mounted() {
        await this.gettingAuthUser();
        this.fetchOrderHistory();
    },
}
</script>

<style scoped>
.text-muted {
    opacity: 0.6;
}
</style>