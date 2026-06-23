const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

main()
  .then(() => {
    console.log("connection successful.");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

let allChats = [
  {
    from: "hanif",
    to: "Atta",
    msg: "Send me your exam sheets",
    created_at: new Date(),
  },
  {
    from: "aur",
    to: "hanif",
    msg: "well hello",
    created_at: new Date(),
  },
  {
    from: "hamad",
    to: "kashif",
    msg: "Send me the link",
    created_at: new Date(),
  },
  {
    from: "sajdan",
    to: "sohaib",
    msg: "good morning",
    created_at: new Date(),
  },
  {
    from: "Ali",
    to: "Omar",
    msg: "asalam o alikum how are u?",
    created_at: new Date(),
  },
  {
    from: "sudais",
    to: "AUR",
    msg: "Whatapp bro ?",
    created_at: new Date(),
  },
  {
    from: "abubakar",
    to: "Osman",
    msg: "kaipa haluk ya habibi",
    created_at: new Date(),
  },
];
Chat.insertMany(allChats);
