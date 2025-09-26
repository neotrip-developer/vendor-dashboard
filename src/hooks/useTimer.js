'use client'

import { useState, useEffect, useRef } from 'react'

export function useTimer(initialTime = 60) {
  const [timeLeft, setTimeLeft] = useState(initialTime)
  const [isActive, setIsActive] = useState(false)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(time => time - 1)
      }, 1000)
    } else if (timeLeft === 0) {
      setIsActive(false)
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isActive, timeLeft])

  const startTimer = () => {
    setTimeLeft(initialTime)
    setIsActive(true)
  }

  const stopTimer = () => {
    setIsActive(false)
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
  }

  const resetTimer = () => {
    setIsActive(false)
    setTimeLeft(initialTime)
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
  }

  return {
    timeLeft,
    isActive,
    startTimer,
    stopTimer,
    resetTimer,
  }
}
