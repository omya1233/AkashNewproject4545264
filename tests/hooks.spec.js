
/*
Hooks in Playwright

It is the special method used to perform setup and teardown process

//Different hooks in playwright:-

test.beforeall:-  It will get exucted before any test cases 
eg:-If you have 10 test cases to be excuted in file beforeall excuted only one time

test.beforeeach:- run before every test cases--------IMP

if you have 10 test cases then it will run 10 times

test.aftereach:-run every after test cases
eg:-closing of the browser

test.afterall:- this will excuted at the end of all the testcases

excution of the hooks:-

beforeall>>beforeeach>>afterall>>aftereach
*/


import {test,expect} from '@playwright/test'

test.beforeEach(async()=>{
    console.log('before each')
})

test.afterAll(async()=>{
    console.log('after all')
})
test.afterEach(async()=>{
    console.log('after each')
})

test.beforeAll(async()=>{
    console.log('before all')
})

test('test1',async()=>{

console.log('test1')
})

test('test2',async()=>{

console.log('test2')
})


test('test3',async()=>{

console.log('test3')
})





