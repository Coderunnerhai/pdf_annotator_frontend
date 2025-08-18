import React from 'react';
import Deletebtn from './Deletebtn';

function Employee({ employee }) {
  const employeeId = employee.id;

  return (
    <div className="w-full sm:w-1/2 lg:w-1/3 p-2">
      <div className="bg-white shadow-md rounded-lg overflow-hidden mb-4">
        <div className="relative bg-gray-100 p-4 flex flex-col justify-center">
          <h4 className="text-xl font-bold text-gray-800">{employee.fields.Name}</h4>
          <span className="text-gray-600">{employee.fields.Title}</span>
          <div className="absolute top-2 right-2">
            <Deletebtn employeeID={employeeId} />
          </div>
        </div>

        <div className="p-4 flex flex-col space-y-2">
          <span className="flex items-center text-gray-700">
            <svg
  xmlns="http://www.w3.org/2000/svg"
  className="h-6 w-6 text-white"
  fill="currentColor"
  viewBox="0 0 16 16"
>
  <path d="M5.5 5.5a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0v-6a.5.5 0 0 1 .5-.5zm5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0v-6a.5.5 0 0 1 .5-.5z" />
  <path
    fillRule="evenodd"
    d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 1 1 0-2h3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1h3a1 1 0 0 1 1 1zm-3 0V4H4v-.5h7.5z"
  />
</svg>
            {employee.fields.Phone}
          </span>

          <span className="flex items-center text-gray-700">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 mr-2"
              fill="currentColor"
              viewBox="0 0 16 16"
            >
              <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2zm13 2.383l-5.803 3.482L15 12.383V5.383zm-.034 7.356L9.195 8.799 8 9.69l-1.195-.891-5.77 3.94A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.261zM1 12.383l5.803-3.518L1 5.383v6.999z" />
            </svg>
            {employee.fields.Email}
          </span>

          <p className="text-gray-600">Started: {employee.fields.Started}</p>
        </div>
      </div>
    </div>
  );
}

export default Employee;