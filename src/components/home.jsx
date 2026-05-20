import { useRef } from "react";

function User(){
     const inputref= useRef()

     function handlefocus(){
      inputref.current.focus()
     }
   return(
       <div>
          <input
            ref={inputref}
            type="text"
            placeholder="enter your name"
          />
          <button onClick={handlefocus}>
            CLICK HERE TO CHECK THE LINKED BOX
          </button>
       </div>
   )
}
export default User