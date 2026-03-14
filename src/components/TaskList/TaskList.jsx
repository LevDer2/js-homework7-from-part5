import React, { Component } from "react";
import style from "./TaskList.module.css";
import { nanoid } from "nanoid";

export default class TaskList extends Component {
  state = {
    tasks: [
      { id: 1, text: "Make homework" },
      { id: 2, text: "Make an It homework" },
      { id: 3, text: "Make a style that I promise to teacher" },
    ],

    inputValue: ""
  };

  handleDelete = (taskId) => {
    this.setState({
        tasks: this.state.tasks.filter(({id}) => {
            return id !== taskId
        })
    });
  };

  handleInput = (evt) => {
    this.setState({
        inputValue: evt.target.value
    })
  }

  handleAdd = () => {
    const value = this.state.inputValue;
    if (value === "") {
      return   
    }
    else {
        const newTask = {id: nanoid(),text: value}
        this.setState({
            tasks: [...this.state.tasks, newTask],
            inputValue: ""
        })
    }
  }

  render() {
    return (
      <div className={style.box}>
        <h1 className={style.title}>Task List!</h1>
        <p className={style.underTitle}>Do all your task right here!</p>
        <div>
            <input type="text" placeholder="Write your task!" value={this.state.inputValue} onInput={this.handleInput}/>
            <button type="button" onClick={() => this.handleAdd()}>Add</button>
        </div>
        <ul className={style.list}>
          {this.state.tasks.map(({ id, text }) => {
            return (
              <li className={style.item}>
                <p className={style.taskId}>{id}</p>
                <p className={style.taskText}>{text}</p>
                <button className={style.deleteBtn} type="button" onClick={() => this.handleDelete(id)}>Delete</button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
}
