// Activity 1
// import React from 'react'
// import ReactDOM from 'react-dom'

// class MyStyling extends React.Component{
//   render(){
//     const myheaderstyle = {
//       color : 'green',
//       backgroundColor: 'skyblue',
//       fontFamily: 'Arial',
//       padding:'5px'
//     }
//     const myparastyle = {
//       color : 'red',
//       backgroundColor: 'black',
//       fontFamily: 'lobster',
//       padding:'5px'
//     }
//     return(
//       <div>
//         <h1 style={{color:'red'}}>
//           life is good
//         </h1>
//         <h1 style={myheaderstyle}>
//           god is life
//         </h1>
//         <p style={myparastyle}>
//           if god is life and life is good that means that god is good!!!
//         </p>
//       </div>
//       )
//   }
// }

// ReactDOM.render(<MyStyling />, document.getElementById('root'));

// Activity 2

import React from 'react'
import ReactDOM from 'react-dom'
import './styles.css';

class MyStyling extends React.Component{
  render(){
    return(
      <div>
        <h1 className='header'>
          hi i am avyukt
        </h1>
        <p className='para'>
          lifi life life !!! that ia all i need
        </p>
      </div>
      )
  }
}
ReactDOM.render(<MyStyling />, document.getElementById('root'));