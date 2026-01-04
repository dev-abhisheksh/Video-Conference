import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt'
import React from 'react'
import { useParams } from 'react-router-dom'

const Room = () => {
    const { roomId } = useParams()

    const myMeeting = async (element) => {
        const appID = 1316907504;
        const serverSecret = "bfdd3dffa0afafc4a80df41306e63b11";
        const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(appID, serverSecret, roomId, Date.now().toString(), "Abhishek");
        const zc = ZegoUIKitPrebuilt.create(kitToken)
        zc.joinRoom({
            container: element,
            sharedLinks: [
                {
                    name: "Copy Link",
                    url: `https://video-app-v1.vercel.app/room/${roomId}`
                }
            ],
            scenario: {
                mode: ZegoUIKitPrebuilt.OneONoneCall,
            },
            showScreenSharingButton: false
        })
    }
    return (
        <div>
            <div ref={myMeeting} />
        </div>
    )
}

export default Room