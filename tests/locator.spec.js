// Locator:-
// /*
// Locators in Paywright :-Identify the element on the webpage using different methods so that
// automation can perform the action on the page
// Different types of the locators:-
// 1.Using CSS based locators
// *Using ID
// *Using Class
// *Using Attributes
// 2] special PL get by locators[User centric locators]
// 3] X-Path :- Not recommened to use
// Using ID:-
// A] ID=#IDvalue
// B] ID= tagname#IDvalue
// If the ID is matching more than 2 places:- IF the element or Locator present inside the
// style,script,metadata using tag then it will not be consider by the play
// //When the element is present at more than one place
// 1 2 3 4 5 6
// 1.first()-page.locator(#username).first().click---It will click on the first matching element
// 2.last()-page.locator(#username).last().click---It will click on the last matching element
// 1.nth(3)-page.locator(#username).nth(3).click---It will click on the 3rd matching element
// ::::Using class:-
// a] .classname
// b] .classname.classname
// c] tagname classname
// //Using attributes:-
// [attributes=attrubutesvalue]
// [placeholder='Full name']
// [type='text']]
// ::::There are 7 different types to find the locator using special get by locator
// getbyrole:- Different kind of role like button,checkbox,radio,link
// lable:- Using label
// /text:-Using text value
// /Title:- Using title on the page
// /TestId:-Find the locator using TestID
// /Alttext:-This is used for Image
// /Placeholder:-Using placeholder attributes
// getBylabel:-
// If there is lable present and after click outside of the inputbox then inputbox enables that time
// we used getBylabel locator
// If after clicking the outside of the inputbox and there is no inputbox enabled then we dont used getBylable
// locator we need to use different locator
// getByRole:-
// await page.getByrole('button/link/checkbox,{name[Mandatory]:'Toggle BUtton'})
// */
// import {test ,expect} from '@playwright/test'
// test('login',async({page})=>{
// await page.goto('https://testautomationpractice.blogspot.com/')
// await page.getByText('submit-btn').click();
// }) 