import {test,expect} from "@playwright/test";
test("home page exposes primary navigation",async({page})=>{
 await page.goto("/");await expect(page.getByRole("heading",{name:/clarity in every step/i})).toBeVisible();
 await expect(page.getByRole("navigation",{name:"Primary navigation"})).toBeVisible();
});
test("FAQ search filters questions",async({page})=>{
 await page.goto("/questions");await page.getByLabel("Search questions").fill("guaranteed");
 await expect(page.getByText(/Are the illustrative net amount guaranteed/i)).toBeVisible();
});
test("branch directory clearly labels sample data",async({page})=>{
 await page.goto("/branches");await expect(page.getByText(/Fictional sample entry only/i).first()).toBeVisible();
});
test("unknown route returns a custom not found page",async({page})=>{
 await page.goto("/this-route-does-not-exist");await expect(page.getByText(/This page is not here/i)).toBeVisible();
});
