import { useDispatch, useSelector } from 'react-redux'
import { deletUser, addUser, editUser } from './reducer/counter'
import { useFormik } from 'formik'
import { useState } from 'react'



const App = () => {
  const { data } = useSelector((store) => store.counter)
  const [idx, setIdx] = useState(0)
  const dispatch = useDispatch()


  const { resetForm, handleSubmit, values, handleChange, setFieldValue } = useFormik({
    initialValues: {
      name: "",
      age: 0,
      status: false
    },
    onSubmit: (value) => {
      if (!idx) {

        dispatch(addUser(

          {
            id: Date.now(),
            name: value.name,
            age: value.age,
            status: false
          }))
        resetForm()
      }

      else {
        dispatch(editUser(
          {
            name: value.name,
            age: value.age,
            id: idx
          }

        ))
        resetForm()
        setIdx(0)
      }
    }
  })

  function hendleUser(user: { name: string, age: number, id: number }) {
    setFieldValue('name', user.name)
    setFieldValue('age', user.age)
    setIdx(user.id)
  }


  return (
    <div>
      <div className=' w-[80%] m-auto mt-[40px] '>
        <form onSubmit={handleSubmit} className='border w-fit flex gap-3 p-3 rounded'>
          <input type="text" name='name' value={values.name} onChange={handleChange} className='border' />
          <input type="number" name='age' value={values.age} onChange={handleChange} className='border' />
          <button type='submit'>Save</button>
        </form>
      </div>



      <table className='w-[80%] m-auto  text-center mt-[50px] rounded-[20px] bg-green-400 text-gray-200'>
        <thead className='bg-green-500 rounded-2xl'>
          <tr className=' border-b-1 '>
            <th className='p-3 '>Id</th>
            <th>Name</th>
            <th>Age</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {data.map((el) => {
            return <tr className='  border-b-1' key={el.id}>
              <td className='p-3'>{el.id}</td>
              <td>{el.name}</td>
              <td>{el.age}</td>
              <td>{el.status ? 'true' : 'false'}</td>
              <td className=''>
                <span onClick={() => dispatch(deletUser(el.id))} className='hover:text-red-500 border px-[4px]  px-[20px] py-[5px] rounded '>Delet User</span>
                <span onClick={() => hendleUser(el)} className='hover:text-red-500 border px-[4px]  px-[20px] py-[5px] rounded '>Edit User</span>
              </td>
            </tr>
          })}
        </tbody>
      </table>
    </div>
  )
}

export default App