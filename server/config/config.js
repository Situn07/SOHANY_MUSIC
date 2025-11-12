import dotenv from 'dotenv';

dotenv.config();

export default {
    port : process.env.PORT || 3000 , 
    mongourl : process.env.MONGO_URI,
    secretkey  : process.env.JWT_SECRET || "secretkey"
}