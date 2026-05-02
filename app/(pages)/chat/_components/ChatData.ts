type Message = {
    type: "sent" | "received";
    text: string;
    time: string;
};

export interface ChatData {
    id: number;
    name: string;
    image: string;
    lastMessage: string;
    time: string;
    unread: number;
    messages: Message[];
}

export const ChatData: ChatData[] = [
    {
        id: 1,
        name: "Dr. Ruby Perrin",
        image: "/assets/img/doctors/doctor-thumb-01.jpg",
        lastMessage: "Hey, How are you?",
        time: "2 min",
        unread: 15,
        messages: [
            {
                type: "sent",
                text: "Hello. What can I do for you?",
                time: "8:30 AM",
            },
            {
                type: "received",
                text: "I'm just looking around.",
                time: "8:35 AM",
            },
        ],
    },
    {
        id: 2,
        name: "Dr. Darren Elder",
        image: "/assets/img/doctors/doctor-thumb-02.jpg",
        lastMessage: "I'll call you later",
        time: "8:01 PM",
        unread: 0,
        messages: [
            { type: "received", text: "Hi!", time: "7:00 PM" },
            { type: "sent", text: "Hello Doctor", time: "7:05 PM" },
        ],
    },
];
