"use client";
import React from "react";

export default function SearchChat() {
    return (
        <form className="chat-search">
            <div className="input-group">
                <div className="input-group-prepend">
                    <i className="fas fa-search"></i>
                </div>
                <input
                    type="text"
                    className="form-control"
                    placeholder="Search"
                />
            </div>
        </form>
    );
}
