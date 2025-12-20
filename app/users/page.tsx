import { columns, User } from "./columns";
import { DataTable } from "./data-table";
async function getData(): Promise<User[]> {
  // Fetch data from your API here.
  return  [
    { id: '1',  avatar: '/users/1.png',  fullName: 'Alice Johnson',     email: 'alice.johnson@example.com',     status: 'active' },
    { id: '2',  avatar: '/users/2.png',  fullName: 'Bob Smith',         email: 'bob.smith@example.com',         status: 'inactive' },
    { id: '3',  avatar: '/users/3.png',  fullName: 'Charlie Brown',     email: 'charlie.brown@example.com',     status: 'active' },
    { id: '4',  avatar: '/users/4.png',  fullName: 'Diana Miller',      email: 'diana.miller@example.com',      status: 'active' },
    { id: '5',  avatar: '/users/5.png',  fullName: 'Ethan Davis',       email: 'ethan.davis@example.com',       status: 'inactive' },
    { id: '6',  avatar: '/users/6.png',  fullName: 'Fiona Garcia',      email: 'fiona.garcia@example.com',      status: 'active' },
    { id: '7',  avatar: '/users/7.png',  fullName: 'George Wilson',     email: 'george.wilson@example.com',     status: 'inactive' },
    { id: '8',  avatar: '/users/8.png',  fullName: 'Hannah Thompson',   email: 'hannah.thompson@example.com',   status: 'active' },
    { id: '9',  avatar: '/users/9.png',  fullName: 'Ian Martinez',      email: 'ian.martinez@example.com',      status: 'inactive' },
    { id: '10', avatar: '/users/10.png', fullName: 'Jasmine Taylor',    email: 'jasmine.taylor@example.com',    status: 'active' },
    { id: '11', avatar: '/users/11.png', fullName: 'Kevin Anderson',    email: 'kevin.anderson@example.com',    status: 'inactive' },
    { id: '12', avatar: '/users/12.png', fullName: 'Lily Thomas',       email: 'lily.thomas@example.com',       status: 'active' },
    { id: '13', avatar: '/users/13.png', fullName: 'Michael White',     email: 'michael.white@example.com',     status: 'inactive' },
    { id: '14', avatar: '/users/14.png', fullName: 'Nina Harris',       email: 'nina.harris@example.com',       status: 'active' },
    { id: '15', avatar: '/users/15.png', fullName: 'Oscar Clark',       email: 'oscar.clark@example.com',       status: 'inactive' },
    { id: '16', avatar: '/users/16.png', fullName: 'Paula Lewis',       email: 'paula.lewis@example.com',       status: 'active' },
    { id: '17', avatar: '/users/17.png', fullName: 'Quentin Robinson',  email: 'quentin.robinson@example.com',  status: 'inactive' },
    { id: '18', avatar: '/users/18.png', fullName: 'Rachel Walker',     email: 'rachel.walker@example.com',     status: 'active' },
    { id: '19', avatar: '/users/19.png', fullName: 'Samuel Hall',       email: 'samuel.hall@example.com',       status: 'inactive' },
    { id: '20', avatar: '/users/20.png', fullName: 'Tina Allen',        email: 'tina.allen@example.com',        status: 'active' },
    { id: '21', avatar: '/users/21.png', fullName: 'Umar Young',        email: 'umar.young@example.com',        status: 'inactive' },
    { id: '22', avatar: '/users/22.png', fullName: 'Victoria Hernandez',email: 'victoria.hernandez@example.com',status: 'active' },
    { id: '23', avatar: '/users/23.png', fullName: 'William King',      email: 'william.king@example.com',      status: 'inactive' },
    { id: '24', avatar: '/users/24.png', fullName: 'Xenia Wright',      email: 'xenia.wright@example.com',      status: 'active' },
    { id: '25', avatar: '/users/25.png', fullName: 'Yusuf Lopez',       email: 'yusuf.lopez@example.com',       status: 'inactive' },
    { id: '26', avatar: '/users/26.png', fullName: 'Zara Hill',         email: 'zara.hill@example.com',         status: 'active' },
    { id: '27', avatar: '/users/27.png', fullName: 'Adam Scott',        email: 'adam.scott@example.com',        status: 'inactive' },
    { id: '28', avatar: '/users/28.png', fullName: 'Bella Green',       email: 'bella.green@example.com',       status: 'active' },
    { id: '29', avatar: '/users/29.png', fullName: 'Caleb Adams',       email: 'caleb.adams@example.com',       status: 'inactive' },
    { id: '30', avatar: '/users/30.png', fullName: 'Daisy Baker',       email: 'daisy.baker@example.com',       status: 'active' },
    { id: '31', avatar: '/users/31.png', fullName: 'Eli Carter',        email: 'eli.carter@example.com',        status: 'inactive' },
    { id: '32', avatar: '/users/32.png', fullName: 'Faith Gonzalez',    email: 'faith.gonzalez@example.com',    status: 'active' },
    { id: '33', avatar: '/users/33.png', fullName: 'Gavin Perez',       email: 'gavin.perez@example.com',       status: 'inactive' },
    { id: '34', avatar: '/users/34.png', fullName: 'Hailey Rivera',     email: 'hailey.rivera@example.com',     status: 'active' },
    { id: '35', avatar: '/users/35.png', fullName: 'Isaac Ramirez',     email: 'isaac.ramirez@example.com',     status: 'inactive' },
    { id: '36', avatar: '/users/36.png', fullName: 'Julia Torres',      email: 'julia.torres@example.com',      status: 'active' },
  ];
  
}


const  UsersPage =async () => {
       const data  = await getData()
  return (
    <div className="">
    <div className="mb-6 px-4 py-2 bg-secondary rounded-md">
    <h1 className="font-semibold">All Users</h1>
  </div>
    <DataTable columns={columns} data={data} />
    </div>
  );
}

export default UsersPage;
