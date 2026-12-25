// Frames:-
// /*
// frames:-secondary page present in the main page
// In order to know there is a frame on the webpage use below logic:-
// In DOM search with iframe as a tagname
// /* Hard Assertion-await expect(page).toBeChecked=Here If assertion getting failed then
// further excution is stopped
// Soft Assertion-await expect.soft(page).toBeChecked=Here If assertion getting failed then
// further excution is continue
// Assertion Types:-
// tohavetitle/url
// tobevisible
// tobechecked/unchecked
// /tobeenabled/disabled
// tohavetext
// tohavevalue
// */
// //Program for Single frame:-
// import{test,expect} from '@playwright/test'
// test('frames',async({page})=>{
// await page.goto('https://demo.automationtesting.in/Frames.html')
// //when the iframe tagname is present on the page and it has some locstor then we need to use below methods for
// //freamelocator()
// //If we not able to find the locator then use nearest locator like-ID,Class and use iframe and search the element
// const framepage=await page.frameLocator('#singleframe')
// //Find the locator of the element presset inside the frame and fill the value
// await framepage.locator('[type="text"]').first().fill('Test in frame')
// //Here we used framepage Variable bcz textbox present inside the framepage
// await page.waitForTimeout(3000)
// })
// //Handling Multi/Nested Frame:-
// test('Multi frames',async({page})=>{
// await page.goto('https://demo.automationtesting.in/Frames.html')
// await page.getByText('Iframe with in an Iframe').click()
// //Find the locator of the first iframe:
// const outerframe=await page.frameLocator('#Multiple iframe')
// //Find the locator of the second iframe:
// const innerframe=outerframe.frameLocator('.iframe-container iframe')
// //Above we used outframe variable bcz inframe present under nested frame
// await innerframe.locator('[type="text"]').last().fill('Test inside the frame')
// //Here we innerframe variable bcz textbox is came under innerframe and innerframe came under outerframe
// //And we used .last()=Innerframe is last and Outerframe is First
// await page.waitForTimeout(3000)
// })







