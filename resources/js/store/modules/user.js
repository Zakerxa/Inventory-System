import authorize from '../../tools/Auth';
export default {
    actions: {
        async gettingAuthUser({ commit, state, rootState }) {
            try {
                const res = await authorize('api/user');
                if (res && res.data) {
                    rootState.authUser = res.data;
                    console.log("Authenticated user data fetched successfully.");
                    return res.data;
                } else {
                    rootState.authUser = null;
                    console.error("Failed to fetch authenticated user data.");
                    commit('removeAuthorize', null, { root: true });
                    throw new Error('User not found');
                }
            } catch (err) {
                rootState.authUser = null;
                console.error("Error fetching authenticated user data.", err);
                commit('removeAuthorize', null, { root: true });
                throw err; 
            }
        }
    }
}