import {configureStore} from '@reduxjs/toolkit';
import LoaderReducer from '../features/loader/loaderSlice'
import UserReducer from '../features/user/userSlice';

export const store = configureStore({
    reducer: {
        loader: LoaderReducer,
        users: UserReducer,
    },
});