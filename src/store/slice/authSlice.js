import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";


const storedAuth = localStorage.getItem('authData');
const parsedAuth = storedAuth ? JSON.parse(storedAuth) : null;

const initialState = parsedAuth
    ? {
        isLogin: parsedAuth.isLogin,
        token: parsedAuth.token,
        user: parsedAuth.user,
        error: null,
        status: 'idle',
    }
    : {
        isLogin: false,
        token: null,
        user: null,
        error: null,
        status: 'idle',
    };

export const loginUser = createAsyncThunk('auth/loginUser',
    async ({ username, password }) => {
        const response = await fetch('https://dummyjson.com/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username,
                password,
                expiresInMins: 30
            }),
        });
        if (!response.ok) {
            throw new Error('login Failed')
        } else {
            return response.json()

        }
    }
)



const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
  logout: (state) => {
  localStorage.removeItem("authData");
  state.isLogin = false;
  state.token = null;
  state.user = null;
  state.error = null;
  state.status = "idle";
},


    },
    extraReducers: (builder) => {
        builder
            .addCase(loginUser.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                const user = action.payload;
                const token = action.payload.accessToken;

                state.status = 'succeeded';
                state.isLogin = true;
                state.user = user;
                state.token = token;
                localStorage.setItem("authData", JSON.stringify({
                    token,
                    user,
                    isLogin: state.isLogin
                }));
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.status = 'failed';
                state.isLogin = false
                state.error = action.error.message;
            });
    },
})



export const { logout } = authSlice.actions;
export default authSlice.reducer;