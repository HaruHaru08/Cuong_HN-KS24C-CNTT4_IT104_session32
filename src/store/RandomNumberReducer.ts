 const initialState:number[]=[]
export const numberReducer=(state=initialState,action:any)=>{
    switch (action.type) {
        case "random":
            const randomNumber=Array.from({length:3},()=>Math.floor(Math.random()*99999))
            return randomNumber;
        default:
            return state;
    }
}