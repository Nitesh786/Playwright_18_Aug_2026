import {test} from '@playwright/test'
test.describe ('Login',()=>
{
    test.describe.configure({mode:'parallel'})// Run tests in parallel

test('verify account creation with valid data 1',async({page}) =>
{
console.log('verify account creation with valid data 1')
})
test('verify account creation Invalid data 2',async({page}) =>
{
console.log('verify account creation with valid data 2')
})
test('verify account creation Invalid data 3',async({page}) =>
{
console.log('verify account creation with valid data 3')
})
})

test.describe ('Add to cart',()=>
{
    test.describe.configure({mode : 'serial'})  // Run tests in sequence

test('verify Add to cart with valid data 4',async({page}) =>
{
console.log('verify Add to cart with valid data 4')
})
test('verify Add to cart with Invalid data 5',async({page}) =>
{
console.log('verify Add to cart with Invalid data 5')
})
test('verify account creation Invalid data 6',async({page}) =>
{
console.log('verify account creation with valid data 6')
})
})