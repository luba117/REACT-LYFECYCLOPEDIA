import React from "react";
import { getRamdomUser } from "./Utility/api";
import Instructor from "./Instrutor";

class CycloPediaClassPage extends React.Component {
  constructor(props) {
    super(props);
    this.state = JSON.parse(localStorage.getItem("cyclopediaState")) || {
      instructor: undefined,
      studentList: [],
      studentCount: 0,
      hideInstructor: false,
      inputName: "",
      inputFeedback: "",
    };
  }

  componentDidMount = async () => {
    console.log("CycloPediaClassPage mounted");

    if (JSON.parse(localStorage.getItem("cyclopediaState"))) {
      //this.setState(JSON.parse(localStorage.getItem("cyclopediaState")));
      return;
    }

    const response = await getRamdomUser();
    console.log(response);
    this.setState({
      instructor: {
        name: `${response.name.first} ${response.name.last}`,
        email: response.email,
        phone: response.phone,
        picture: response.picture.medium,
      },
    });
  };
  componentDidUpdate = async (prevProps, prevState) => {
    console.log("CycloPediaClassPage updated");
    localStorage.setItem("cyclopediaState", JSON.stringify(this.state));
    console.log("Old State - " + prevState.studentCount);
    console.log("New State -" + this.state.studentCount);
    if (prevState.studentCount < this.state.studentCount) {
      const response = await getRamdomUser();
      console.log(response);
      this.setState((prevState) => {
        return {
          studentList: [
            ...prevState.studentList,
            {
              name: `${response.name.first} ${response.name.last}`,
            },
          ],
        };
      });
    }  
  };
  componentWillUnmount() {
    console.log("CycloPediaClassPage will unmount");
  }
  handleAddStudent = async () => {
    this.setState({ studentCount: this.state.studentCount + 1 });
  };
  handleRemoveAllStudents = () => {
    this.setState({ studentCount: 0, studentList:[] });
  };
  handleToggleInstructor = () => {
    this.setState({ hideInstructor: !this.state.hideInstructor });
  };

  render() {
    console.log("CycloPediaClassPage render");
    return (
      <div>
        <div className="p-3">
          <span className="h4 text-success">Instructor</span> &nbsp;
          <i
            className={`bi btn btn-success btn-sm ${
              this.state.hideInstructor ? "bi-toggle-off" : "bi-toggle-on"
            } `}
            onClick={this.handleToggleInstructor}
          ></i>
          {!this.state.hideInstructor && this.state.instructor ? (
            <Instructor instructor={this.state.instructor} />
          ) : null}
        </div>

        <div className="p-3">
          <span className="h4 text-success">Feedback</span>
          <br />
          <input
            type="text"
            className="form-control"
            placeholder="Name..."
            value={this.state.inputName}
            onChange={(e) => {
              this.setState({ inputName: e.target.value });
            }}
          />
          <br />
          <textarea
            className="form-control"
            placeholder="Feedback..."
            value={this.state.inputFeedback}
            onChange={(e) => {
              this.setState({ inputFeedback: e.target.value });
            }}
          />
          <br />
        </div>
        <div className="p-3">
          <span className="h4 text-success">Instructor</span>
          <div>Student Count: {this.state.studentCount}</div>
          <button
            onClick={this.handleAddStudent}
            className="btn btn-success btn-sm"
          >
            Add student
          </button>
          &nbsp;
          <button
            className="btn btn-danger btn-sm"
            onClick={this.handleRemoveAllStudents}
          >
            Remove All students
          </button>
          {this.state.studentList.map((student, index) => {
            return (
              <div className="text-white" key={index}>
                {" "}
                - {student.name}
              </div>
            );
          })}
        </div>
      </div>
    );
  }
}

export default CycloPediaClassPage;
