const initialState={
    color:false,
}
export const bgReducer=(state=initialState,action:any)=>{
    switch (action.type) {
        case "white":
            return {...state,color:!state.color}
        case "black":
            return {...state,color:!state.color}
        default:
            return state
    }
}