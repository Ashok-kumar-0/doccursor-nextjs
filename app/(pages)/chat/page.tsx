"use client";
import React, { useState, useEffect } from "react";
import ChatWindow from "./_components/ChatWindow";
import ChatList from "./_components/ChatList";
import { ChatData } from "./_components/ChatData";

export default function chats() {
    const [selectedChat, setSelectedChat] = useState<ChatData | null>(
        ChatData[0],
    );
    const [isMobileView, setIsMobileView] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth > 991) {
                setIsMobileView(false);
            }
        };

        handleResize();
        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, []);
    return (
        <>
            <div className="content">
                <div className="container-fluid px-0">
                    <div className="row">
                        <div className="col-xl-12">
                            <div className={`chat-window ${isMobileView ? "chat-slide" : ""}`}>
                
                                <ChatList
                                    chats={ChatData}
                                    onSelect={setSelectedChat}
                                    selectedChat={selectedChat}
                                />

                                <ChatWindow chat={selectedChat} setIsMobileView={setIsMobileView} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
        </>
    );
}
