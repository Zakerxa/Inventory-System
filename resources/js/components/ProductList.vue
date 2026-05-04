<template>
  <v-container class="py-4 mt-5">

    <v-row>
      <!-- Product List Section -->
      <v-col cols="12" md="8">
        <h3 class="text-h4 mb-5" :style="{ color: 'var(--v-theme-rebackground)' }">
          {{ $t('home.title') }}
        </h3>

        <v-card variant="flat" :color="themeColors.cardBg" class="border">
          <v-progress-linear v-if="productLoading" indeterminate color="primary"></v-progress-linear>

          <v-table v-else hover transition="fade-transition">
            <thead>
              <tr :style="{ backgroundColor: themeColors.secondaryBg }">
                <th class="font-weight-bold">{{ $t('home.name') }}</th>
                <th class="font-weight-bold">{{ $t('home.price') }}</th>
                <th class="font-weight-bold">{{ $t('home.stock') }}</th>
                <th class="font-weight-bold">{{ $t('home.actions') }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="product in products" :key="product.id">
                <td>{{ product.name }}</td>
                <td class="text-success font-weight-bold">${{ product.price }}</td>
                <td>
                  <v-chip size="small" :color="product.stock > 0 ? 'info' : 'error'" variant="tonal">
                    {{ product.stock }}
                  </v-chip>
                </td>
                <td>
                  <v-btn size="small" color="primary" :disabled="product.stock <= 0" @click="addToCart(product)"
                    variant="elevated">
                    {{ $t('home.addToOrder') }}
                  </v-btn>
                </td>
              </tr>
            </tbody>
          </v-table>
        </v-card>
      </v-col>

      <!-- Order/Cart Section -->
      <v-col cols="12" md="4">
        <v-card shadow="lg" class="border rounded-lg sticky-top mt-5">
          <v-card-item>
            <v-card-title class="text-h5 mb-4 d-flex align-center">
              <v-icon icon="fas fa-shopping-cart" class="me-2" size="small"></v-icon>
              {{ $t('home.neworders') }}
            </v-card-title>

            <!-- Cart Items List -->
            <v-list bg-color="transparent" class="px-0">
              <v-list-item v-for="(item, index) in cart" :key="item.id" class="px-0 py-2 border-bottom border-dashed">
                <v-list-item-title class="font-weight-bold d-flex justify-content-between">
                  <span>{{ item.name }}</span>
                  <span class="text-primary">${{ item.price * item.qty }}</span>
                </v-list-item-title>

                <v-list-item-subtitle class="mt-1 d-flex justify-content-between align-center">
                  <span>${{ item.price }} x {{ item.qty }}</span>
                  <v-btn size="x-small" variant="text" color="error" @click="removeFromCart(index)">
                    <font-awesome-icon icon="fas fa-2x fa-xmark" />
                  </v-btn>
                </v-list-item-subtitle>
              </v-list-item>
            </v-list>

            <!-- Order Summary -->
            <v-divider class="my-4"></v-divider>
            <div class="d-flex justify-content-between align-center mb-5 px-1">
              <span class="text-subtitle-1">{{ $t('home.totalamount') }}:</span>
              <span class="text-h5 font-weight-bold text-success">${{ totalPrice }}</span>
            </div>

            <!-- Place Order Button -->
            <v-btn block size="large" color="success" :disabled="cart.length === 0 || loading" :loading="loading"
              @click="placeOrder" class="font-weight-bold">
              {{ $t('home.placeorder') }}
            </v-btn>
          </v-card-item>
        </v-card>
      </v-col>
    </v-row>

    <!-- Success/Error Message Snackbar -->
    <v-snackbar v-model="snackbar" :color="snackbarColor" timeout="3000" elevation="24" location="top right"
      style="z-index: 9999;">
      <div class="d-flex align-center">
        <v-icon :icon="snackbarColor === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-triangle'"
          class="me-2"></v-icon>
        {{ snackbarText }}
      </div>

      <template v-slot:actions>
        <v-btn variant="text" @click="snackbar = false"> Close </v-btn>
      </template>
    </v-snackbar>

  </v-container>
</template>

<script>
import { mapGetters, mapActions } from "vuex";

export default {
  data() {
    return {
      cart: [],
      snackbar: false,
      snackbarText: '',
      snackbarColor: 'success',
      loading: false
    };
  },
  computed: {
    ...mapGetters(['products', 'productLoading', 'orderLoading', 'authUser']),
    themeColors() {
      return this.$vuetify.theme.current.colors;
    },
    totalPrice() {
      return this.cart.reduce(
        (total, item) => total + item.price * item.qty,
        0,
      );
    },
  },
  methods: {
    ...mapActions(["fetchProducts", "submitOrder", "gettingAuthUser"]),

    addToCart(product) {
      if (product.stock > 0) {
        product.stock = Number(product.stock) - 1;

        const item = this.cart.find((i) => i.id === product.id);
        if (item) {
          item.qty = Number(item.qty) + 1;
        } else {
          this.cart.push({ ...product, qty: 1 });
        }
      } else {
        alert("ပစ္စည်းပြတ်သွားပါပြီ");
      }
    },

    removeFromCart(index) {
      const item = this.cart[index];
      const product = this.products.find(p => p.id === item.id);
      if (product) {
         product.stock = Number(product.stock) + Number(item.qty);
      }
      this.cart.splice(index, 1);
    },

    async placeOrder() {

      if (this.loading || this.cart.length === 0) return;
      this.loading = true;

      const orderData = {
        items: this.cart.map(i => ({ product_id: i.id, quantity: i.qty }))
      };

      await this.gettingAuthUser(); // Ensure user is authenticated before placing order
      const result = await this.submitOrder(orderData);

      this.snackbarText = result.message;
      this.snackbarColor = result.success ? "success" : "error";
      this.snackbar = true;

      if (result.success) {
        this.cart = [];
      } else {
        this.cart = this.cart.filter(item => {
          const product = this.products.find(p => p.id === (item.product_id || item.id));
          if (product) {
            if (product.stock < item.qty) {
              if (product.stock > 0) {
                item.qty = product.stock;
                product.stock = 0;
                return true;
              } else {
                return false;
              }
            }
            return true;
          }
          return false;
        });
      }
      this.loading = false;
    }
    
  },
  async mounted() {
    await this.gettingAuthUser();
    this.fetchProducts();
  },
};
</script>
