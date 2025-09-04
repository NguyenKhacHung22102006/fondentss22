import React, { Component } from 'react'

export default class Ex05 extends Component {
  render() {
    return (
      <div>
        <div className="relative w-[300px] h-[150px] bg-sky-200 rounded-lg p-4">
        <p>Relative parent</p>
        <div className="absolute bottom-2 right-2 bg-sky-500 text-white px-4 py-2 rounded-lg">
            Absolute child
        </div>
        </div>


      </div>
    )
  }
}
