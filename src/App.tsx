import { useState } from 'react'
import User from './component/User'

// type User2 = {name: string ; age:number}
// type Array2 = number[]
// type array4 = (number|string) []

// function sum(a: number,b: number): number{
//  return a+b
// }

function sum(a:number , b:number){
return a + b

}

function App() {

  // let name = "str"
  // let counter: number = 1
  // let flat: boolean = false

  // let array = [1, "2" , false]
  // let array2:  Array2 = [ 1,2,3,4,5  ]
  // let array3: string[] =  ["s","k"]
  // let array4: array4 = [1 , "g"]  

  // let user: {
  //   name: "ali",
  //   age:24,
  //   color:"white"
  // }

  // let user2: User2= {

  //  name:"mamd",
  //  age: 19
  // }


  return(
    <div className='App'>
        
        <h1>hello</h1>

        <User  name='ali' age={24}  haschild={true} sum={sum} father='salar' mother="mari" sister='jeni' />
        {/* <h1>{sum(3,456)}</h1> */}

    </div>
  )

         

}

export default App
