import { useState } from "react";
import ChildButton from "../component/ChildButton";
import EmployeeCard from "../component/EmployeeCard"

function Employee() {
    const empArray = [
        {
            name: "Sahan",
            address: "panadura",
            bio: "Software Engineer"
        },
        {
            name: "Kamal",
            address: "colombo 7",
            bio: "QA"
        },
        {
            name: "Kavinu",
            address: "Kandy",
            bio: "Software Engineer"
        }
    ]
    const backgroundColor: string = "bg-green-500";
    const [color, setColor] = useState<string>("bg-white");


  return (
    <div className={color}>
      {
        empArray.map((emp, key) => (
            <EmployeeCard key={key} name={emp.name} address={emp.address} bio={emp.bio} />
        ))
      }
    <div >
        <ChildButton bg={backgroundColor} updateBackground={setColor}  />
        <button onClick={() => setColor("bg-white")} className="rounded m-2">Reset</button>
    </div>
    </div>
  )
}

export default Employee
