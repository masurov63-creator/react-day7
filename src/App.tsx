import { Modal } from 'antd'
import { useFormik } from 'formik'
import React, { useState } from 'react'
import { Link, Outlet } from 'react-router-dom';
import * as Yup from 'yup';

interface IData {
  id: number,
  name: string,
  age: number,
  status: boolean,
}

const AddSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, 'Name Too Short!')
    .max(50, 'Name Too Long!')
    .required('Name Required'),
  age: Yup.number()
    .min(2, 'Age Too Short!')
    .max(100, 'Age Too Long!')
    .required('Age Required'),

});

const Home = () => {
  const [data, setData] = useState<IData[]>([
    { id: 1, name: "Saidzoda", age: 22, status: true },
    { id: 2, name: "Abu s", age: 10, status: false },
    { id: 3, name: "Abud sdsd", age: 12, status: false },
    { id: 4, name: "Ab dsdsd", age: 21, status: true }

  ])

  const [addModal, setAddModalOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);


  function deleteUser(id: number) {
    setData(data.filter((e) => e.id != id))
  }
  let { handleSubmit, values, handleChange, setFieldValue, resetForm, setValues, errors, touched } =
    useFormik({
      initialValues: {
        name: "",
        age: 0,
        status: false
      },
      validationSchema: AddSchema,

      onSubmit: (values) => {
        if (editId) {
          setData(data.map((e) => (e.id === editId ? { ...e, ...values } : e)));
        } else {
          setData([...data, { id: Date.now(), ...values }]);
        }
        resetForm();
        setAddModalOpen(false);
        setEditId(null);
      }
    })

  const AddOpenModal = () => {
    resetForm();
    setEditId(null);
    setAddModalOpen(true);
  };

  const editUser = (user: IData) => {
    setEditId(user.id);
    setValues({
      name: user.name,
      age: user.age,
      status: user.status
    });
    setAddModalOpen(true);
  };

  const AddCancelModal = () => {
    setAddModalOpen(false);
    setEditId(null);
  };
  return (
    <>
      <button onClick={AddOpenModal} className='w-[150px] h-[40px] m-5 text-white  rounded bg-green-500  hover:shadow-amber-500'>AddUser</button>
      <table className='w-[80%] m-auto border mt-[20px] text-left text-2xl '>
        <thead className='rounded-3xl'>
          <tr className='border-b-2'>
            <th className='p-[8px]'>#</th>
            <th>Name</th>
            <th>Age</th>
            <th>Status</th>
            <th>...</th>
          </tr>
        </thead>
        <tbody className=''>
          {data.map((e) => {
            return <tr className='border-b-1  ' key={e.id}>
              <td className='p-[10px]'>{e.id}</td>
              <td>{e.name}</td>
              <td>{e.age}</td>
              <td className={`${e.status ? 'text-green-600' : 'text-red-600'}`}>{e.status ? 'true' : 'false'}</td>
              <td>
                <button onClick={() => editUser(e)} className='text-blue-600 mr-2'>Edit</button>
                <button onClick={() => deleteUser(e.id)} className='text-red-600'>Delete</button>
                <Link to={`/info`} >
                  <button className='border border-red-500 rounded m-3 px-2'>👤</button>
                </Link>
              </td>
            </tr>
          })}
        </tbody>
      </table>
      <Modal
        title={editId !== null ? "Edit User" : "Add New User"}
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={addModal}
        onCancel={AddCancelModal}
        footer={null}
      >
        <form onSubmit={handleSubmit} action="">
          {errors.name && touched.name ? (
            <div>{errors.name}</div>
          ) : null}
          <input type="text" className='w-full border p-2 rounded mb-2'
            name='name'
            value={values.name}
            placeholder='Name...'
            onChange={handleChange}
          />
          {errors.age && touched.age ? (
            <div>{errors.age}</div>
          ) : null}
          <input type="text" className='w-full border p-2 rounded mb-2'
            name='age'
            value={values.age}
            placeholder='Age...'
            onChange={handleChange}
          />

          <select
            name="status"
            value={values.status ? "true" : "false"}
            onChange={(e) => setFieldValue("status", e.target.value === "true")}
            className="border p-2 w-full mb-3 rounded"
          >
            <option value="true">true</option>
            <option value="false">false</option>
          </select>
          <button type='submit'>{editId !== null ? "Update" : "Add"}</button>
        </form>
      </Modal>
      <Outlet />
    </>
  )
}

export default Home