import env from "@/env";
import { Client, Account,Avatars,Databases,Storage,Users } from "node-appwrite";

let client = new Client();

client
    .setEndpoint(env.appwrite.endpoint) // my API Endpoint
    .setProject(env.appwrite.projectId) // my project ID
    .setKey(env.appwrite.apiKey) // my secret API key
;


const databases = new Databases(client);
const avatars = new Avatars(client);
const storage = new Storage(client);
const users = new Users(client);


export {client,databases,avatars,storage,users}
