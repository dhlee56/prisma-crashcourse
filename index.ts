import { PrismaClient } from './generated/prisma/client.js';
import "dotenv/config";

import express from 'express';
import cors from 'cors';

const prisma = new PrismaClient();

let idMin: number = 0, idMax: number = 0;

async function main() {

  const { count } = await prisma.post.deleteMany({});
  console.log(`Deleted ${count} posts.`);
  var allPosts = await prisma.post.findMany();
  if(allPosts.length == 0) {
    const data = await fetch('https://dummyjson.com/posts')
    .then((response) => response.json())
    .catch((err) => console.error(err));

    for (const post of data.posts) {
      await prisma.post.create({
        data: {
          title: post.title,
          body: post.body,
          userId: post.userId,
        },
      });
    }
  }
  
  allPosts = await prisma.post.findMany();
  console.log(allPosts);

  const idArray = allPosts.map((post) => post.id);
  idMin = Math.min(...idArray);
  idMax = Math.max(...idArray);
  console.log(`Post IDs range from ${idMin} to ${idMax}`);

  // Prisma Queries
//   const user = await prisma.user.create({
//     data: {
//         name: 'John Doe',
//         email: 'john@gmail.com',
//     },
//     });
//   console.log(user);
    const users = await prisma.user.findMany();
    console.log(users);

}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });

let corsOptions = {
  "origin": "*",
  "methods": "GET,HEAD,PUT,PATCH,POST,DELETE",
  "preflightContinue": false,
  "optionsSuccessStatus": 204
}
const app = express();
app.use(express.json());
app.use(cors(corsOptions));
//app.options('*', cors())
app.get('/', (req, res) => {
    // res.json({
    //     success: true,
    // });
    console.log(req.method)
    res.send({"message":"Hello World"})
});

const port = process.env.PORT || 3000;

function getRandomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max-min+1)+min);
}
const messages = [
    "Hello World",
    "Hello, coroutines!",
    "My favorite feature",
    "Async made easy",
    "Coroutines by example",
    "Check out the Advanced Coroutines codelab next!"
]
//app.get('/next_title', (req, res) => {
app.get('/next_title', async (req, res) => {
    // const message = messages[getRandomInt(1,messages.length)-1];
    // console.log('next_title: '+message)
    // res.json(message)
    const num = getRandomInt(idMin, idMax);
    const post = await prisma.post.findUnique({
        where: {
            id: num,
        },
    });
    console.log(`next_title(${num}: `+post?.title)
    res.json(post?.title)
});

const token = "abcdefg12345";
app.get('/member/login', (req, res) => {
    console.log('member/login'+req)
    res.json({
        "success": true,
        "message": "login successful",
        "data": {
            "memberId": 12345,
            "name": "John Doe",
            "token": token
        },
        "token": token
    });
});
app.get('/previous-chats', (req, res) => {
    console.log('previous-chats'+req)
    res.json({
        "success": true,
        "message": "previous chats fetched",
        "previousChatList": [
            {
                "sessionId": 1,
                "startDate": "2023.10.27 10:15",
                "emotion": "Coroutines discussion"
            },
            {
                "sessionId": 2,
                "startDate": "2023.10.28 10:15",
                "emotion": "Advanced Coroutines discussion"
            }
        ]
    });
});
app.get('/start-chat', (req, res) => {
    console.log('stert-chat'+req)
    res.json({
        "success": true,
        "message": "chat session started",
        "data": {
            "sessionId": 3,
            "startDate": OffsetDateTime("2023.10.27 10:15")
        },
        "sessionId": 3
    });
});
app.post('/actual-chat', (req, res) => {
    console.log('actual-chat', req.body)
    res.json({
        "success": true,
        "message": "chat response",
        "data": {
            "responseText": "This is a response from the chat session."
        },
        "responseContent": `This is a response from the chat session for ${req.body.messageContent}.`
      })
    }
  );
app.post('/check', (req, res) => {
    console.log('check', req.body)
    res.json({
        "success": true,
        "message": "check response",
        "data": {
            "isValid": true
        },
        "isJudged": true
      })
    }
  );
app.post('/end-chat', (req, res) => {
    console.log('end-chat', req.body)
    res.json({
        "success": true,
        "message": "chat session ended",
        "data": {
            "sessionId": req.body.sessionId,
            "endDate": OffsetDateTime("2023.10.27 11:00")
        },
        "emotion": "Satisfied"
      })
    });
app.post('/recommended-contents', (req, res) => {
    console.log('recommended-contents', req.body)
    res.json({
        "success": true,
        "message": "recommended contents fetched",
        "contentsList": [
            {
                "contentId": 101,
                "date": OffsetDateTime("2023.10.27 12:00"),
                "title": "Understanding Coroutines",
                "videoUrl": "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
                "thumbnailUrl": "https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png"
            },
        ]
      })
    });
app.get('/chat/:id', (req, res) => {
    const chatId = req.params.id;
    console.log('chat/'+chatId)
    res.json({
        
              "userMessages": [
                  {
                      "timestamp": "2023.10.27 10:15:00",
                      "messageContent": "Coroutines are implemented",

                  },
                  {
                      "timestamp": "2023.10.27 10:15:00",
                      "messageContent": "Coroutines are implemented using compiler transformations and runtime support to allow asynchronous code to be written in a sequential style."
                  }
              ],
              "botMessages": [
                  {
                      "timestamp": "2023.10.27 10:15:00",
                      "messageContent": "Hello, how are coroutines implemented?"
                  },
                  {
                      "timestamp": "2023.10.27 10:15:00",
                      "messageContent": "Coroutines are implemented using compiler transformations and runtime support to allow asynchronous code to be written in a sequential style."
                  }
              ]    
        })
    });

app.listen(port, () => {
    console.log(`server is listening at localhost:${process.env.PORT}`);
});
function OffsetDateTime(dateString: string): string {
  return new Date(dateString).toISOString();
}
