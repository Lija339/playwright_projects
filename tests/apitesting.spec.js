//const{test,expect}=require('@playwright/test')
import{test,expect} from "@playwright/test"
//test.only("GET request-fetch user'",async({request})=>{
    test("GET request-fetch user'",async({request})=>{
const response = request.get("https://jsonplaceholder.typicode.com/users")
expect((await response).ok()).toBeTruthy()
const body = (await response).json()
expect(body.length).toBeGreaterThan(0)
})

test("POST request-create a user'",async({request})=>{
const response = await request.post("https://jsonplaceholder.typicode.com/users",
    {
        data:{
            name:"Lija",
            email:"lija@gmail.com"
        
        }
    }
)
expect (response.status()).toBe(201)
const responsebody=await response.json()
console.log(responsebody)
expect (responsebody.name).toBe("Lija")
})

test("PATCH request-update user'",async({request})=>{
const response = await request.patch("https://jsonplaceholder.typicode.com/users/1",{

    data:
    {
        email:"updatelija@gmail.com"
    }
})
expect(response.status()).toBe(200)
const responsebody=await response.json()
console.log(responsebody)
expect(responsebody.email).toBe("updatelija@gmail.com")

})

test("PUT request-update entire user'",async({request})=>{
const response = await request.put("https://jsonplaceholder.typicode.com/users/2",{

    data:
    {
        name:"AAA",
        email:"updateonelija@gmail.com"
    }
})
expect(response.status()).toBe(200)
const responsebody=await response.json()
console.log(responsebody)
expect(responsebody.email).toBe("updateonelija@gmail.com")

})

test("DELETE request-delete user'",async({request})=>{
const response = await request.delete("https://jsonplaceholder.typicode.com/users/1")
expect(response.status()).toBe(200)

console.log('user data deleted')


})
