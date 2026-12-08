import ImageKit from 'imagekit';
import { config } from '../config/config.js';

const imagekit = new ImageKit({
  publicKey: config.IK_PUBLIC_KEY,
  privateKey: config.IK_PRIVATE_KEY,
  urlEndpoint: config.IK_URL_ENDPOINT,
});

const uploadImages = async(file,fileName)=>{
    const response = await imagekit.upload(
        {
            file,
            fileName,
            folder:"/snitch"
        }
    )
    return response.url
}
export default uploadImages;