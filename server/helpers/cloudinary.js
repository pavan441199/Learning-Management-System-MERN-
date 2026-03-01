
const clodinary = require("cloudinary").v2;

clodinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadMediaToClodinary = async (filePath) =>{
try {
    const result = await clodinary.uploader.upload(filePath,{
        folder:"lms",
        resource_type:"auto",
    });
    return result;

}catch(error){
    console.log(error);
    throw new Error("Failed to upload media to cloudinary");
}
}

const deleteMediaFromClodinary = async (publicId) =>{
    try {
        const result = await clodinary.uploader.destroy(publicId);
        return result;
    } catch (error) {
        console.log(error);
        throw new Error("Failed to delete media from cloudinary");
    }
}


module.exports = {uploadMediaToClodinary,deleteMediaFromClodinary};
