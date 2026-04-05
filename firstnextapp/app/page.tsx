"use client"
import React from "react";

const HomePage = ()=>{
  const handleTest = async ()=>{
    const response = await fetch('/api/signUp', {
      method:"GET"
    })
    const data = await response.json()
    console.log(data)
  }
  return (
    <div><button onClick={handleTest}>Test Backned   </button></div>
  )
}

export default HomePage