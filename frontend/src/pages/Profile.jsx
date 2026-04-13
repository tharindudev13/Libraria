import { User, Mail, Calendar, BookOpen, Clock, History } from 'lucide-react';
import {  useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getLends } from '../features/Lends';
// import { useEffect,useState } from 'react';

const Profile = () => {
  // Pulling the user from your Redux store
  const { user } = useSelector((state) => state.user);
  const[lends,setLends] = useState([])

  
  const dispatch = useDispatch()

  const token = localStorage.getItem('jwt_token')

  useEffect(() => {
        const fetchLendingHistory = async () => {
          try {
            const response = await fetch(`http://localhost:8090/api/v1/lends/getlends/${user.email}`,{
              method: 'GET',
              headers: {
                "Authorization": `Bearer ${token}`,
                'Content-Type': 'application/json'
              }
            });
            if(response.status === 401){
              window.alert("Session expired. Please login again.")
              window.location.href = '/login'
              return
            }
            const data = await response.json();
            setLends(data);
            dispatch(getLends(data))
            // Process the data as needed
           }catch (error) {
            console.error("Error fetching lending history:", error);
        }
      }

      setTimeout(() => {fetchLendingHistory();}, 500) 

      // fetchLendingHistory();
    
    }, []);  

    

    

  const updatedLends = lends.map(lend => {
    const date = new Date(lend.dueDate)

    const gap = new Date() - date
    const diffInDays = Math.floor(gap / (1000 * 60 *60 * 24))
    
    const dueDate = new Date(lend.dueDate).toLocaleDateString('en-GB')
  
    if(lend.returnedDate){
      var returnedDate = new Date(lend.returnedDate).toLocaleDateString('en-GB')
      
    }
 
    let fine    
    if(diffInDays > 0){
      fine = diffInDays * 20.0
    }else{
      fine = 0.0
    }
    return{
      ...lend,
      returnedDate: returnedDate,
      dueDate: dueDate,
      fine
    }
  })

  

  const handleRenew = async (lend) => {
    try{
      const response = await fetch(`http://localhost:8090/api/v1/lends/renew/${lend.lend_id}`,{
        method: 'PUT',
        headers: {
                "Authorization": `Bearer ${token}`,
                'Content-Type': 'application/json'
              }
      })
      if(response.ok){
        const updatedLend = {...lend, dueDate: new Date(lend.dueDate).toLocaleDateString('en-GB'),fine: 0.0}
        setLends(prev => prev.map(l => l.lend_id === lend.lend_id ? updatedLend : l))
        window.alert("Book renewed successfully!")}
    }catch(error){
      console.error("Error renewing book:", error)
    }
  }
 
  
  const returned = updatedLends.filter(lend => lend.status == "returned")
  const active = updatedLends.filter(lend => lend.status =="Due")

  return (
    <div className="min-h-screen bg-[#0F172A] text-[#F8FAFC] p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* SECTION 1: Personal Details Header */}
        <div className="bg-[#1E293B] rounded-2xl p-6 border border-[#334155] flex flex-col md:flex-row items-center gap-6">
          <div className="bg-[#38BDF8]/10 p-4 rounded-full border-2 border-[#38BDF8]">
            <User size={48} className="text-[#38BDF8]" />
          </div>
          <div className="text-center md:text-left">
            <h1 className="text-3xl font-bold">{user?.fName || 'User'} {user?.lName || 'Profile'}</h1>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-2 text-[#94A3B8]">
              <span className="flex items-center gap-2"><Mail size={16}/> {user?.email || 'email@example.com'}</span>
              <span className="flex items-center gap-2"><Calendar size={16}/> Joined Jan 2024</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* SECTION 2: Currently Borrowed (1/3 width) */}
          <div className="lg:col-span-1 space-y-4">
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <BookOpen className="text-[#38BDF8]" /> Current Lends
            </h3>
            {active.map(book => (
              <div key={book.isbn} className="bg-[#1E293B] border-l-4 border-[#38BDF8] p-4 rounded-r-xl">
                <h4 className="font-bold">{book.title}</h4>
                <p className="text-sm text-[#94A3B8] mt-1">Due: {book.dueDate}</p>
                <div className="mt-3 flex justify-between items-center text-xs">
                   <span className="bg-[#0F172A] px-2 py-1 rounded text-[#38BDF8]">Fine: {book.fine} LKR</span>
                   <button className="text-[#38BDF8] hover:underline cursor-pointer" onClick={() => handleRenew(book)}>Renew</button>
                </div>
              </div>
            ))}
          </div>

          {/* SECTION 3: Lending History (2/3 width) */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <History className="text-[#818CF8]" /> Lending History
            </h3>
            <div className="bg-[#1E293B] rounded-2xl overflow-hidden border border-[#334155]">
              <table className="w-full text-left">
                <thead className="bg-[#0F172A] text-[#94A3B8] text-sm">
                  <tr>
                    <th className="p-4">Book Title</th>
                    <th className="p-4">Returned Date</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#334155]">
                  {returned.map((item,index) => (
                    <tr key={index} className="hover:bg-[#334155]/30 transition-colors">
                      <td className="p-4 font-medium">{item.title}</td>
                      <td className="p-4 text-sm text-[#94A3B8]">{item.returnedDate}</td>
                      <td className="p-4">
                        <span className="text-xs bg-green-500/10 text-green-400 px-2 py-1 rounded-full border border-green-500/20">
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;