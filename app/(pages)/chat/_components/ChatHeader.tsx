"use client"
import Link from "next/link";
import React from "react";

export default function ChatHeader() {
    return (
        <div className="chat-header">
            <span>Chats</span>
            <Link href="#" className="chat-compose">
                <i className="material-icons">control_point</i>
            </Link>
        </div>
    );
};
