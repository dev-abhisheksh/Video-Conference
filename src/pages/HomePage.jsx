import React, { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt'

const HomePage = () => {
    const [value, setValue] = useState("")

    const navigate = useNavigate()

    const handleRoomJoin = useCallback(() => {
        navigate(`/room/${value}`)
    }, [navigate, value])

    return (
        <div className='flex justify-center items-center h-screen flex-col gap-3'>
            <input
                value={value}
                onChange={(e) => setValue(e.target.value)}
                type="text"
                placeholder='Enter Room Code'
                className='border px-3 py-2 rounded-md text-xl'
            />
            <button className='border active:scale-95 px-2 py-1 w-50 rounded-xl text-white font-bold  bg-green-500 '
                onClick={handleRoomJoin}
            >Enter Room
            </button>
        </div>
    )
}

export default HomePage