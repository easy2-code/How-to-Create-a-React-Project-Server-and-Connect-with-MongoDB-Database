# How-to-Create-a-React-Project-Server-and-Connect-with-MongoDB-Database

==========================================================================
Install React js and Tailwind CSS and create the first template
==========================================================================
1:) Create a react project using the command
$ npm create vite@latest frontend

2:) Go to frontend folder
$ cd frontend
$ npm i

3:) install tailwind css using vite make sure you are in frontend folder

$ npm install tailwindcss @tailwindcss/vite

4:) Remove all content from vite.config.ts and paste

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
plugins: [react(), tailwindcss()],
});

5:) Remove all content from index.css which is in src folder and paste

@import "tailwindcss";

6:) Delete App.css from src, in public folder delete vite.svg, in assets which is in src delete react.svg

7:) Remove everything from App.jsx which is in src and write this code:

export default function App() {
return (

<div className="text-center text-xl text-blue-500">
Welcome to Tailwind CSS!
</div>
);
}

8:) Now run the project

$ npm run dev

==========================================================================
Create pages and routes
==========================================================================
1:) Create a folder in src (pages) in which create

      * SignIn.jsx
      * SignUp.jsx

      in each file write rfc and click on enter

2:) Install a packege which enable us to create routes in our project make sure your are in frontend folder

$ npm i react-router-dom

3:) Now go to App.jsx and import it like this

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import About from './pages/About';
import Profile from './pages/Profile';
export default function App()
{
return (
<BrowserRouter>
<Routes>
<Route path='/' element={ <Home />}/>
<Route path='/sign-in' element={ <SignIn />}/>
<Route path='/sign-up' element={ <SignUp />}/>
<Route path='/about' element={ <About />}/>
<Route path='/profile' element={ <Profile />}/>
</Routes>
</BrowserRouter>
)
}

4:) Now run the project

$ npm run dev

==========================================================================
Create Header component and design it.
==========================================================================
1:) Create another folder in src (components) in which create a file \* Header.jsx

    add rfc

2:) Add this header to all pages go to App.jsx and add

</Header>

and import at the top

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import About from './pages/About';
import Profile from './pages/Profile';
import Header from './components/Header';

export default function App()
{
return (
<BrowserRouter>

<Header />
<Routes>
<Route path='/' element={ <Home />}/>
<Route path='/sign-in' element={ <SignIn />}/>
<Route path='/sign-up' element={ <SignUp />}/>
<Route path='/about' element={ <About />}/>
<Route path='/profile' element={ <Profile />}/>
</Routes>
</BrowserRouter>
)
}

3:) Now run the project to check it

$ npm run dev

==========================================================================
I create and run the server
==========================================================================
1:) First i create a separet folder backend in main folder then we need to initialize a packege.json file but we need to do it in main folder and then i run a command

$ npm init -y

by using that command we create a package.json file in backend folder.

2:) then install express in backend folder using the command

$ npm install express mongoose cors dotenv bcryptjs jsonwebtoken
$ npm install --save-dev nodemon

by using this command we create Package-lock.json file and also create node_modules folder in backend.

3:) then go to api folder and create index.js file and write the content

import express from "express";

const app = express();

app.listen(3000, () => {
console.log("Server is running on port 3000!!!!!!!!!!");
});

4:) Also add some module after "main": "index.js", in packege.json file

"main": "index.js",

we add this line
"type": "module",

5:) We do some changes but for each time we need to restart the server which is time consuming so we can fixed it by using nodemon. we can install by using the command make sure to install it in FYP HOME(root)

$ npm i nodemon

6:) After install nodemon add some packege for it in packege.json file which is in backend folder
Romeve this line from packege.json file
"test": "echo \"Error: no test specified\" && exit 1"

7:) Add these two lines

"scripts": {
"dev": "nodemon ./server.js",
"start": "node ./server.js"
},

8:) Run the server by using the command in backend folder

$ npm run dev

==========================================================================
Creating mongodb database and connect our project to database
==========================================================================
1:) Go to https://www.mongodb.com/ and create an account

2:) Create a project

3:) inside in .env past that String:

MONGO_URL=mongodb+srv://whitelov3r_db_user:JwkCirH71VYPopx8@demo.63r3hdd.mongodb.net/?retryWrites=true&w=majority&appName=Demo

4:) inside in server.js write this code:

import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();
const app = express();

app.listen(3000, () => {
console.log("✅ Server is running on port 3000...!!");
});

mongoose
.connect(process.env.MONGO_URL)
.then(() => console.log("✅ MongoDB connected...!"))
.catch((err) => console.error(err));

5:) now run backend

$ npm run dev

6:) You will inside in terminal

✅ Server is running on port 3000...!!
✅ MongoDB connected...!
