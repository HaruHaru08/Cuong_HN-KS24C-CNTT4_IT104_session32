interface LoginState{
    email:string,
    password:string,
}
const initialState:LoginState={
    email:"",
    password:"",
}
export const loginReducer=(state=initialState,action:any)=>{
    switch (action.type) {
        case "success":
            return {...state,email:action.payload.email,
                password:action.payload.password
            }
        default:
            return state
    }
}