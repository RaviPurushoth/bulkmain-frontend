import axios from "axios"
import { useState } from 'react'
import './App.css'
import './index.css'
import * as XLSX from "xlsx"

function App() {
  const [msg, setmsg] = useState("")
  const [status,setstatus]=useState(false)
  const [emailList,setemailList]=useState([])

  function handlemsg(evt)
  {
    setmsg (evt.target.value)
  }
  function handlefile(event){
    const file =event.target.files[0]
    console.log(file)

    const reader =new FileReader()
    reader.onload=function(e) {
      const data =e.target.result;
      const workbook=XLSX.read(data,{type: 'binary'})
      const sheetName=workbook.SheetNames[0]
      const worksheet=workbook.Sheets[sheetName]
      const emailList=XLSX.utils.sheet_to_json(worksheet,{header:'A'})
      const totalemail=emailList.map(function(item){return item.A})
      setemailList(totalemail)
    }
    reader.readAsArrayBuffer(file);

  }
  function send()
  {
    setstatus(true)
    axios.post("http://localhost:5000/sendmail",{msg:msg,emailList:emailList})
    .then(function(data){
      if(data.data === true)
        {
          alert("Email send successfully...")
          setstatus(false)
        }  
        else{
          alert("Email not send")
        }
    })
  }

  return (
 <div className='text-center bg-gray-700 w-full '>
  <h1 className='mt-5 text-white font-bold text-3xl'>BulkMail</h1>
  <p className='text-gray-400'>one site to send many Emails quickly,easy,effectively</p>
<div className='bg-yellow-400'>
  <p className='font-medium text-2xl  mt-5 mb-2'>Email Box </p>
  <textarea className='w-[80%] h-40 ' placeholder='write your email content here...' onChange={handlemsg} value={msg}></textarea>

  <p className='text-red-600 mt-5'>Upload your file below</p>
  <input type="file" onChange={handlefile} className='border-4 border-dashed p-3 mt-4'/>
  <p className='mt-5 '>Total Emails :{emailList.length}</p>
  <button onClick={send} className=' mt-5 mb-6 border border-black p-2 w-20 rounded-full bg-green-600'>{status?"sending...":"send"}</button>
</div>
<br /><br /><br />

<p className='text-gray-400 mt-11 '>@ 2025 Bulkmail.com</p>
 </div>
  )
}

export default App