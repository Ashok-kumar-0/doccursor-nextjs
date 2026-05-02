import Image from "next/image";
import { ChatData } from "./ChatData";
import SearchChat from "./SearchChat";
import ChatHeader from "./ChatHeader";
type Props = {
    chats: ChatData[];
    onSelect: (chat: ChatData) => void;
    selectedChat: ChatData | null;
};

export default function ChatList({ chats, onSelect, selectedChat }: Props) {
    return (
        <div className="chat-cont-left">
            <ChatHeader />
            <SearchChat />
            <div className="chat-users-list">
                <div className="chat-scroll">
                    {chats.map((chat) => (
                        <a
                            key={chat.id}
                            href="#"
                            className={`media ${
                                selectedChat?.id === chat.id ? "active" : ""
                            } d-flex align-items-start`}
                            onClick={(e) => {
                                e.preventDefault();
                                onSelect(chat);
                            }}
                        >
                            <div className="media-img-wrap">
                                <div className="avatar avatar-away">
                                    <Image
                                        src={chat.image}
                                        alt="User"
                                        width={40}
                                        height={40}
                                        className="avatar-img rounded-circle"
                                    />
                                </div>
                            </div>

                            <div className="media-body w-100">
                                <div>
                                    <div className="user-name">{chat.name}</div>
                                    <div className="user-last-chat">
                                        {chat.lastMessage}
                                    </div>
                                </div>

                                <div>
                                    <div className="last-chat-time block">
                                        {chat.time}
                                    </div>

                                    {chat.unread > 0 && (
                                        <div className="badge badge-success badge-pill">
                                            {chat.unread}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
}
