import React from 'react';
import base from '../api/base';

function Deletebtn({ employeeID }) {
  const deleteEmployee = () => {
    base('employees').destroy(employeeID, function (err, deletedRecord) {
      if (err) {
        console.error(err);
        return;
      }
      prompt('Deleted record', deletedRecord.id);
    });
  };

  return (
    <button
      onClick={deleteEmployee}
      type="button"
      className="absolute top-2 right-2 bg-yellow-400 hover:bg-yellow-500 text-white p-2 rounded-full flex items-center justify-center transition-colors"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5"
        fill="currentColor"
        viewBox="0 0 16 16"
      >
        <path d="M5.5 5.5a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0v-6a.5.5 0 0 1 .5-.5zm5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0v-6a.5.5 0 0 1 .5-.5z" />
        <path
          fillRule="evenodd"
          d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 1 1 0-2h3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1h3a1 1 0 0 1 1 1zm-3 0V4H4v-.5h7.5z"
        />
      </svg>
    </button>
  );
}

export default Deletebtn;