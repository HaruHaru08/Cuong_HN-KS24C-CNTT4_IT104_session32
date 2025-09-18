const initialState={
    text:true
}
export const changeReducer=(state=initialState,action:any)=>{
    switch (action.type) {
        case "change":
            return {...state,text:!state.text}
        default:
            return state
    }
}