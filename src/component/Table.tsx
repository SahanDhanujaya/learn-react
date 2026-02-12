const Table = () => {
    const table_header = ["First Name", "Last Name", "Age"];
    const users = [{ firstName: "John", lastName: "Doe", age: 25 }, { firstName: "Jane", lastName: "Doe", age: 30 }, { firstName: "Sahan", lastName: "Dhanujaya", age: 21 }]
// create a user object array with first name,
//  last name and age and load it to the table
    return (
        <div className="m-4 shadow rounded-xl p-4 bg-black/90 text-white">
            <table className="w-full">
                <thead>
                    <tr className="border-b border-b-gray-300">
                        {table_header.map((header, key) => (
                            <th key={key}>{header}</th>
                        ))}
                    </tr>
                </thead>
                <tbody className="text-center p-4">
                    {
                        users.map((user, key) => (
                            <tr key={key} className="border-b border-b-gray-600 hover:bg-gray-800/90 ">
                                <td>{user.firstName}</td>
                                <td>{user.lastName}</td>
                                <td>{user.age}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}

export default Table