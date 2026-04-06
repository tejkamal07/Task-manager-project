import { VscPassFilled } from "react-icons/vsc";
import { VscClose } from "react-icons/vsc";

export default function Header({onCompleted,onDeleted}) {
    return(
        <>  
        <div className="">

            <div className="justify-center text-center m-4">
                <h1 className="font-bold text-[40px]">Task Manager Dashboard</h1>
                <h4 className="text-gray-500 text-[20px]">Manage your tasks efficiently</h4>
            </div>
 
            <div className="ml-80">
            <div  className="flex border border-gray-200 rounded-lg  shadow-lg overflow-hidden inline-block p-2  ">
            <input  type="text" className=" w-120 outline-none w-100 border-1 border-gray-200 p-2 rounded bg-white" placeholder="Add a new task..."/>
            <button className="border-1 p-2 px-10 rounded bg-green-500 text-white ml-1 cursor-pointer">Add Task</button>
            </div>
            </div>
          
            <div className="ml-80 mt-5 flex gap-10 border border-gray-200  overflow-hidden inline-block rounded-lg shadow-lg p-3">
                <div className="flex gap-3 items-center">
                <VscPassFilled className="text-green-500"/>
                <p className="w-40 whitespace-normal" >Build a React.js app</p>
                 <span className=" bg-green-200 text-red-500 p-1 rounded ml-84 cursor-pointer">Completed</span>
                 </div>   
            </div>

            <div className="ml-80 mt-5">
                <div className="border border-gray-200 rounded-lg shadow-lg p-3 flex gap-3 items-center inline-block">
                    <input type="checkbox" id="task1" name="task1"/>
                    <label id="task1-label" htmlFor="task1" className="ml-2">Read a design patterns book</label>
                    <button className="ml-60 border-2 p-1 px-2 rounded-sm items-center bg-blue-500 text-white cursor-pointer" onClick={onCompleted}>Complete</button>
                    <button className="ml-1 border-2 p-1 px-2 rounded-sm items-center bg-green-500 text-white cursor-pointer" onClick={onDeleted}>Delete</button>
                </div>
            </div>

             <div className="ml-80 mt-5">
                <div className="border border-gray-200 rounded-lg shadow-lg p-3 flex gap-3 items-center inline-block">
                    <input type="checkbox" id="task1" name="task1"/>
                    <label id="task1-label" htmlFor="task1" className="ml-2">Complete the Dashboard UI</label>
                    <button className="ml-61 border-2 p-1 px-2 rounded-sm items-center bg-blue-500 text-white cursor-pointer" onClick={onCompleted}>Complete</button>
                    <button className="ml-1 border-2 p-1 px-2 rounded-sm items-center bg-green-500 text-white cursor-pointer" onClick={onDeleted}>Delete</button>
                </div>
            </div>

             <div className="ml-80 mt-5">
                <div className="border border-gray-200 rounded-lg shadow-lg p-3 flex gap-3 items-center inline-block">
                    <input type="checkbox" id="task1" name="task1"/>
                    <label id="task1-label" htmlFor="task1" className="ml-2">Excercise for 30 minutes</label>
                    <button className="ml-68 border-2 p-1 px-2 rounded-sm items-center bg-blue-500 text-white cursor-pointer" onClick={onCompleted}>Complete</button>
                    <button className="ml-1 border-2 p-1 px-2 rounded-sm items-center bg-green-500 text-white cursor-pointer" onClick={onDeleted}>Delete</button>
                </div>
            </div>
        </div>
        </>
    );
}

export function Completed({ onClose }) {
  return (
    <div className="fixed inset-0 bg-gray-200/50 bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg p-6 shadow-lg flex flex-col items-center space-y-4 max-w-sm w-full relative">
        
        {/* Close icon */}
        <VscClose
          className="text-gray-500 w-6 h-6 cursor-pointer absolute top-3 right-3"
          onClick={onClose}
        />

        {/* Success icon */}
        <VscPassFilled size={80} className="text-green-500" />

        {/* Text */}
        <h4 className="font-bold text-center text-lg">Task Completed!</h4>
        <p className="text-center text-gray-700">
          You have successfully completed the task.
        </p>

        {/* OK button */}
        <button
          className="bg-green-500 text-white rounded px-4 py-2 cursor-pointer"
          onClick={onClose}
        >
          OK
        </button>
      </div>
    </div>
  );
}



export function Deleted({onClose})
{
    return(
        <>
        <div className="justify-center items-center flex fixed inset-0 bg-gray-200/50 bg-opacity-50 z-50">
        <div className="bg-white justify-center shadow-lg rounded-lg p-6 shadow-lg flex flex-col items-center space-y-4 max-w-sm w-full relative">
        <h4>Are you sure you want to delete this task?</h4>
        <VscClose className="text-gray-500 w-6 h-6 cursor-pointer absolute top-3 right-3" onClick={onClose}/>
        <div className="flex gap-4">
        <button className="cursor-pointer bg-green-500 text-white p-1 px-2 rounded-sm" onClick={onClose}> Cancel</button>
        <button className="cursor-pointer bg-red-500 text-white p-1 px-2 rounded-sm" onClick={onClose}>OK </button>
        </div>
        </div>
        </div>
        </>
    );
}