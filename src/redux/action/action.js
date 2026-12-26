import axios from "axios"
import { GET } from "../type/type"

export const getStudnetData = () => {
    return (dispatch) => {
        return axios.get("https://student-api.mycodelibraries.com/api/student/get").then((res) => {
            dispatch({ type: GET, data: res.data.data })
        })
    }
}

export const addStudnetData = (obj) => {
    return (dispatch) => {
        return axios.post("https://student-api.mycodelibraries.com/api/student/add", obj).then((res) => {
            dispatch(getStudnetData())
        })
    }
}

export const updateStudnetData = (obj) => {
    return (dispatch) => {
        return axios.post("https://student-api.mycodelibraries.com/api/student/update", obj).then((res) => {
            dispatch(getStudnetData())
        })
    }
}

export const deleteStudnetData = (id) => {
    return (dispatch) => {
        return axios.delete("https://student-api.mycodelibraries.com/api/student/delete?id=" + id).then((res) => {
            dispatch(getStudnetData())
        })
    }
}