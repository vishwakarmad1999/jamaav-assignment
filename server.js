const express = require('express')
const path = require('path')
const app = express()
const sdk = require('node-appwrite');
const { Query } = require('node-appwrite')

const client = new sdk.Client();

const apiKey = "standard_5cd7c758793a6ae2e32f7aa7923a0095db52c455983bc8edd47edc3a62b24d5488ce0572f3d2820e49c06614e7c0beb66352a3e8d864551405f1e35616fb675a27192e58ab76ed034e3f3a94455b410111ea594171eb5bc9f9a8b999c4997b5e0eaa701fbb087c80c938e9c675d230de30a49f3702b89584ea37392c26674a42";
const projectId = "6531d1a650978206e7e6";
const databaseId = "654e59c78abd97cd9a8c"
const tableId = "id"

client
    .setEndpoint("https://fra.cloud.appwrite.io/v1")
    .setProject(projectId)
    .setKey(apiKey);

const tablesDb = new sdk.TablesDB(client)

app.use(express.static("static"))

let products = [];
const pageSize = 10;

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "static", "index.html"))
})

app.get("/products", async (req, res) => {
    const { page = 1, sort } = req.query;
    if (["price", "name"].includes(sort)) {
        products = await tablesDb.listRows(
            databaseId,
            tableId,
            [
                Query.offset((page - 1) * pageSize),
                Query.limit(pageSize),
                Query.orderAsc(sort)
            ]
        )
    }
    const responseObj = {
        products: products.rows,
        current: Number(page),
        pageSize,
        total: products.total,
    }
    res.json(responseObj)
})

app.listen(3000, () => {
    console.log("Server started.")
})
