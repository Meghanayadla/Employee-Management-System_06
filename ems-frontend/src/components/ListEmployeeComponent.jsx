import React,{useEffect, useState} from 'react'
import { deleteEmployee, listEmployees } from '../services/EmployeeService'
import { useNavigate } from 'react-router-dom'

const ListEmployeeComponent = () => {
    const [employees,setEmployees]=useState([])
    const navigate = useNavigate();
    
    useEffect(()=>{
       getAllEmployees();
    },[])
    function getAllEmployees(){
         listEmployees().then((response)=>{
            setEmployees(response.data);
        }).catch(error=>{
            console.error(error);
        })
    }
    function addNewEmployee() {
    navigate('/add-employee');
}

    function updateEmployee(id){
    navigate(`/edit-employee/${id}`);
}
function removeEmployee(id){
    console.log(id);
    deleteEmployee(id).then((response)=>{
        getAllEmployees();

    }).catch(error=>{
        console.error(error);
    })
}
  return (
    <div className='container'>
        <h3 className='text-center'>List Employees</h3>
        <div className="d-flex justify-content-start mb-2">
        <button className='btn btn-primary' onClick={addNewEmployee}>
          Add Employee
        </button>
      </div>
        <table className='table table-striped table-bordered'>
            <thead>
                <tr>
                    <th>Employee Id</th>
                    <th>Employee First Name</th>
                    <th>Employee Last Name</th>
                    <th>Employee Email Id</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {
                    employees.map(employee =>
                        <tr key={(employee.id)}>
                            <td>{employee.id}</td>
                            <td>{employee.firstName}</td>
                            <td>{employee.lastName}</td>
                            <td>{employee.email}</td>
                            <td>
    <div className="d-flex justify-content-center align-items-center gap-2">
        <button
            className="btn btn-info"
            onClick={() => updateEmployee(employee.id)}
        >
            Update
        </button>

        <button
            className="btn btn-danger"
            onClick={() => removeEmployee(employee.id)}
        >
            Delete
        </button>
    </div>
</td>

                        </tr>
                    )
                }
                
            </tbody>
        </table>
    </div>

  )
}

export default ListEmployeeComponent