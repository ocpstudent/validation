import { DECREMENT, INCREMENT } from "../type/type";
const initialState = 12

export const counterReducer = (state = initialState, action) => {
    switch (action.type) {
        case INCREMENT:
            return state + 1;
        case DECREMENT:
            return state - 1;
        default:
            return state;
    }
}