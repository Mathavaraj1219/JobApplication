import { useEffect } from "react";
import { getApplication, getApplicationFile} from "../slices/applicationSlice.jsx";
import { useDispatch, useSelector } from "react-redux";

export default function applicatinList() {
  //const [users, setUsers] = useState([]);
  const dispatch = useDispatch();
  const { items} = useSelector((state) => state.application);

  useEffect(() => {
     dispatch(getApplication());
  }, [dispatch]);

  return (
    <div className="pt-20">
      <header className="text-2xl text-center font-bold mb-4">Application List</header>
    <div className="overflow-x-auto mt-8 absolute inset-0 max-w-full pt-20">
      <table className="table-auto min-w-full mx-10 my-10 border-2 border-gray-500">
        <thead>
          <tr className="bg-gray-400 border-2 border-gray-500">
            <th className="border-2 border-gray-500 p-2">S.No</th>
            <th className="border-2 border-gray-500 p-2">Name</th>
            <th className="border-2 border-gray-500 p-2">Email</th>
            <th className="border-2 border-gray-500 p-2">Mobile</th>
            <th className="border-2 border-gray-500 p-2">Gender</th>
            <th className="border-2 border-gray-500 p-2">District</th>
            <th className="border-2 border-gray-500 p-2">State</th>
            <th className="border-2 border-gray-500 p-2">Nationality</th>
            <th className="border-2 border-gray-500 p-2">Pass out</th>
            <th className="border-2 border-gray-500 p-2">Current Employer</th>
            <th className="border-2 border-gray-500 p-2">Current Designation</th>
            <th className="border-2 border-gray-500 p-2">Current CTC</th>
            <th className="border-2 border-gray-500 p-2">Expected CTC</th>
            <th className="border-2 border-gray-500 p-2">Notice Period</th>
            <th className="border-2 border-gray-500 p-2">Skills</th>
            <th className="border-2 border-gray-500 p-2">Resume</th>
          </tr>
        </thead>
        <tbody className="border-2 border-gray-500">
          {items.map((user,index) => (
            <tr className="odd:bg-sky-100 even:bg-sky-200 border-2 border-gray-500" key={user._id}>
              <td className="border-2 border-gray-500 p-2">{index+1}</td>
              <td className="border-2 border-gray-500 p-2">{user.name}</td>
              <td className="border-2 border-gray-500 p-2">{user.email}</td>
              <td className="border-2 border-gray-500 p-2">{user.mobile_number}</td>
              <td className="border-2 border-gray-500 p-2">{user.gender}</td>
              <td className="border-2 border-gray-500 p-2">{user.district}</td>
              <td className="border-2 border-gray-500 p-2">{user.state}</td>
              <td className="border-2 border-gray-500 p-2">{user.nationality}</td>
              <td className="border-2 border-gray-500 p-2">{user.year_of_passing}</td>
              <td className="border-2 border-gray-500 p-2">{user.current_employer}</td>
              <td className="border-2 border-gray-500 p-2">{user.current_designation}</td>
              <td className="border-2 border-gray-500 p-2">{user.current_ctc}</td>
              <td className="border-2 border-gray-500 p-2">{user.expected_ctc}</td>
              <td className="border-2 border-gray-500 p-2">{user.notice_period}</td>
              <td className="border-2 border-gray-500 p-2">{user.skill_set}</td>
              <td className="border-2 border-gray-500 p-2 text-center">
                {user.resume?.filename ? (
                  <a
                    href={`http://localhost:5000/api/application/${user._id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline"
                  >
                   <button className="m-3 py-2 px-5 bg-blue-400 text-black rounded-full transition delay-250 duration-300 ease-in-out hover:-translate-y-1 hover:bg-blue-600">Download</button>
                  </a>
                ) : (
                  "No File"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </div>
  );
}
