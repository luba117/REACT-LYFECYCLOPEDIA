import React from "react";

class Instructor extends React.Component { 
    constructor(props) {
        super(props);
    }

    componentDidMount() {
        console.log("Instructor mounted");
    }
    componentDidUpdate() {
        console.log("Instructor updated");
    }
    componentWillUnmount() {
        console.log("Instructor will unmount");
    }
    render()  { 
    return (
               
          <div >   
            Name: {this.props.instructor.name}
            <br />
            Email: {this.props.instructor.email}
            <br />
            Phone: {this.props.instructor.phone}
            <br />
          </div> 
    );
  }
}

export default Instructor;
            
