import { test } from '@playwright/test';
import { generateNewUserData } from '../../src/common/testData/generateNewUserData';
import { generateNewArticleData } from '../../src/common/testData/generateNewArticleData';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { createNewArticle } from '../../src/ui/actions/article/createNewArticle';
import { ViewArticlePage } from '../../src/ui/pages/article/ViewArticlePage';
import { CreateArticlePage } from '../../src/ui/pages/article/CreateArticlePage';

let createArticlePage;
let article;
let viewArticlePage;

test.beforeEach(async ({ page }) => {
  article = generateNewArticleData(1);
  createArticlePage = new CreateArticlePage(page);
  viewArticlePage = new ViewArticlePage(page);
  const user = generateNewUserData();
  await signUpUser(page, user);
  await createNewArticle(page, article);
});


test('Add the tag for the existing article with tags', 
  async ({ page }) => {
  await viewArticlePage.clickEditArticleButton();
  await page.waitForURL(/\/editor\//);
  await createArticlePage.fillTagsField(['newTag']);
  await createArticlePage.clickUpdateArticleButton();
  await page.waitForURL(/\/article\//);
  // After update the page may show the old title until reload
  await page.reload();
  await viewArticlePage.assertTagsIsVisisble('newTag');
  await viewArticlePage.assertTagsIsVisisble(article.tags[0]);
});
