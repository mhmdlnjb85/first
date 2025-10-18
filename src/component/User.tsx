import React from 'react'
import type App from '../App'

type UserSister  = "sisi"  | "didi"  | "jeni"


type USER = {
    name: string ,
     age:number ,
      haschild: boolean , 
      father?: string, // تایپ اختیاری
      mother: any,  // هرچی میتونیم بزاریم
      sister: UserSister
      sum: (a:number , b: number) => number
    }




 function User({age,haschild,name,sum,mother,father,sister}: USER ){
    
  return (
    <div>
        <h2> name: {name}</h2>
        <h2>age :{age}</h2>

        <h2>haschild: {`${haschild}`}</h2>
        <h2> sum : {sum(8,56)}</h2>

        <h2> father : {father ?? "-"}</h2>

        <h2>mother : {mother}</h2>

        <h2>sister : {sister}</h2>


    </div>
  )
}

export default User