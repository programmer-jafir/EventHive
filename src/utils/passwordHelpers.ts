import bcrypt from "bcrypt";

 const hashedPassword= async(plainPassword: string) =>{
    return await bcrypt.hash(plainPassword,10)
 };

 const compareHash = async (plainPassword: string, hashPassword: string)=>{
    return await bcrypt.compare(plainPassword, hashPassword);
 };

export const passwordHelpers={
    hashedPassword,
    compareHash
}