import {v2 as cloudinary} from "cloudinary";
import {config} from "dotenv";

config();

cloudinary.config({
    cloud_name : process.env.CLOUD_NAME,
    cloud_key : process.env.CLOUD_KEY,
    cloud_secret : process.env.CLOUD_SECRET
})

export default cloudinary;