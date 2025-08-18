import { useEffect, useState } from 'react';
import base from '../api/base';
import '../App.css';

import Employee from './Employee';
import AddEmployee from './AddEmployee.jsx';

function Home() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    base('employees')
      .select({ view: 'Grid view' })
      .eachPage((records, fetchNextPage) => {
        setEmployees(records);
        fetchNextPage();
      });
  }, []);

  return (
    <div className="Home max-w-6xl mx-auto px-4">
      <h3 className="text-3xl font-bold text-center my-8">
        Airtable and React Employee Application
      </h3>

      <div className="flex flex-wrap -m-2">
        {employees.length > 0 ? (
          employees.map((e) => <Employee key={e.id} employee={e} />)
        ) : (
          <div className="w-full flex justify-center mt-10">
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-500"></div>
          </div>
        )}
      </div>

      <div className="mt-10">
        <AddEmployee />
      </div>
    </div>
  );
}

export default Home;