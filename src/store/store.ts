import { combineReducers, createStore } from "redux";
import { reducerUser } from "./UsersReducer";
import {reducerCounter} from "./CounterReducer"
import { numberReducer } from "./RandomNumberReducer";
import { changeReducer } from "./ChangeReducer";
import { bgReducer } from "./bgReducer";
import { authReducer } from "./AuthReducer";
import { loginReducer } from "./LoginReducer";
export const rootReducer=combineReducers({
    users:reducerUser,
    counter:reducerCounter,
    numberRandom:numberReducer,
    change:changeReducer,
    color:bgReducer,
    auth:authReducer,
    login:loginReducer,
})
export const store=createStore(rootReducer);