import React, { Component } from 'react'

export default class Input extends Component {
  render() {
    return (
      <div>
         <input type="text"placeholder="Input cỡ lớn"className="px-4 py-3 text-lg border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"/><br />
        <input type="text"placeholder="Input cỡ trung bình"className="px-3 py-2 text-base border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"/><br />
        <input type="text"placeholder="Input cỡ bé"className="px-2 py-1 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"/>
      </div>
    )
  }
}
