<template>
<div class="container">
    <div class="row justify-content-center d-flex align-items-center" style="min-height:85vh">
        <div class="col-11 col-sm-8 col-md-6 col-lg-4 text-center">

            <form v-if="stateOne" class="card p-3 pt-4 pb-4 card-bg">
                <h3 class="fw-bold pb-3">{{ $t('account.register') }}</h3>
                <p v-if="errors" class="alert alert-danger small p-2">{{errors}}</p>
                <div class="form-floating mb-3">
                    <input v-model="form.username" type="email" class="form-control card-bg" id="username" autocomplete="off" placeholder="Username" />
                    <label for="username">{{ $t('account.username') }}</label>
                </div>
                <div class="form-floating mb-3">
                    <input v-model="form.email" type="email" class="form-control card-bg" id="email" autocomplete="off" placeholder="name@example.com" />
                    <label for="email">{{ $t('account.email') }}</label>
                </div>
                <div class="mt-2">
                    <button @click="stateOne=false" class="btn btn-primary w-100" type="button">{{ $t('btn.next') }}</button>
                </div>
            </form>

            <form v-else @submit.prevent="submitRegister" class="card p-3 pt-4 pb-4 card-bg">
                <h3 class="fw-bold pb-3">{{ $t('account.register') }}</h3>
                <div class="form-floating mb-3">
                    <input v-model="form.phone" type="phone" class="form-control card-bg" id="Phone" autocomplete="off" placeholder="Phone" />
                    <label for="Phone">{{ $t('account.phone') }}</label>
                </div>
                <div class="form-floating mb-3">
                    <input v-model="form.password" type="password" class="form-control card-bg" id="floatingPassword" autocomplete="off" placeholder="Password" />
                    <label for="floatingPassword">{{ $t('account.password') }}</label>
                </div>
                <div class="mt-2">
                    <button @click="submitRegister" class="btn btn-success w-100" type="submit">{{ $t('account.register') }}</button>
                </div>
                <div class="mt-2">
                    <button @click="stateOne=true" class="btn btn-dark w-100" type="button">{{ $t('btn.back') }}</button>
                </div>
            </form>
        </div>
    </div>
</div>
</template>


<script>
import { mapGetters, mapActions } from 'vuex';
export default {
    data() {
        return {
            registerLoading : false,
            stateOne: true,
            form:{
                username: '',
                email : '',
                phone : '09',
                password:''
            }
        }
    },
    computed:mapGetters({errors:'registerErrors'}),
    methods:{
        ...mapActions(["register", "gettingAuthUser"]),

        submitRegister(e){
            e.preventDefault();
            this.registerLoading = true;
            this.register(this.form).then((res) => this.authRedirect()).catch(() => this.clearData());
        },
        authRedirect () {
            this.$router.push(this.$route.query.redirect || "/login")
            this.clearData();
        },
        clearData() {
            this.registerLoading = false;
            this.stateOne = true;
            this.form = {
                username: '',
                email: '',
                phone: '09',
                password: ''
            };
        },
    },
    beforeUnmount() {
        this.$store.commit('clearRegisterError');
        this.clearData();
    },
}
</script>


<style></style>
