const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

// Fake Instagram Users
const users = [
  {
    id: 1,
    username: "arif_dev",
    name: "Arif Ansari",
    followers: 1200,
    following: 300,
    bio: "Learning MERN 🚀",
    profilePic: "https://i.pravatar.cc/150?img=1"
  },
  {
    id: 2,
    username: "code_master",
    name: "Rahul Kumar",
    followers: 5400,
    following: 180,
    bio: "JavaScript Lover ❤️",
    profilePic: "https://i.pravatar.cc/150?img=2"
  },
  {
    id: 3,
    username: "design_guru",
    name: "Sneha Singh",
    followers: 8200,
    following: 500,
    bio: "UI/UX Designer 🎨",
    profilePic: "https://i.pravatar.cc/150?img=3"
  },
  {
    id: 4,
    username: "tech_boy",
    name: "Aman Verma",
    followers: 2200,
    following: 400,
    bio: "Tech Content Creator 📱",
    profilePic: "https://i.pravatar.cc/150?img=4"
  },
  {
    id: 5,
    username: "fitness_king",
    name: "Vikram Yadav",
    followers: 9100,
    following: 200,
    bio: "Fitness Trainer 💪",
    profilePic: "https://i.pravatar.cc/150?img=5"
  },
  {
    id: 6,
    username: "travel_queen",
    name: "Neha Sharma",
    followers: 15000,
    following: 350,
    bio: "Travel Blogger 🌍",
    profilePic: "https://i.pravatar.cc/150?img=6"
  },
  {
    id: 7,
    username: "foodie_life",
    name: "Rohit Gupta",
    followers: 6700,
    following: 420,
    bio: "Food Lover 🍕",
    profilePic: "https://i.pravatar.cc/150?img=7"
  },
  {
    id: 8,
    username: "gamer_zone",
    name: "Karan Mehta",
    followers: 11000,
    following: 600,
    bio: "Gaming 🎮",
    profilePic: "https://i.pravatar.cc/150?img=8"
  },
  {
    id: 9,
    username: "photo_magic",
    name: "Pooja Das",
    followers: 9800,
    following: 270,
    bio: "Photography 📸",
    profilePic: "https://i.pravatar.cc/150?img=9"
  },
  {
    id: 10,
    username: "study_hub",
    name: "Ankit Singh",
    followers: 3000,
    following: 150,
    bio: "Study Tips 📚",
    profilePic: "https://i.pravatar.cc/150?img=10"
  },

  // 👉 Add more (11–20)
  {
    id: 11,
    username: "music_vibes",
    name: "Riya Kapoor",
    followers: 8700,
    following: 330,
    bio: "Singer 🎤",
    profilePic: "https://i.pravatar.cc/150?img=11"
  },
  {
    id: 12,
    username: "movie_freak",
    name: "Aditya Roy",
    followers: 4500,
    following: 290,
    bio: "Movie Lover 🎬",
    profilePic: "https://i.pravatar.cc/150?img=12"
  },
  {
    id: 13,
    username: "crypto_king",
    name: "Sahil Khan",
    followers: 10200,
    following: 310,
    bio: "Crypto Trader 💰",
    profilePic: "https://i.pravatar.cc/150?img=13"
  },
  {
    id: 14,
    username: "startup_guy",
    name: "Nikhil Jain",
    followers: 6200,
    following: 270,
    bio: "Entrepreneur 🚀",
    profilePic: "https://i.pravatar.cc/150?img=14"
  },
  {
    id: 15,
    username: "nature_love",
    name: "Priya Mishra",
    followers: 5300,
    following: 410,
    bio: "Nature Lover 🌿",
    profilePic: "https://i.pravatar.cc/150?img=15"
  },
  {
    id: 16,
    username: "dance_star",
    name: "Simran Kaur",
    followers: 9200,
    following: 380,
    bio: "Dancer 💃",
    profilePic: "https://i.pravatar.cc/150?img=16"
  },
  {
    id: 17,
    username: "news_daily",
    name: "Manoj Tiwari",
    followers: 7100,
    following: 200,
    bio: "Daily News 📰",
    profilePic: "https://i.pravatar.cc/150?img=17"
  },
  {
    id: 18,
    username: "coder_life",
    name: "Dev Sharma",
    followers: 4000,
    following: 350,
    bio: "Full Stack Dev 💻",
    profilePic: "https://i.pravatar.cc/150?img=18"
  },
  {
    id: 19,
    username: "fashion_icon",
    name: "Ananya Gupta",
    followers: 12500,
    following: 500,
    bio: "Fashion Influencer 👗",
    profilePic: "https://i.pravatar.cc/150?img=19"
  },
  {
    id: 20,
    username: "motivator",
    name: "Raj Patel",
    followers: 8400,
    following: 260,
    bio: "Motivation 🔥",
    profilePic: "https://i.pravatar.cc/150?img=20"
  }
];

// Routes
app.get("/", (req, res) => {
  res.send("Instagram API Running 🚀");
});

// Get all users
app.get("/api/users", (req, res) => {
  res.json(users);
});

// Get single user
app.get("/api/users/:id", (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.json(user);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});