npm init -y
npm install express mongoose cors body-parser bcryptjs jsonwebtoken

Steps to Connect MongoDB (Localhost)
Step 1

Download MongoDB
https://www.mongodb.com/try/download/community

Step 2

Start MongoDB service

Windows

net start MongoDB

Linux / Mac

sudo systemctl start mongod
Step 3

Connection URL

mongodb://127.0.0.1:27017/userDB
Step 4

Run server

node server.js
9️⃣ Steps to Connect MongoDB Atlas (Cloud)
Step 1

Go to
https://www.mongodb.com/atlas

Create account.

Step 2

Create Cluster

Click

Create → Free Tier Cluster
Step 3

Create Database User

Go to

Database Access → Add New User

Example

username : admin
password : admin123
Step 4

Allow Network Access

Go to

Network Access → Add IP Address

Add

0.0.0.0/0

(Allow from anywhere)

Step 5

Get Connection String

Click

Connect → Drivers → Node.js

Example connection string:

mongodb+srv://admin:admin123@cluster0.abcd.mongodb.net/userDB?retryWrites=true&w=majority
Step 6

Replace connection in server.js

mongoose.connect("mongodb+srv://admin:admin123@cluster0.abcd.mongodb.net/userDB")
🔟 Run Server
node server.js

Output

MongoDB Connected
Server running on port 5000