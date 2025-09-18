interface AuthState{
    email:string,
    password:string,
}
const initialState:AuthState={
    email:"",
    password:"",
}
export const authReducer=(state=initialState,action:any)=>{
    switch (action.type) {
        case "success":
            return {...state,email:action.payload.email,
                password:action.payload.password
            }
        default:
            return state
    }
}