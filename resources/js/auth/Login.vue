<template>
    <div class="container">
        <div class="row justify-content-center d-flex align-items-center" style="min-height: 85vh">
            <div class="col-11 col-sm-8 col-md-6 col-lg-4 text-center position-relative">
                <div v-show="loginLoading" class="overlayLoading">
                    <div class="row">
                        <p class="text-muted">Loading . . .</p>
                    </div>
                </div>
                <form @submit.prevent="submitLogin" class="card p-3 pt-4 pb-4 card-bg">
                    <h3 class="fw-bold pb-3">{{ $t("account.login") }}</h3>
                    <!-- Login Errors -->
                    <p v-if="loginErrors" class="alert alert-danger small p-2">
                        {{ loginErrors }}
                    </p>
                    <!-- GlobalNoti -->
                    <p v-if="globalNoti" class="alert alert-success small p-2">
                        {{ globalNoti }}
                    </p>

                    <div class="form-floating mb-3">
                        <input type="email" v-model="email" @keyup="checkPass" class="form-control card-bg" id="floatingInput" placeholder="name@example.com" required />
                        <label class="c-default" for="floatingInput">{{ $t("account.email") }}</label>
                    </div>
                    <div class="form-floating">
                        <input :type="checkPassword" v-model="password" @keyup="checkPass" class="form-control card-bg" id="floatingPassword" placeholder="Password" autocomplete="off" required />
                        <font-awesome-icon v-show="showicon" @click="eyecheck()" :icon="checkIcon" class="text-end position-absolute pt-2 pb-2" style="margin-right: 10px;cursor: pointer;bottom: 5px;right: 0;"></font-awesome-icon>
                        <label class="c-default" for="floatingPassword">{{ $t("account.password") }}</label>
                    </div>
                    <div class="mt-3">
                        <button :disabled="disPassword" class="btn btn-primary w-100" type="submit">
                            {{ $t("account.login") }}
                        </button>
                    </div>
                    <div class="mt-2">
                        <router-link class="btn btn-dark w-100" to="/register">{{ $t("account.register") }}</router-link>
                    </div>
                </form>
            </div>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
export default {
    data() {
        return {
            showicon: false,
            loginLoading: false,
            checkPassword: "password",
            checkIcon: "fa-solid fa-eye-slash",
            checkState: true,
            disPassword: true,
            password: "",
            email: "",
        };
    },
    computed: mapGetters(["token", "authUser", "loginErrors", "globalNoti"]),
    methods: {
        ...mapActions(["login", "gettingAuthUser"]),

        async submitLogin(e) {
            e.preventDefault();
            this.loginLoading = true;
            await this.login({ email: this.email, password: this.password }).catch(() =>  this.clearData());
            this.authRedirect();
        },
        authRedirect() {
            this.authUser ? this.$router.push(this.$route.query.redirect || "/") : this.clearData();
        },
        clearData() {
            this.loginLoading = false;
            this.showicon = false;
            this.password = "";
            this.email = "";
        },
        eyecheck() {
            this.checkState = !this.checkState;
            if (this.checkState) {
                this.checkPassword = "password";
                this.checkIcon = "fa-solid fa-eye-slash";
            } else {
                this.checkPassword = "text";
                this.checkIcon = "fa-solid fa-eye";
            }
        },
        checkPass() {
            if(this.password.length > 0) this.showicon = true;
            else this.showicon = false; 
            if (this.password.length >= 6) this.disPassword = false;
            else this.disPassword = true;
        },
    },
    beforeUnmount() {
        this.$store.commit("clearLoginError");
    },
    mounted() {
        this.checkPass();
    },
};
</script>

<style lang="scss">
.overlayLoading {
    position: absolute;
    height: 100%;
    width: 100%;
    z-index: 9999;
    border: none;
    border-radius: 5px;
    background: rgba(255, 255, 255, 0.749);

    div {
        justify-content: center;
        position: absolute;
        align-items: center;
        height: 100%;
        width: 100%;
        margin: 0;
        padding: 0;
    }
}
</style>
