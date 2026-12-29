import { test } from '@playwright/test';
import { generateNewUserData } from '../../src/common/testData/generateNewUserData';
import { generateNewArticleData } from '../../src/common/testData/generateNewArticleData';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { createNewArticle } from '../../src/ui/actions/article/createNewArticle';
import { ViewArticlePage } from '../../src/ui/pages/article/ViewArticlePage';
import { HomePage } from '../../src/ui/pages/HomePage';

let homePage;
let article;
let viewArticlePage;

test.beforeEach(async ({ page }) => {
  article = generateNewArticleData();
  homePage = new HomePage(page)
  viewArticlePage = new ViewArticlePage(page);
  const user = generateNewUserData();
  await signUpUser(page, user);
  await createNewArticle(page, article);
});


test('Delete the existing article', 
  async () => {
  await viewArticlePage.deleteArticle();
  await homePage.assertYourFeedTabIsVisible();
});
