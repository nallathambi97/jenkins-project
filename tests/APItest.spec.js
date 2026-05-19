import { test, expect } from "@playwright/test";
import { request } from "node:http";

let projectid;
const random = Math.floor((Math.random() * 100) + 1)
const unique=`user${Date.now()}test`;


test.describe.configure({mode:'serial'}) // which is going to run test one by one
test("api test using get ", async ({ request }) => {

    const responce = await request.get('http://49.249.28.218:8091/v2/api-docs');
    const result = await responce.json();
    console.log(result);
    expect(responce.status()).toBe(200)
});

test("api test using post", async ({ request }) => {
    const responce = await request.post
        ("http://49.249.28.218:8091/addProject", {

            headers: {
                'Accept': 'application/json',
                'content-type': 'application/json'
            },
            data: {
                "createdBy": `GoodbroToKeerthi${random}`,
                "projectName": `suplychainDoamin ${random}with Hrmproject Domain`,
                "status": "Ongoing",
                "teamSize": 0
            }
        });
    const body = await responce.json();
    projectid = body.projectId;
    console.log(await responce.json());
    console.log(projectid)
    expect(responce.status()).toBe(201);



});

test('api test using put', async ({ request }) => {
    const responce = await request.put(`http://49.249.28.218:8091/project/${projectid}`, {
        headers: {
                
            "Accept": 'application/json',
            "content-type": "application/json"
        },
        data: {
            "projectName": `Hrm${unique}`,
            "createdBy":` nallathambi${unique}`
        }
    });
    expect(responce.status()).toBe(200)
});
test('api test using delete',async({request})=>{
  const responce=  await request.delete(`http://49.249.28.218:8091/project/${projectid}` ,{
    headers: {
            "Accept": 'application/json',
            "content-type": "application/json"
        }
  })


})
