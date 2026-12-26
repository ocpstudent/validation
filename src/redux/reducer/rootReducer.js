import { combineReducers } from "redux";
import { counterReducer } from "./counterReducer";
import { studentReducer } from "./studentReducer";

export const rootReducer = combineReducers({
    count: counterReducer,
    studentData: studentReducer
})