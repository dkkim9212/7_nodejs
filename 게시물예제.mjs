import express from "express"
import postRouter from "./routes/post.mjs"

const app = express()

app.use(express.json())

app.use("/posts", postRouter)

app.listen(3000, () => {
    console.log("서버 실행중...")
})