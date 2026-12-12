import { useState } from "react";
import "./index.css";
import axios from "axios"
const App = () => {
  const [language, setLanguage] = useState("cpp")
  const [code, setCode] = useState("")
  const [status, setStatus] = useState("")
  const [output, setOutput] = useState("")
  const BACKEND_URL = "http://localhost:3001"
  async function pollBackend(submissionId:string){
    const response = await axios.get(`${BACKEND_URL}/submission/${submissionId}`)
    if(response.data.submission.status !== "Processing"){
      setStatus(response.data.submission.status)
      setOutput(response.data.submission.output)
    }else{
      await new Promise(resolve=>setTimeout(resolve,3000))
      pollBackend(submissionId)
    }
  }
  return (
    <div className="h-screen w-full flex flex-col md:flex-row gap-2 p-2 bg-[#0f0f0f] text-gray-200">

      {/* Left */}
      <div className="w-full h-1/2 md:w-1/2 md:h-full flex flex-col bg-[#262626] rounded-lg overflow-hidden">
        <div className="flex gap-1 p-2 bg-[#333333]">
          {[["cpp", "CPP"], ["js", "JS"], ["python", "Python"]].map(([value, label]) => (
            <button
              key={value}
              onClick={() => setLanguage(value!)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium cursor-pointer ${language === value ? "bg-[#ffa116] text-black" : "bg-[#1a1a1a] hover:bg-[#444444]"
                }`}
            >
              {label}
            </button>
          ))}
          <button className={`px-4 py-1.5 rounded-md text-sm font-medium cursor-pointer bg-[#ffa116] text-black" : "bg-[#1a1a1a] hover:bg-[#444444]"
            }`}
            onClick={async () => {
              setStatus("Processing...")
              setOutput("")
              try {
                const response = await axios.post(`${BACKEND_URL}/submission`, { language, code });
                pollBackend(response.data.id)
              } catch (error) {
                console.error(error);
              }
            }}
            >submit</button>
        </div>

        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck={false}
          placeholder="// Write your code here"
          className="flex-1 w-full p-4 bg-[#1e1e1e] font-mono text-sm resize-none outline-none"
        />
      </div>

      {/* Right */}
      <div className="w-full h-1/2 md:w-1/2 md:h-full bg-[#262626] rounded-lg p-4">
        <h2 className="text-sm font-semibold text-[#2cbb5d]">Output</h2>
        <div className="mt-2 p-4 bg-[#1e1e1e] rounded-lg h-full overflow-y-auto">
          <p className="text-sm font-mono whitespace-pre-wrap">{status ? `Status: ${status}\nOutput:\n${output}` : "No output yet"}</p>
        </div>
      </div>
    </div>
  )
}

export default App