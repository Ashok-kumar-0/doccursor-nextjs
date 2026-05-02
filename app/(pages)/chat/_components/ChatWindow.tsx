import Image from "next/image";
import { ChatData } from "./ChatData";
import ChatFooter from "./ChatFooter";
import Link from "next/link";

type Props = {
    chat: ChatData | null;
    setIsMobileView: (value: boolean) => void;
};
export default function ChatWindow({ chat, setIsMobileView }: Props) {
    if (!chat) return <div>Select a chat</div>;

    return (
        <>
            <div className="chat-cont-right">
                {/* HEADER */}
                <div className="chat-header">
                    <Link
                        id="back_user_list"
                        href="#"
                        className="back-user-list"
                        onClick={(e) => {
                            e.preventDefault();
                            if (window.innerWidth <= 991) {
                                setIsMobileView(false);
                            }
                        }}
                    >
                        <i className="material-icons">chevron_left</i>
                    </Link>
                    <div className="media">
                        <div className="media-img-wrap">
                            <div className="avatar avatar-online">
                                <Image
                                    src={chat.image}
                                    alt="User"
                                    width={40}
                                    height={40}
                                    className="avatar-img rounded-circle"
                                />
                            </div>
                        </div>

                        <div className="media-body">
                            <div className="user-name">{chat.name}</div>
                            <div className="user-status">online</div>
                        </div>
                    </div>

                    <div className="chat-options">
                        <button
                            className="btn"
                            data-bs-toggle="modal"
                            data-bs-target="#voice_call"
                        >
                            <i className="material-icons">local_phone</i>
                        </button>

                        <button
                            className="btn"
                            data-bs-toggle="modal"
                            data-bs-target="#video_call"
                        >
                            <i className="material-icons">videocam</i>
                        </button>

                        <button className="btn">
                            <i className="material-icons">more_vert</i>
                        </button>
                    </div>
                </div>

                {/* BODY */}
                <div className="chat-body">
                    <div className="chat-scroll">
                        <ul className="list-unstyled">
                            {chat.messages.map((msg, i) => (
                                <li key={i} className={`media ${msg.type}`}>
                                    {msg.type === "received" && (
                                        <div className="avatar">
                                            <Image
                                                src={chat.image}
                                                alt="User"
                                                width={30}
                                                height={30}
                                                className="avatar-img rounded-circle"
                                            />
                                        </div>
                                    )}

                                    <div className="media-body">
                                        <div className="msg-box">
                                            <div>
                                                <p>{msg.text}</p>
                                                <ul className="chat-msg-info">
                                                    <li>
                                                        <div className="chat-time">
                                                            <span>
                                                                {msg.time}
                                                            </span>
                                                        </div>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <ChatFooter />
            </div>
           
        </>
    );
}
