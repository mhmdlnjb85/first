import React from 'react'
import type App from '../App'

type USER = {
    name: string ,
     age:number ,
      haschild: boolean , 
      sum: (a:number , b: number) => number
    }




 const User: React.FC<USER>= ({age,haschild,name,sum}: USER ) =>  {
    
  return (
    <div>
        <h2> name: {name}</h2>
        <h2>age :{age}</h2>

        <h2>haschild: {`${haschild}`}</h2>
        <h2> sum : {sum(8,56)}</h2>


    </div>
  )
}

export default User