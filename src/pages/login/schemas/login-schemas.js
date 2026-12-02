import {z} from "zod"

const loginSchema = z.object({
    email : z.email(),
    password : z.string().min(8, "Password Minimal 8 Karakter")
})

export default loginSchema