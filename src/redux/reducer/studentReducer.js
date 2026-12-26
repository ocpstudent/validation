import { GET } from "../type/type"

export const studentReducer = (state = [], action) => {
    switch (action.type) {
        case GET:
            console.log(action)
            return action.data
        default:
            return state
    }
}