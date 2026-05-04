export default {
    state() {
        return {
            registerError: ''
        }
    },
    getters: {
        registerErrors(state) {
            return state.registerError;
        }
    },
    mutations: {
        registerError(state, errors) {
            if (errors) {
                errors.password ? state.registerError = errors.password[0] : '';
                errors.email ? state.registerError = errors.email[0] : '';
                errors.username ? state.registerError = errors.username[0] : '';
                errors.phone ? state.registerError = errors.phone[0] : '';
            } else state.registerError = '';
        },
        clearRegisterError(state) {
            state.registerError = '';
        }
    },
    actions: {
        register({ commit, state, Rootstate }, payload) {
            return new Promise((resolve, reject) => {
                fetch('/api/user/register', {
                        method: 'post',
                        headers: {
                            "Accept": 'application/json',
                            "Content-Type": 'application/json',
                            "X-CSRF-Token": this.CSRFTOKEN
                        },
                        credentials: "same-origin",
                        body: JSON.stringify(payload)
                    })
                    .then(res => res.json())
                    .then(res => {
                        if (res.response == 'success') resolve(commit('globalMessage', 'Your registration is complete.\nTry to log in here.', { root: true }));
                        else reject(commit('registerError', res.errors))
                    })
                    .catch(err => reject(commit('registerError', err.errors)))
            })
        }
    }
}
