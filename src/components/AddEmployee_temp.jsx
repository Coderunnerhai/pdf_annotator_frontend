import React, { useRef } from 'react';
import base from '../api/base';

function AddEmployee() {
  const nameRef = useRef();
  const positionRef = useRef();
  const emailRef = useRef();
  const numberRef = useRef();
  const startedRef = useRef();

  const addEmployee = (e) => {
    e.preventDefault();
    const Name = nameRef.current.value;
    const Title = positionRef.current.value;
    const Email = emailRef.current.value;
    const Phone = numberRef.current.value;
    const Started = startedRef.current.value;

    base('employees').create(
      { Name, Title, Email, Phone, Started },
      function (err, record) {
        if (err) {
          console.error(err);
          return;
        }
        prompt(record.getId());
      }
    );
  };

  return (
    <div className="mt-10 max-w-lg mx-auto bg-white shadow-md rounded-lg p-8">
      <h4 className="text-2xl font-semibold mb-6 text-gray-800">Add Employees</h4>
      <form>
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2" htmlFor="employeeName">
            Employee Name
          </label>
          <input
            type="text"
            id="employeeName"
            ref={nameRef}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2" htmlFor="position">
            Title of Position
          </label>
          <input
            type="text"
            id="position"
            ref={positionRef}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2" htmlFor="email">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            ref={emailRef}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2" htmlFor="phone">
            Phone Number
          </label>
          <input
            type="number"
            id="phone"
            ref={numberRef}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-2" htmlFor="startedDate">
            Started Date
          </label>
          <input
            type="date"
            id="startedDate"
            ref={startedRef}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          onClick={addEmployee}
          className="w-full bg-blue-600 text-white font-medium py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
        >
          Add New Employee
        </button>
      </form>
    </div>
  );
}

export default AddEmployee;