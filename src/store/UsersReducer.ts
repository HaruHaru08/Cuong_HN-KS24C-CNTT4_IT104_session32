const initialState={
    users:[
        {
            id:1,
            userName:"Nguyễn Văn Nam",
            gender:"Nam",
            dateBirth:"20/03/2023",
            address:"Thanh Xuân,Hà Nội"
        },
        {
            id:2,
            userName:"Nguyễn Văn B",
            gender:"Nữ",
            dateBirth:"25/03/2020",
            address:"Hoài Đức,Hà Nội"
        }
    ]
}
export const reducerUser=(state=initialState)=>{
    return state
}