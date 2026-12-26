import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { addStudnetData, deleteStudnetData, getStudnetData, updateStudnetData } from '../redux/action/action';

const StudentDataComponent = () => {
    const data = useSelector((state) => state.studentData);
    const dispatch = useDispatch()
    console.log(data)


    const addStudentData = () => {
        let obj = {
            "firstName": "user126",
            "lastName": "test126",
            "age": 18,
            "hobbies": "Reading,Exersice",
            "gender": "Male",
            "city": "Surat"
        }
        dispatch(addStudnetData(obj))
    }

    const editStudentData = (id) => {
        let obj = {
            "firstName": "user155",
            "lastName": "test1",
            "age": 18,
            "hobbies": "Reading,Exersice",
            "gender": "Male",
            "city": "Surat",
            "id": id
        }
        dispatch(updateStudnetData(obj))

    }
    const deleteStudentData1 = (id) => {
        dispatch(deleteStudnetData(id))
    }
    return (
        <>
            <button onClick={addStudentData}>ADDDATA</button>
            <div>
                ApiRecuderComponent
            </div>
            <table className='table w-[100%]'>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>FirstName</th>
                        <th>LastName</th>
                        <th>Age</th>
                        <th>Gender</th>
                        <th>hobbies</th>
                        <th>city</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        data?.map((x, i) => {
                            return <tr key={x._id}>
                                <td>{x._id}</td>
                                <td>{x.firstName}</td>
                                <td>{x.lastName}</td>
                                <td>{x.age}</td>
                                <td>{x.gender}</td>
                                <td>{x.hobbies}</td>
                                <td>{x.city}</td>
                                <td>
                                    <button className='border p-1' onClick={() => deleteStudentData1(x._id)}>Delete</button>
                                    <button className='border p-1' onClick={() => editStudentData(x._id)}>Edit</button>
                                </td>
                            </tr>
                        })
                    }
                </tbody>
            </table>
        </>
    )
}

export default StudentDataComponent
